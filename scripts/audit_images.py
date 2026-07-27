import os
import hashlib
import json
import subprocess
from collections import defaultdict

IMAGE_EXTENSIONS = ('.jpg', '.jpeg', '.png', '.webp')
PUBLIC_DIR = '/Users/shreyashs/Documents/poc101-pet/public'

def get_image_dimensions(filepath):
    # Attempt to use ImageMagick's identify command
    try:
        result = subprocess.run(
            ['identify', '-format', '%wx%h', filepath],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True
        )
        if result.returncode == 0:
            dims = result.stdout.strip()
            if dims:
                return dims
    except Exception:
        pass
    
    # Fallback to PIL
    try:
        from PIL import Image
        with Image.open(filepath) as img:
            return f"{img.width}x{img.height}"
    except Exception:
        pass
    
    return "Unknown"

def sha256_file(filepath):
    h = hashlib.sha256()
    try:
        with open(filepath, 'rb') as f:
            for chunk in iter(lambda: f.read(65536), b''):
                h.update(chunk)
        return h.hexdigest()
    except Exception:
        return None

def run_audit():
    images = []
    
    for root, dirs, files in os.walk(PUBLIC_DIR):
        for d in ['.git', 'node_modules', '.next', 'dist', 'build', 'coverage', 'out']:
            if d in dirs:
                dirs.remove(d)
                
        for file in files:
            ext = os.path.splitext(file)[1].lower()
            if ext in IMAGE_EXTENSIONS:
                filepath = os.path.join(root, file)
                relpath = os.path.relpath(filepath, PUBLIC_DIR)
                size_bytes = os.path.getsize(filepath)
                hash_val = sha256_file(filepath)
                dimensions = get_image_dimensions(filepath)
                
                images.append({
                    'filepath': filepath,
                    'relpath': relpath,
                    'size': size_bytes,
                    'hash': hash_val,
                    'dimensions': dimensions,
                    'format': ext[1:].upper()
                })
                
    total_images = len(images)
    total_storage = sum(img['size'] for img in images)
    
    folder_storage = defaultdict(int)
    folder_count = defaultdict(int)
    for img in images:
        parent_folder = os.path.dirname(img['relpath'])
        if not parent_folder:
            parent_folder = '/'
        folder_storage[parent_folder] += img['size']
        folder_count[parent_folder] += 1
        
    sorted_images = sorted(images, key=lambda x: x['size'], reverse=True)
    largest_20 = sorted_images[:20]
    
    larger_250k = [img for img in images if img['size'] > 250 * 1024]
    larger_500k = [img for img in images if img['size'] > 500 * 1024]
    larger_1m = [img for img in images if img['size'] > 1024 * 1024]
    
    hash_map = defaultdict(list)
    for img in images:
        if img['hash']:
            hash_map[img['hash']].append(img)
            
    duplicates = {h: imgs for h, imgs in hash_map.items() if len(imgs) > 1}
    
    format_distribution = defaultdict(int)
    for img in images:
        format_distribution[img['format']] += 1
        
    report = {
        'total_images': total_images,
        'total_storage_bytes': total_storage,
        'folder_wise': {f: {'bytes': b, 'count': folder_count[f]} for f, b in folder_storage.items()},
        'largest_20': [{
            'relpath': img['relpath'],
            'size_bytes': img['size'],
            'dimensions': img['dimensions'],
            'format': img['format']
        } for img in largest_20],
        'larger_250k': len(larger_250k),
        'larger_500k': len(larger_500k),
        'larger_1m': len(larger_1m),
        'duplicate_groups_count': len(duplicates),
        'duplicates': {h: [img['relpath'] for img in imgs] for h, imgs in duplicates.items()},
        'format_distribution': dict(format_distribution)
    }
    
    print(json.dumps(report, indent=2))

if __name__ == '__main__':
    run_audit()
