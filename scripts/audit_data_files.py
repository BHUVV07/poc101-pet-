import os
import re
import sys

DATA_DIR = '/Users/shreyashs/Documents/poc101-pet/src/data'

def audit_file(filepath):
    filename = os.path.basename(filepath)
    ext = os.path.splitext(filename)[1]
    
    # 1. Check extension
    if ext.lower() not in ('.ts', '.tsx', '.js', '.jsx', '.json'):
        return {'status': 'broken', 'reason': f'Incorrect extension: {ext}'}
        
    # 2. Check existence
    if not os.path.exists(filepath):
        return {'status': 'broken', 'reason': 'File does not exist'}
        
    size = os.path.getsize(filepath)
    # 3. Check empty
    if size == 0:
        return {'status': 'empty', 'reason': 'Empty file (0 bytes)'}
        
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return {'status': 'broken', 'reason': f'Read error: {str(e)}'}
        
    # 4. Check for exports
    # Let's search for "export" keywords
    export_matches = re.findall(r'\bexport\b', content)
    if not export_matches:
        # Check if it's a JSON file
        if ext.lower() == '.json':
            return {'status': 'valid', 'type': 'JSON', 'exports': ['default']}
        return {'status': 'missing_exports', 'reason': 'No export statements found'}
        
    # 5. Check for common regex replacement corruption or truncation
    # e.g. unclosed brackets, weird characters, broken import paths
    bracket_balance = content.count('{') - content.count('}')
    square_balance = content.count('[') - content.count(']')
    
    # Try to extract export names
    exports = []
    # Named exports: export const/function/let/var/interface/type/enum/class X
    named_exports = re.findall(r'\bexport\s+(?:const|function|let|var|interface|type|enum|class|default)\s+([a-zA-Z0-9_]+)', content)
    exports.extend(named_exports)
    
    # Special check: export { X, Y }
    destructured_exports = re.findall(r'\bexport\s*\{([^}]+)\}', content)
    for group in destructured_exports:
        for item in group.split(','):
            item_clean = item.split(' as ')[-1].strip()
            if item_clean:
                exports.append(item_clean)
                
    # Detect truncated files (e.g. ends in the middle of a word or syntax)
    is_truncated = False
    if bracket_balance != 0 or square_balance != 0:
        is_truncated = True
        
    status = 'valid'
    reason = None
    if is_truncated:
        status = 'broken'
        reason = f'Malformed syntax or truncated file (Bracket balance: {bracket_balance}, Square balance: {square_balance})'
        
    return {
        'status': status,
        'reason': reason,
        'size': size,
        'exports': exports,
        'bracket_balance': bracket_balance,
        'square_balance': square_balance
    }

def main():
    if not os.path.exists(DATA_DIR):
        print(f"Data directory {DATA_DIR} does not exist!")
        sys.exit(1)
        
    files = [f for f in os.listdir(DATA_DIR) if os.path.isfile(os.path.join(DATA_DIR, f))]
    
    report = {
        'valid': {},
        'broken': {},
        'empty': {},
        'missing_exports': {}
    }
    
    for file in files:
        filepath = os.path.join(DATA_DIR, file)
        res = audit_file(filepath)
        status = res['status']
        
        if status == 'valid':
            report['valid'][file] = res
        elif status == 'broken':
            report['broken'][file] = res
        elif status == 'empty':
            report['empty'][file] = res
        elif status == 'missing_exports':
            report['missing_exports'][file] = res
            
    import json
    print(json.dumps(report, indent=2))

if __name__ == '__main__':
    main()
