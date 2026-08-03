import os
import re
import sys

BASE_DIR = '/Users/shreyashs/Documents/poc101-pet'
SRC_DIR = os.path.join(BASE_DIR, 'src')

# Regex to find imports: e.g., import { a, b } from 'path'; or import default from 'path';
# Handles multiline imports
IMPORT_REGEX = re.compile(
    r'\bimport\s+([\s\S]*?)\s+from\s+[\'"]([^\'"]+)[\'"]',
    re.MULTILINE
)

# Parse exports of files
def get_exports(filepath):
    if not os.path.exists(filepath):
        return set()
    
    ext = os.path.splitext(filepath)[1]
    if ext == '.json':
        return {'default'}
        
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception:
        return set()
        
    exports = set()
    # Named exports: export const/function/let/var/interface/type/enum/class X
    named_exports = re.findall(r'\bexport\s+(?:const|function|let|var|interface|type|enum|class|default)\s+([a-zA-Z0-9_]+)', content)
    for name in named_exports:
        if name == 'default':
            exports.add('default')
        else:
            exports.add(name)
            
    # Destructured exports: export { X, Y }
    destructured_exports = re.findall(r'\bexport\s*\{([^}]+)\}', content)
    for group in destructured_exports:
        for item in group.split(','):
            # Handles "X as Y" or just "X"
            item_clean = item.split(' as ')[-1].strip()
            if item_clean:
                exports.add(item_clean)
                
    return exports

# Resolve import path
def resolve_import_path(source_file, import_str):
    if import_str.startswith('.'):
        # Relative import
        dir_name = os.path.dirname(source_file)
        target_path = os.path.abspath(os.path.join(dir_name, import_str))
    else:
        # Check aliases or node_modules
        # We only care about src imports
        if import_str.startswith('@/'):
            target_path = os.path.abspath(os.path.join(SRC_DIR, import_str[2:]))
        else:
            return None  # External module (e.g. react, next)
            
    # Try extensions
    for ext in ('.ts', '.tsx', '.js', '.jsx', '.json', '/index.ts', '/index.tsx', '/index.js', '/index.jsx'):
        test_path = target_path + ext
        if os.path.exists(test_path):
            # Check casing exactly!
            actual_dir = os.path.dirname(test_path)
            actual_name = os.path.basename(test_path)
            try:
                files_in_dir = os.listdir(actual_dir)
            except Exception:
                continue
            if actual_name in files_in_dir:
                return test_path
            else:
                # Find matching case-insensitive name
                for f in files_in_dir:
                    if f.lower() == actual_name.lower():
                        return {'casing_mismatch': os.path.join(actual_dir, f)}
                        
    return target_path # Doesn't exist

# Parse imported symbols from import statement
def parse_imported_symbols(import_clause):
    import_clause = import_clause.strip()
    symbols = set()
    
    # Check for namespace import: * as X
    ns_match = re.match(r'\*\s+as\s+([a-zA-Z0-9_]+)', import_clause)
    if ns_match:
        return {'*'}
        
    # Check for named imports inside braces: { X, Y as Z }
    braces_match = re.search(r'\{([^}]+)\}', import_clause)
    if braces_match:
        for item in braces_match.group(1).split(','):
            item_clean = item.split(' as ')[0].strip()
            if item_clean:
                symbols.add(item_clean)
                
    # Also check if there's a default import outside braces
    # e.g., import Default, { Named } from '...'
    outside_clause = re.sub(r'\{[^}]+\}', '', import_clause).strip()
    # Remove trailing/leading commas
    outside_clause = outside_clause.strip(',').strip()
    if outside_clause:
        symbols.add('default')
        
    return symbols

def detect_cycles(graph):
    # Standard DFS cycle detection
    visited = {}
    path = set()
    cycles = []
    
    def dfs(node):
        visited[node] = True
        path.add(node)
        for neighbor in graph.get(node, []):
            if neighbor in path:
                # Cycle found
                cycle_path = list(path)
                cycle_path = cycle_path[cycle_path.index(neighbor):] + [neighbor]
                cycles.append(cycle_path)
            elif neighbor not in visited:
                dfs(neighbor)
        path.remove(node)
        
    for node in graph:
        if node not in visited:
            dfs(node)
            
    return cycles

def main():
    import_graph = {}
    broken_imports = []
    
    # Traverse all files in src/
    for root, dirs, files in os.walk(SRC_DIR):
        for file in files:
            if not file.endswith(('.ts', '.tsx', '.js', '.jsx')):
                continue
                
            filepath = os.path.join(root, file)
            rel_source = os.path.relpath(filepath, BASE_DIR)
            import_graph[rel_source] = []
            
            try:
                with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
                    content = f.read()
            except Exception:
                continue
                
            for match in IMPORT_REGEX.finditer(content):
                import_clause, import_str = match.groups()
                target_res = resolve_import_path(filepath, import_str)
                
                if target_res is None:
                    continue # External or skipped
                    
                symbols = parse_imported_symbols(import_clause)
                
                if isinstance(target_res, dict) and 'casing_mismatch' in target_res:
                    actual_path = target_res['casing_mismatch']
                    rel_target = os.path.relpath(actual_path, BASE_DIR)
                    broken_imports.append({
                        'source': rel_source,
                        'import_str': import_str,
                        'error': 'Casing mismatch',
                        'expected_casing': rel_target
                    })
                    import_graph[rel_source].append(rel_target)
                elif not os.path.exists(target_res):
                    broken_imports.append({
                        'source': rel_source,
                        'import_str': import_str,
                        'error': 'File not found'
                    })
                else:
                    rel_target = os.path.relpath(target_res, BASE_DIR)
                    import_graph[rel_source].append(rel_target)
                    
                    # Verify symbols
                    exports = get_exports(target_res)
                    missing_symbols = []
                    for sym in symbols:
                        if sym == '*':
                            continue
                        if sym not in exports:
                            # Special case: Type exports might be verified differently or just ignored if type-only
                            # but let's log them to inspect
                            missing_symbols.append(sym)
                            
                    if missing_symbols:
                        broken_imports.append({
                            'source': rel_source,
                            'import_str': import_str,
                            'target_file': rel_target,
                            'error': 'Missing exported symbols',
                            'missing_symbols': missing_symbols,
                            'available_exports': list(exports)
                        })
                        
    cycles = detect_cycles(import_graph)
    
    import json
    report = {
        'broken_imports': broken_imports,
        'circular_dependencies': cycles
    }
    print(json.dumps(report, indent=2))

if __name__ == '__main__':
    main()
