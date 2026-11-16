"""Enhance SILVER OST photos and export responsive WebP + monochrome logo.

Usage: python process-images.py <originals dir> <output dir> [<upscaled dir>]

<upscaled dir> (optional) holds 4x AI upscales of the originals, made with
Real-ESRGAN (https://github.com/xinntao/Real-ESRGAN, model realesrgan-x4plus):
    realesrgan-ncnn-vulkan -i <original> -o <upscaled dir>/<name from UPSCALED>.png -n realesrgan-x4plus
When an upscale exists it replaces the classic cleanup + resize path.
"""
import sys
from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

SRC = Path(sys.argv[1])
OUT = Path(sys.argv[2])
UP = Path(sys.argv[3]) if len(sys.argv) > 3 else None
OUT.mkdir(parents=True, exist_ok=True)

# name -> (source file, settings)
#   shadows: lift dark tones (0..0.5)   highlights: pull bright tones down (0..0.3)
#   clarity: large-radius local contrast  warmth: +warmer / -cooler
#   denoise: JPEG artifact cleanup strength (0..1)
PHOTOS = {
    'exterior-dusk':    ('silver-ost-exterior-1.jpg', dict(shadows=0.30, highlights=0.10, contrast=1.05, color=1.08, clarity=28, warmth=0.015, denoise=0.25, big=True)),
    'exterior-day':     ('silver-ost-exterior-2.jpg', dict(shadows=0.12, highlights=0.18, contrast=1.08, color=1.10, clarity=30, warmth=0.02, denoise=0.2)),
    'inspection-front': ('silver-ost-technical-inspection-1.jpg', dict(shadows=0.08, highlights=0.12, contrast=1.02, color=0.90, clarity=18, warmth=0.0, denoise=0.7)),
    'inspection-side':  ('silver-ost-technical-inspection-2.jpg', dict(shadows=0.10, highlights=0.15, contrast=1.02, color=0.86, clarity=18, warmth=0.0, denoise=0.7)),
    'interior':         ('silver-ost-interior.jpg', dict(shadows=0.15, highlights=0.08, contrast=1.06, color=1.04, clarity=24, warmth=0.025, denoise=0.25)),
    'signage':          ('silver-ost.jpg', dict(shadows=0.10, highlights=0.10, contrast=1.06, color=1.0, clarity=16, warmth=0.0, denoise=0.8)),
    # Café terrace + "Caffe" sign, cropped from the dusk exterior (crop = left, top, right, bottom as fractions).
    'cafe-terrace':     ('silver-ost-exterior-1.jpg', dict(shadows=0.30, highlights=0.10, contrast=1.05, color=1.08, clarity=24, warmth=0.02, denoise=0.25, crop=(0.0, 0.2, 0.6, 0.76))),
    'canopy-night':     ('silver-ost.png', dict(shadows=0.10, highlights=0.0, contrast=1.04, color=1.04, clarity=20, warmth=0.0, denoise=0.0, big=True)),
}
# Real-ESRGAN output file per original (silver-ost.jpg and .png would otherwise collide).
UPSCALED = {
    'silver-ost-exterior-1.jpg': 'silver-ost-exterior-1.png',
    'silver-ost-exterior-2.jpg': 'silver-ost-exterior-2.png',
    'silver-ost-technical-inspection-1.jpg': 'silver-ost-technical-inspection-1.png',
    'silver-ost-technical-inspection-2.jpg': 'silver-ost-technical-inspection-2.png',
    'silver-ost-interior.jpg': 'silver-ost-interior.png',
    'silver-ost.jpg': 'silver-ost-signage.png',
    'silver-ost.png': 'silver-ost.png',
}
MASTER_W = 2560  # largest exported width
WIDTHS = [640, 1280, 1920, 2560]
WEBP = dict(quality=88, method=6)


def tone_lut(shadows, highlights):
    """Tone curve that opens up shadows and rolls off highlights, keeping midtones."""
    lut = []
    for i in range(256):
        x = i / 255
        y = x + shadows * x * (1 - x) ** 2 * 2.2 - highlights * x ** 2 * (1 - x) * 2.2
        lut.append(max(0, min(255, round(y * 255))))
    return lut * 3


def warm(im, amount):
    if not amount:
        return im
    r, g, b = im.split()
    r = r.point(lambda v: min(255, round(v * (1 + amount))))
    b = b.point(lambda v: round(v * (1 - amount)))
    return Image.merge('RGB', (r, g, b))


def clean(im, strength):
    """Reduce JPEG blocking / mosquito noise while keeping edges: blur only flat areas."""
    if strength <= 0:
        return im
    smooth = im.filter(ImageFilter.GaussianBlur(0.9)).filter(ImageFilter.MedianFilter(3))
    # Edge mask: strong edges keep the original pixels, flat regions take the smoothed ones.
    edges = im.convert('L').filter(ImageFilter.FIND_EDGES).filter(ImageFilter.MaxFilter(3))
    edges = edges.point(lambda v: min(255, v * 4)).filter(ImageFilter.GaussianBlur(1.2))
    keep = edges.point(lambda v: round(255 - (255 - v) * strength))
    return Image.composite(im, smooth, keep)


def upscale(im, target_w):
    """Staged upscale (≤1.5x per step) with light sharpening between steps — crisper than one big jump."""
    while im.width < target_w:
        w = min(target_w, round(im.width * 1.5))
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        im = im.filter(ImageFilter.UnsharpMask(radius=1.0, percent=35, threshold=2))
    return im


def crop_frac(im, crop):
    if not crop:
        return im
    l, t, r, b = crop
    return im.crop((round(l * im.width), round(t * im.height), round(r * im.width), round(b * im.height)))


def load(fname, crop=None):
    """Return (image, ai) — the AI upscale scaled to MASTER_W when available, else the original.
    `crop` is applied at full resolution, before any downscaling."""
    orig = crop_frac(Image.open(SRC / fname).convert('RGB'), crop)
    up_file = UP / UPSCALED[fname] if UP else None
    if not up_file or not up_file.exists():
        return orig, False
    ai = crop_frac(Image.open(up_file).convert('RGB'), crop)
    w = min(MASTER_W, ai.width)
    size = (w, round(ai.height * w / ai.width))
    ai = ai.resize(size, Image.LANCZOS)
    if orig.width >= 700:
        # Decent originals: mix back some of the real photo so textures (asphalt, wood,
        # foliage) stay natural instead of the AI's slightly painted look.
        ai = Image.blend(ai, orig.resize(size, Image.LANCZOS), 0.25)
    return ai, True


def enhance(im, shadows, highlights, contrast, color, clarity, warmth, denoise, big=False, ai=False):
    im = im.convert('RGB')
    if not ai:
        # Clean compression artifacts at native size, before they get enlarged.
        im = clean(im, denoise)
        if big and im.width < 1920:
            im = upscale(im, 1920)
        elif im.width < 1000:
            im = upscale(im, im.width * 2)
            im = clean(im, denoise * 0.5)
    im = ImageOps.autocontrast(im, cutoff=0.2, preserve_tone=True)
    im = im.point(tone_lut(shadows, highlights))
    im = ImageEnhance.Contrast(im).enhance(contrast)
    im = ImageEnhance.Color(im).enhance(color)
    im = warm(im, warmth)
    # Clarity: large-radius, low-amount unsharp mask = local contrast ("pop") without halos.
    if clarity:
        im = im.filter(ImageFilter.UnsharpMask(radius=40, percent=clarity, threshold=0))
    # Final output sharpening (fine detail only; threshold avoids sharpening noise).
    # AI upscales are already crisp, so they get a gentler pass.
    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=45 if ai else 80, threshold=3))
    return im


manifest = {}
for name, (fname, cfg) in PHOTOS.items():
    cfg = dict(cfg)
    src, ai = load(fname, cfg.pop('crop', None))
    im = enhance(src, **cfg, ai=ai)
    made = []
    for w in WIDTHS:
        if w > im.width:
            continue
        h = round(im.height * w / im.width)
        im.resize((w, h), Image.LANCZOS).save(OUT / f'{name}-{w}.webp', 'WEBP', **WEBP)
        made.append(w)
    if im.width not in made and im.width < MASTER_W:
        im.save(OUT / f'{name}-{im.width}.webp', 'WEBP', **WEBP)
        made.append(im.width)
    manifest[name] = (made, im.size)
    print(name, im.size, made)

# OG image (1200x630) from the dusk exterior
og_src, og_ai = load('silver-ost-exterior-1.jpg')
og = enhance(og_src, **PHOTOS['exterior-dusk'][1], ai=og_ai)
og = ImageOps.fit(og, (1200, 630), Image.LANCZOS, centering=(0.6, 0.35))
og.save(OUT / 'og-image.jpg', 'JPEG', quality=86, optimize=True, progressive=True)

# Monochrome brushed-silver logo (reversed logo for the dark UI)
logo = Image.open(SRC / 'logo.png').convert('RGBA')
logo = logo.crop(logo.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox())
alpha = logo.getchannel('A').point(lambda a: 0 if a < 48 else min(255, round((a - 48) * 255 / 180)))
w, h = logo.size
stops = [(0, (141, 146, 151)), (0.28, (229, 231, 233)), (0.42, (255, 255, 255)), (0.60, (191, 195, 199)), (1.0, (150, 155, 160))]
def grad(t):
    for (t0, c0), (t1, c1) in zip(stops, stops[1:]):
        if t <= t1:
            k = (t - t0) / (t1 - t0)
            return tuple(round(a + (b - a) * k) for a, b in zip(c0, c1))
    return stops[-1][1]
row = Image.new('RGB', (w, 1))
row.putdata([grad(x / (w - 1)) for x in range(w)])
mono = row.resize((w, h)).convert('RGBA')
mono.putalpha(alpha)
target_h = 160
mono = mono.resize((round(w * target_h / h), target_h), Image.LANCZOS)
mono.save(OUT / 'logo-silver.png', optimize=True)
color = logo.resize((round(w * target_h / h), target_h), Image.LANCZOS)
color.save(OUT / 'logo-color.png', optimize=True)
print('logo', mono.size)
