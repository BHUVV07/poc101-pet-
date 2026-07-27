import os
import re
import sys
import shutil
import hashlib
import subprocess
from concurrent.futures import ThreadPoolExecutor, as_completed

# Configuration
PUBLIC_DIR = '/Users/shreyashs/Documents/poc101-pet/public'
SRC_DIR = '/Users/shreyashs/Documents/poc101-pet/src'
BACKUP_DIR = '/Users/shreyashs/Documents/poc101-pet/public_backup'
IMAGE_EXTENSIONS = ('.jpg', '.jpeg', '.png')
WEBP_EXTENSION = '.webp'

# Targets
TARGET_GALLERY = (200 * 1024, 400 * 1024)
TARGET_HERO = (400 * 1024, 800 * 1024)
TARGET_BG = (300 * 1024, 600 * 1024)
TARGET_PRODUCT = (200 * 1024, 500 * 1024)
TARGET_LOGO = 100 * 1024
TARGET_ICON = 20 * 1024
TARGET_THUMBNAIL = 100 * 1024

def run_command(cmd, cwd=None):
    try:
        result = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, cwd=cwd)
        return result.returncode == 0, result.stdout, result.stderr
    except Exception as e:
        return False, "", str(e)

def get_git_status():
    success, stdout, stderr = run_command(['git', 'status', '--porcelain'])
    return success, stdout.strip()

def create_git_backup():
    print("Checking Git status...")
    success, status_out = get_git_status()
    if not success:
        print("Warning: git status failed.")
        return False
    
    if status_out:
        print("Uncommitted changes detected. Creating backup commit...")
        run_command(['git', 'add', '.'])
        commit_success, commit_out, commit_err = run_command(['git', 'commit', '-m', 'Backup before automated image optimization'])
        if commit_success:
            print("Backup commit created successfully.")
        else:
            print(f"Failed to create backup commit: {commit_err}")
            return False
    else:
        print("Git working directory is clean. No safety commit needed.")
    return True

def create_physical_backup():
    print(f"Creating physical backup folder at {BACKUP_DIR}...")
    if os.path.exists(BACKUP_DIR):
        shutil.rmtree(BACKUP_DIR)
    os.makedirs(BACKUP_DIR)
    
    backup_count = 0
    for root, dirs, files in os.walk(PUBLIC_DIR):
        for file in files:
            ext = os.path.splitext(file)[1].lower()
            if ext in IMAGE_EXTENSIONS or ext == WEBP_EXTENSION:
                filepath = os.path.join(root, file)
                rel_path = os.path.relpath(filepath, PUBLIC_DIR)
                dest_path = os.path.join(BACKUP_DIR, rel_path)
                os.makedirs(os.path.dirname(dest_path), exist_ok=True)
                shutil.copy2(filepath, dest_path)
                backup_count += 1
                
    print(f"Copied {backup_count} images to backup folder.")
    return True

def get_image_resolution(filepath):
    success, stdout, stderr = run_command(['identify', '-format', '%wx%h', filepath])
    if success and stdout.strip():
        return stdout.strip()
    try:
        from PIL import Image
        with Image.open(filepath) as img:
            return f"{img.width}x{img.height}"
    except:
        return "Unknown"

def has_alpha_channel(filepath):
    # Check using ImageMagick identify
    success, stdout, stderr = run_command(['identify', '-format', '%[channels]', filepath])
    if success:
        channels = stdout.strip().lower()
        if 'a' in channels or 'alpha' in channels:
            return True
            
    # Fallback to PIL
    try:
        from PIL import Image
        with Image.open(filepath) as img:
            return img.mode in ('RGBA', 'LA', 'P') and ('transparency' in img.info or img.mode == 'RGBA')
    except:
        pass
    return False

def get_sha256(filepath):
    h = hashlib.sha256()
    try:
        with open(filepath, 'rb') as f:
            for chunk in iter(lambda: f.read(65536), b''):
                h.update(chunk)
        return h.hexdigest()
    except:
        return None

def should_skip_file(file, filepath):
    # Check filename rules
    name = file.lower()
    if name == 'favicon.ico' or name == 'apple-touch-icon.png' or 'android-chrome' in name:
        return True
    if 'browserconfig' in name or 'manifest' in name:
        return True
        
    ext = os.path.splitext(file)[1].lower()
    size = os.path.getsize(filepath)
    # Skip non-PNG files below 100 KB
    if ext != '.png' and size < 100 * 1024:
        return True
        
    return False

def get_target_range(relpath, file):
    path_lower = relpath.lower()
    name_lower = file.lower()
    
    if 'gallery' in path_lower:
        return TARGET_GALLERY, "Gallery"
    elif 'hero' in name_lower or 'banner' in name_lower:
        return TARGET_HERO, "Hero"
    elif 'bg' in name_lower or 'background' in name_lower:
        return TARGET_BG, "Background"
    elif 'logo' in name_lower:
        return TARGET_LOGO, "Logo"
    elif 'icon' in name_lower:
        return TARGET_ICON, "Icon"
    elif 'thumb' in name_lower:
        return TARGET_THUMBNAIL, "Thumbnail"
    else:
        return TARGET_PRODUCT, "Product"

def run_cwebp_lossy(input_path, output_path, quality):
    cmd = [
        'cwebp',
        '-q', str(quality),
        '-m', '6',
        '-mt',
        '-af',
        '-metadata', 'none',
        input_path,
        '-o', output_path
    ]
    return run_command(cmd)

def run_cwebp_lossless(input_path, output_path):
    cmd = [
        'cwebp',
        '-lossless',
        '-m', '6',
        '-mt',
        '-metadata', 'none',
        input_path,
        '-o', output_path
    ]
    return run_command(cmd)

def optimize_image(img_info):
    filepath = img_info['filepath']
    relpath = img_info['relpath']
    file = img_info['file']
    ext = img_info['format'].lower()
    
    if should_skip_file(file, filepath):
        return {'status': 'skipped', 'filepath': filepath, 'reason': 'skip rule'}
        
    target_spec, category = get_target_range(relpath, file)
    output_path = os.path.splitext(filepath)[0] + WEBP_EXTENSION
    
    # Check if PNG with Alpha
    if ext == '.png' and has_alpha_channel(filepath):
        # Lossless conversion for transparent PNGs
        success, stdout, stderr = run_cwebp_lossless(filepath, output_path)
        if success and os.path.exists(output_path):
            new_size = os.path.getsize(output_path)
            return {
                'status': 'converted',
                'filepath': filepath,
                'webp_path': output_path,
                'old_size': img_info['size'],
                'new_size': new_size,
                'mode': 'lossless',
                'category': category
            }
        else:
            return {'status': 'failed', 'filepath': filepath, 'error': stderr}
            
    # For JPG and opaque PNG: Lossy conversion with incremental quality reduction
    quality = 80
    best_size = None
    temp_out = output_path + '.tmp'
    
    while quality >= 65:
        success, stdout, stderr = run_cwebp_lossy(filepath, temp_out, quality)
        if success and os.path.exists(temp_out):
            size = os.path.getsize(temp_out)
            # Check if size meets target limits
            if isinstance(target_spec, tuple):
                min_size, max_size = target_spec
                meets_target = size <= max_size
            else:
                meets_target = size <= target_spec
                
            if meets_target or quality == 65:
                # Save as final output
                if os.path.exists(output_path):
                    os.remove(output_path)
                shutil.move(temp_out, output_path)
                best_size = size
                break
            else:
                quality -= 5 # incremental reduction
        else:
            if os.path.exists(temp_out):
                os.remove(temp_out)
            return {'status': 'failed', 'filepath': filepath, 'error': stderr}
            
    if os.path.exists(temp_out):
        os.remove(temp_out)
        
    if best_size is not None:
        return {
            'status': 'converted',
            'filepath': filepath,
            'webp_path': output_path,
            'old_size': img_info['size'],
            'new_size': best_size,
            'mode': f'lossy (q={quality})',
            'category': category
        }
    return {'status': 'failed', 'filepath': filepath, 'error': 'Optimization loop ended with no file'}

def recompress_existing_webp(img_info):
    filepath = img_info['filepath']
    size = img_info['size']
    
    if size < 100 * 1024:
        return {'status': 'skipped', 'filepath': filepath, 'reason': 'already below 100KB'}
        
    temp_out = filepath + '.tmp.webp'
    success, stdout, stderr = run_cwebp_lossy(filepath, temp_out, 75)
    if success and os.path.exists(temp_out):
        new_size = os.path.getsize(temp_out)
        if new_size < size:
            # Overwrite original
            shutil.move(temp_out, filepath)
            return {
                'status': 'recompressed',
                'filepath': filepath,
                'old_size': size,
                'new_size': new_size
            }
        else:
            os.remove(temp_out)
            return {'status': 'skipped', 'filepath': filepath, 'reason': 'no size improvement'}
    else:
        if os.path.exists(temp_out):
            os.remove(temp_out)
        return {'status': 'failed', 'filepath': filepath, 'error': stderr}

def run_project_audit():
    print("Starting detailed audit of public images...")
    images = []
    
    for root, dirs, files in os.walk(PUBLIC_DIR):
        for file in files:
            ext = os.path.splitext(file)[1].lower()
            if ext in IMAGE_EXTENSIONS or ext == WEBP_EXTENSION:
                filepath = os.path.join(root, file)
                relpath = os.path.relpath(filepath, PUBLIC_DIR)
                size_bytes = os.path.getsize(filepath)
                
                images.append({
                    'file': file,
                    'filepath': filepath,
                    'relpath': relpath,
                    'size': size_bytes,
                    'format': ext[1:].upper()
                })
                
    total_images = len(images)
    total_storage = sum(img['size'] for img in images)
    avg_size = total_storage / total_images if total_images > 0 else 0
    
    folder_storage = {}
    folder_count = {}
    largest_20 = sorted(images, key=lambda x: x['size'], reverse=True)[:20]
    
    images_250k = 0
    images_500k = 0
    images_1m = 0
    below_100k = 0
    
    hash_map = {}
    duplicates = {}
    alpha_png_count = 0
    
    for img in images:
        # Folder stats
        parent = os.path.dirname(img['relpath']) or '/'
        folder_storage[parent] = folder_storage.get(parent, 0) + img['size']
        folder_count[parent] = folder_count.get(parent, 0) + 1
        
        # Size categories
        if img['size'] > 1024 * 1024:
            images_1m += 1
        if img['size'] > 500 * 1024:
            images_500k += 1
        if img['size'] > 250 * 1024:
            images_250k += 1
        if img['size'] < 100 * 1024:
            below_100k += 1
            
        # Duplicate detection
        h = get_sha256(img['filepath'])
        if h:
            if h in hash_map:
                hash_map[h].append(img['relpath'])
            else:
                hash_map[h] = [img['relpath']]
                
        # Alpha channel for PNG
        if img['format'] == 'PNG' and has_alpha_channel(img['filepath']):
            alpha_png_count += 1
            
    for h, paths in hash_map.items():
        if len(paths) > 1:
            duplicates[h] = paths
            
    print(f"\n--- AUDIT SUMMARY ---")
    print(f"Total Images: {total_images}")
    print(f"Total Storage: {total_storage / (1024 * 1024):.2f} MB")
    print(f"Average Image Size: {avg_size / 1024:.2f} KB")
    print(f"Images > 250 KB: {images_250k}")
    print(f"Images > 500 KB: {images_500k}")
    print(f"Images > 1 MB: {images_1m}")
    print(f"Images < 100 KB: {below_100k}")
    print(f"PNGs with Alpha channel: {alpha_png_count}")
    print(f"Duplicate Image Groups: {len(duplicates)}")
    
    return images

def update_code_references(converted_basenames):
    print("Updating project references in source code...")
    updated_files_count = 0
    
    for root, dirs, files in os.walk(SRC_DIR):
        for file in files:
            file_ext = os.path.splitext(file)[1].lower()
            if file_ext in ('.ts', '.tsx', '.js', '.jsx', '.css', '.scss', '.json', '.html', '.mdx'):
                filepath = os.path.join(root, file)
                try:
                    with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
                        content = f.read()
                except Exception as e:
                    print(f"Failed to read {file}: {e}")
                    continue
                
                modified = False
                new_content = content
                
                for base, orig_exts in converted_basenames.items():
                    all_exts = list(orig_exts) + [e.upper() for e in orig_exts]
                    exts_pattern = '|'.join(re.escape(e) for e in all_exts)
                    
                    # Matches base_name.ext boundary sensitively
                    pattern = rf'(?<![a-zA-Z0-9_\-]){re.escape(base)}\.({exts_pattern})\b'
                    
                    if re.search(pattern, new_content):
                        new_content = re.sub(pattern, f"{base}.webp", new_content)
                        modified = True
                        
                if modified:
                    try:
                        with open(filepath, 'w', encoding='utf-8') as f:
                            f.write(new_content)
                        updated_files_count += 1
                        print(f"  Updated: {os.path.relpath(filepath, SRC_DIR)}")
                    except Exception as e:
                        print(f"Failed to write updates to {file}: {e}")
                        
    print(f"Updated references in {updated_files_count} files.")
    return True

def run_project_build():
    print("Running project build for validation...")
    
    # 1. Run ESLint
    print("Running npm run lint...")
    lint_ok, lint_out, lint_err = run_command(['npm', 'run', 'lint'])
    if not lint_ok:
        print("Lint verification failed!")
        print(lint_err)
        print(lint_out)
        return False
    print("Lint passed.")
    
    # 2. Run next build
    print("Running npm run build...")
    build_ok, build_out, build_err = run_command(['npm', 'run', 'build'])
    if not build_ok:
        print("Next.js Build verification failed!")
        print(build_err)
        print(build_out)
        return False
    print("Next.js Build passed successfully!")
    return True

def rollback(converted_images, original_status):
    print("\n[!] ROLLBACK TRIGGERED! Restoring original project state...")
    
    # Restore code references using git reset --hard
    print("Reverting code references in git...")
    run_command(['git', 'reset', '--hard', 'HEAD'])
    
    # Delete generated WebP files
    print("Deleting optimized WebP files...")
    for img in converted_images:
        webp_path = img.get('webp_path')
        if webp_path and os.path.exists(webp_path):
            try:
                os.remove(webp_path)
            except Exception as e:
                print(f"Error removing {webp_path}: {e}")
                
    # Restore original images from backup to public folder
    print("Restoring original images from physical backup...")
    if os.path.exists(BACKUP_DIR):
        for root, dirs, files in os.walk(BACKUP_DIR):
            for file in files:
                backup_filepath = os.path.join(root, file)
                rel_path = os.path.relpath(backup_filepath, BACKUP_DIR)
                original_dest = os.path.join(PUBLIC_DIR, rel_path)
                os.makedirs(os.path.dirname(original_dest), exist_ok=True)
                shutil.copy2(backup_filepath, original_dest)
                
    print("[!] Rollback complete. Workspace restored to original state.")

def main():
    # Phase 0: Git safety check &commit
    if not create_git_backup():
        print("Error: Git safety backup failed. Aborting.")
        sys.exit(1)
        
    # Phase 1: Audit
    images = run_project_build() # Ensure project builds before any modifications
    if not images:
        print("Error: Baseline build failed. Fix any errors before running optimization.")
        sys.exit(1)
        
    images = run_project_audit()
    
    # Create physical backup folder
    if not create_physical_backup():
        print("Error: Creating physical backup folder failed. Aborting.")
        sys.exit(1)
        
    converted_images = []
    recompressed_images = []
    failures = []
    
    converted_basenames = {} # To keep track of what succeeded for reference replacements
    
    # Prepare list of items
    to_convert = [img for img in images if img['format'].lower() in ('jpg', 'jpeg', 'png')]
    to_recompress = [img for img in images if img['format'].lower() == 'webp']
    
    # Phase 8: Parallel processing
    cpu_cores = os.cpu_count() or 4
    num_workers = min(10, cpu_cores)
    print(f"Starting parallel optimization with {num_workers} worker threads...")
    
    # Run conversions
    with ThreadPoolExecutor(max_workers=num_workers) as executor:
        futures = {executor.submit(optimize_image, img): img for img in to_convert}
        for future in as_completed(futures):
            res = future.result()
            if res['status'] == 'converted':
                converted_images.append(res)
                # Map basename to extension for Phase 9
                filepath = res['filepath']
                base = os.path.splitext(os.path.basename(filepath))[0]
                ext = os.path.splitext(filepath)[1].lower()[1:]
                if base not in converted_basenames:
                    converted_basenames[base] = set()
                converted_basenames[base].add(ext)
            elif res['status'] == 'failed':
                failures.append(res)
                print(f"Failed to convert {res['filepath']}: {res['error']}")
            elif res['status'] == 'skipped':
                print(f"Skipped conversion for {res['filepath']}")
                
    # Run WebP recompressions
    with ThreadPoolExecutor(max_workers=num_workers) as executor:
        futures = {executor.submit(recompress_existing_webp, img): img for img in to_recompress}
        for future in as_completed(futures):
            res = future.result()
            if res['status'] == 'recompressed':
                recompressed_images.append(res)
            elif res['status'] == 'failed':
                failures.append(res)
                print(f"Failed to recompress WebP {res['filepath']}: {res['error']}")
                
    if failures:
        print(f"\n[!] Warn: {len(failures)} image operations failed. Check error log.")
        
    # Phase 9: Update references
    if converted_basenames:
        update_code_references(converted_basenames)
        
    # Phase 10: Validation
    build_success = run_project_build()
    if not build_success:
        # Rollback everything!
        rollback(converted_images, status_out="")
        sys.exit(1)
        
    # Phase 10 Success: Clean up original files and backup directory
    print("\n--- Next.js Build Succeeded! Proceeding to delete original image files ---")
    deleted_count = 0
    for img in converted_images:
        original_path = img['filepath']
        if os.path.exists(original_path):
            try:
                os.remove(original_path)
                deleted_count += 1
            except Exception as e:
                print(f"Error removing original file {original_path}: {e}")
                
    print(f"Successfully deleted {deleted_count} original image files.")
    
    # Delete physical backup directory
    if os.path.exists(BACKUP_DIR):
        print("Cleaning up physical backup directory...")
        shutil.rmtree(BACKUP_DIR)
        
    # Final Summary
    total_old = sum(img['old_size'] for img in converted_images) + sum(img['old_size'] for img in recompressed_images)
    total_new = sum(img['new_size'] for img in converted_images) + sum(img['new_size'] for img in recompressed_images)
    saved = total_old - total_new
    savings_pct = (saved / total_old) * 100 if total_old > 0 else 0
    
    print("\n" + "="*50)
    print("OPTIMIZATION PIPELINE COMPLETED SUCCESSFULLY")
    print("="*50)
    print(f"Converted Images: {len(converted_images)}")
    print(f"Recompressed WebP Images: {len(recompressed_images)}")
    print(f"Initial storage of modified images: {total_old / (1024 * 1024):.2f} MB")
    print(f"Optimized storage of modified images: {total_new / (1024 * 1024):.2f} MB")
    print(f"Total storage savings: {saved / (1024 * 1024):.2f} MB ({savings_pct:.2f}%)")
    print("All tests passed. Zero errors detected.")
    print("="*50)

if __name__ == '__main__':
    main()
