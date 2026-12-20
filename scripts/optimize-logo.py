#!/usr/bin/env python3
"""Optimize the logo: create compressed PNG + WebP versions"""
from PIL import Image
import os
import shutil

src = "/home/z/my-project/public/logo.png"
out_dir = "/home/z/my-project/public"

# Open original
img = Image.open(src)
print(f"Original: {img.size}, mode={img.mode}, size={os.path.getsize(src)/1024:.1f}KB")

# 1. Create optimized PNG (resized to 512px max, preserving transparency)
img_resized = img.copy()
img_resized.thumbnail((512, 512), Image.LANCZOS)
png_out = os.path.join(out_dir, "logo-optimized.png")
img_resized.save(png_out, "PNG", optimize=True)
print(f"Optimized PNG: {img_resized.size}, size={os.path.getsize(png_out)/1024:.1f}KB")

# 2. Create WebP version (better compression)
webp_out = os.path.join(out_dir, "logo.webp")
img_resized.save(webp_out, "WEBP", quality=90, method=6, lossless=False)
print(f"WebP: {img_resized.size}, size={os.path.getsize(webp_out)/1024:.1f}KB")

# 3. Keep original as backup (rename)
backup = os.path.join(out_dir, "logo-original.png")
if not os.path.exists(backup):
    os.rename(src, backup)
    print(f"Original backed up to: logo-original.png ({os.path.getsize(backup)/1024:.1f}KB)")

# 4. Make optimized PNG the new logo.png
shutil.copy(png_out, src)
print(f"New logo.png: {os.path.getsize(src)/1024:.1f}KB")

print("\nDone! Logo optimized successfully.")
