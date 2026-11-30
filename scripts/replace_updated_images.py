import os
import shutil
from PIL import Image

new_dir = os.path.abspath('images/newimg')
old_dir = os.path.abspath('images')
public_dir = os.path.abspath('public/assets/images')

replacements = [
    # (new_image_name, old_image_name_in_images_and_public)
    ('file_00000000989c82118f6c921e0f27a5f0.png', 'WhatsApp Image 2026-10-07 at 9.29.05 PM.jpeg'),
    ('1000222349_cleaned.png', 'WhatsApp Image 2026-10-07 at 9.30.46 PM.jpeg'),
    ('1000222349_cleaned.png', 'WhatsApp Image 2026-10-11 at 1.22.11 PM.jpeg'),
    ('1000222352_cleaned.png', 'WhatsApp Image 2026-10-11 at 1.23.00 PM (1).jpeg'),
    ('1000222353_cleaned.png', 'WhatsApp Image 2026-10-11 at 1.23.00 PM.jpeg'),
    ('1000222362_cleaned.png', 'WhatsApp Image 2026-10-16 at 8.07.41 PM (2).jpeg'),
    ('file_00000000aa2c820884ec90a10240adf4.png', 'WhatsApp Image 2026-10-16 at 8.07.41 PM (1).jpeg'),
    ('file_0000000053d48208a1c211fe5cac7232.png', 'WhatsApp Image 2026-10-16 at 8.07.42 PM.jpeg'),
    ('file_00000000f05c8208915cf4d22d21d7e5.png', 'WhatsApp Image 2026-10-07 at 9.29.06 PM.jpeg'),
    ('file_00000000f05c8208915cf4d22d21d7e5.png', 'WhatsApp Image 2026-10-07 at 9.29.39 PM.jpeg'),
]

print("Starting replacement of old images with new updated images...")

for new_f, old_f in replacements:
    src_path = os.path.join(new_dir, new_f)
    target_images_path = os.path.join(old_dir, old_f)
    target_public_path = os.path.join(public_dir, old_f)

    print(f"\nProcessing: {new_f} -> {old_f}")
    
    with Image.open(src_path) as img:
        # Convert RGBA to RGB with white background if saving as JPEG
        if img.mode in ('RGBA', 'LA') or (img.mode == 'P' and 'transparency' in img.info):
            rgb_img = Image.new('RGB', img.size, (255, 255, 255))
            if img.mode == 'P':
                img = img.convert('RGBA')
            rgb_img.paste(img, mask=img.split()[-1])
        else:
            rgb_img = img.convert('RGB')
        
        # Save to images/ folder
        rgb_img.save(target_images_path, 'JPEG', quality=98, subsampling=0)
        print(f"  ✓ Updated in images/: {old_f} ({os.path.getsize(target_images_path)/1024:.1f} KB)")

        # Save to public/assets/images/ folder
        rgb_img.save(target_public_path, 'JPEG', quality=98, subsampling=0)
        print(f"  ✓ Updated in public/assets/images/: {old_f} ({os.path.getsize(target_public_path)/1024:.1f} KB)")

# Also copy all 8 pristine PNG files into images/ and public/assets/images/ with clean names
png_files = sorted(os.listdir(new_dir))
for pf in png_files:
    src_png = os.path.join(new_dir, pf)
    dst_images_png = os.path.join(old_dir, pf)
    dst_public_png = os.path.join(public_dir, pf)
    
    shutil.copy2(src_png, dst_images_png)
    shutil.copy2(src_png, dst_public_png)
    print(f"Copied pristine PNG: {pf}")

print("\nAll replacements completed successfully!")
