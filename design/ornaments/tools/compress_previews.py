"""Shrink preview PNGs (256-colour, dithered) so the public repo stays light. Run after render.mjs."""
import glob, os, sys
from PIL import Image
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'previews')
for f in sorted(glob.glob(os.path.join(root, '*.png'))):
    before = os.path.getsize(f)
    im = Image.open(f).convert('RGB')
    im.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG).save(f, optimize=True)
    print(f'{os.path.basename(f)}: {before // 1024} KB -> {os.path.getsize(f) // 1024} KB')
