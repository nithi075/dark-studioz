"""Creates a .webp next to every .jpg in public/images (originals are never touched). Run: python3 scripts/make-webp.py"""
import glob, os
from PIL import Image
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
n = 0
for f in glob.glob(os.path.join(root, "public/images/*.jpg")):
    Image.open(f).convert("RGB").save(f[:-4] + ".webp", "WEBP", quality=78, method=6); n += 1
print(n, "webp files")
