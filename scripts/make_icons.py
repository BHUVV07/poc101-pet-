import os
from PIL import Image

def make_square(img_path, target_size=512):
    img = Image.open(img_path)
    img = img.convert("RGBA")
    width, height = img.size
    
    # Create a transparent background square
    max_dim = max(width, height)
    square_img = Image.new("RGBA", (max_dim, max_dim), (0, 0, 0, 0))
    
    # Paste the original image centered
    offset_x = (max_dim - width) // 2
    offset_y = (max_dim - height) // 2
    square_img.paste(img, (offset_x, offset_y), img)
    
    # Resize to target size
    return square_img.resize((target_size, target_size), Image.Resampling.LANCZOS)

def main():
    logo_path = "public/manasa-logo.webp"
    
    # Create square icon (512x512)
    icon_512 = make_square(logo_path, 512)
    icon_512.save("src/app/icon.png", format="PNG")
    print("Saved src/app/icon.png")
    
    # Create apple-icon (180x180)
    icon_180 = make_square(logo_path, 180)
    icon_180.save("src/app/apple-icon.png", format="PNG")
    print("Saved src/app/apple-icon.png")
    
    # Create favicon (32x32)
    icon_32 = make_square(logo_path, 32)
    icon_32.save("src/app/favicon.ico", format="ICO")
    print("Saved src/app/favicon.ico")

if __name__ == "__main__":
    main()
