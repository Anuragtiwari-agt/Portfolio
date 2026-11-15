"""
Image pipeline for the Anurag Tiwari portfolio.

Reads the professional portraits in public/photos/ and writes:
  - stage-hero.webp / stage-about.webp : background-removed, graded portrait cutouts
  - m1/m2, j1..j6                      : graded scene crops for the project / journey cards
  - og.jpg                             : social preview

Usage (from the project root):
    python scripts/make-images.py

Requires: Pillow, numpy, opencv-python-headless (cv2).
    pip install pillow numpy opencv-python-headless
"""
from PIL import Image, ImageOps, ImageEnhance
import numpy as np
import os

try:
    import cv2
except ImportError:  # pragma: no cover
    cv2 = None

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, "..", "public"))
OUT = os.path.join(ROOT, "photos")

MAX_DIM = 1000
BORDER = 0.015

# (mode, cx, cy, rx, ry) as fractions — bg = definite background, fg = subject, pr = probable subject
HINTS = [
    ("bg", 0.015, 0.5, 0.02, 0.25), ("bg", 0.985, 0.5, 0.02, 0.25),
    ("bg", 0.5, 0.99, 0.20, 0.012), ("bg", 0.5, 0.012, 0.20, 0.012),
    ("bg", 0.04, 0.03, 0.05, 0.03), ("bg", 0.96, 0.03, 0.05, 0.03),
    ("bg", 0.04, 0.97, 0.05, 0.03), ("bg", 0.96, 0.97, 0.05, 0.03),
    ("pr", 0.50, 0.55, 0.43, 0.45),
    ("fg", 0.50, 0.17, 0.05, 0.045),
    ("fg", 0.50, 0.42, 0.12, 0.12),
]


def grade(im, saturation=0.85, contrast=1.06, brightness=0.96, red=0.035, gamma=1.02):
    if isinstance(im, np.ndarray):
        im = Image.fromarray(im)
    im = ImageOps.exif_transpose(im).convert("RGB")
    im = ImageEnhance.Color(im).enhance(saturation)
    im = ImageEnhance.Contrast(im).enhance(contrast)
    im = ImageEnhance.Brightness(im).enhance(brightness)
    tint = Image.new("RGB", im.size, (229, 9, 20))
    im = Image.blend(im, tint, red)
    arr = np.asarray(im).astype(np.float32) / 255.0
    arr = np.power(np.clip(arr, 0, 1), gamma)
    return Image.fromarray((np.clip(arr, 0, 1) * 255).astype(np.uint8))


def cover(im, tw, th, bias_y=0.3):
    im = ImageOps.exif_transpose(im).convert("RGB")
    target = tw / th
    w, h = im.size
    if w / h > target:
        nw = int(round(h * target))
        x0 = (w - nw) // 2
        return im.crop((x0, 0, x0 + nw, h))
    nh = int(round(w / target))
    y0 = int((h - nh) * bias_y)
    return im.crop((0, y0, w, y0 + nh))


def cutout(path):
    if cv2 is None:
        raise RuntimeError("opencv-python-headless is required for background removal")
    img = cv2.imread(path, cv2.IMREAD_COLOR)
    h, w = img.shape[:2]
    s = MAX_DIM / max(h, w)
    small = cv2.resize(img, (int(w * s), int(h * s)), interpolation=cv2.INTER_AREA)
    sh, sw = small.shape[:2]
    mask = np.full((sh, sw), cv2.GC_PR_BGD, np.uint8)
    b = int(min(sh, sw) * BORDER)
    mask[:b, :] = cv2.GC_BGD; mask[-b:, :] = cv2.GC_BGD
    mask[:, :b] = cv2.GC_BGD; mask[:, -b:] = cv2.GC_BGD
    modes = {"bg": cv2.GC_BGD, "fg": cv2.GC_FGD, "pr": cv2.GC_PR_FGD}
    for mode, cx, cy, rx, ry in HINTS:
        cv2.ellipse(mask, (int(cx * sw), int(cy * sh)), (max(2, int(rx * sw)), max(2, int(ry * sh))),
                    0, 0, 360, modes[mode], -1)
    bgd = np.zeros((1, 65), np.float64); fgd = np.zeros((1, 65), np.float64)
    cv2.grabCut(small, mask, None, bgd, fgd, 10, cv2.GC_INIT_WITH_MASK)
    fg = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
    fg = cv2.morphologyEx(fg, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)), iterations=2)
    fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)), iterations=1)
    n, lab, stats, _ = cv2.connectedComponentsWithStats(fg, 8)
    if n > 1:
        biggest = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
        fg = np.where(lab == biggest, 255, 0).astype(np.uint8)
    fg = cv2.erode(fg, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)), iterations=1)
    fg = cv2.GaussianBlur(fg, (0, 0), 1.6)
    return cv2.cvtColor(img, cv2.COLOR_BGR2RGB), cv2.resize(fg, (w, h), interpolation=cv2.INTER_LINEAR)


def make_stage(src_name, out_name, max_h, bottom_fade):
    rgb, alpha = cutout(os.path.join(OUT, src_name))
    ys, xs = np.where(alpha > 10)
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    rgb, alpha = rgb[y0:y1, x0:x1], alpha[y0:y1, x0:x1]
    im = grade(rgb)
    scale = max_h / im.height
    nw, nh = int(im.width * scale), max_h
    im = im.resize((nw, nh), Image.LANCZOS)
    alpha = cv2.resize(alpha, (nw, nh), interpolation=cv2.INTER_AREA)
    yy = np.linspace(0, 1, nh)[:, None]
    fade = np.clip((1 - yy) / max(bottom_fade, 1e-3), 0, 1) ** 1.4
    alpha = (alpha.astype(np.float32) * fade).astype(np.uint8)
    im.putalpha(Image.fromarray(alpha))
    im.save(os.path.join(OUT, out_name), "WEBP", quality=90, method=6)
    print("cutout", out_name, im.size)


def make_scene(src_name, out_name, size, bias=0.3):
    im = cover(Image.open(os.path.join(OUT, src_name)), *size, bias_y=bias)
    im = im.resize(size, Image.LANCZOS)
    im = grade(im, saturation=0.6, brightness=0.82)
    im.save(os.path.join(OUT, out_name), "WEBP", quality=84, method=6)
    print("scene", out_name, im.size)


if __name__ == "__main__":
    make_stage("pro-1.jpg", "stage-hero.webp", 1700, 0.07)
    make_stage("pro-4.jpg", "stage-about.webp", 1500, 0.08)

    make_scene("pro-2.jpg", "m1.webp", (1280, 800), bias=0.28)
    make_scene("pro-3.jpg", "m2.webp", (1280, 800), bias=0.28)
    make_scene("pro-1.jpg", "j1.webp", (1100, 900), bias=0.22)
    make_scene("pro-2.jpg", "j2.webp", (1100, 900), bias=0.24)
    make_scene("pro-3.jpg", "j3.webp", (1100, 900), bias=0.24)
    make_scene("pro-4.jpg", "j4.webp", (1100, 900), bias=0.24)
    make_scene("pro-1.jpg", "j5.webp", (1100, 900), bias=0.34)
    make_scene("pro-4.jpg", "j6.webp", (1100, 900), bias=0.34)

    og = cover(Image.open(os.path.join(OUT, "pro-4.jpg")), 1200, 630, bias_y=0.2)
    og = og.resize((1200, 630), Image.LANCZOS)
    og = grade(og, saturation=0.6, brightness=0.82)
    og.save(os.path.join(OUT, "og.jpg"), "JPEG", quality=86)
    print("og ok")
