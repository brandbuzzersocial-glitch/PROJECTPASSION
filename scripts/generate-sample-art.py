#!/usr/bin/env python3
"""
Generates the original abstract sample artwork used by the demo content.

All images are created from scratch by this script, so they carry no third-party
licence obligations. Replace them with real editorial photography (uploaded to
Supabase Storage) before launch.

Usage:  python3 scripts/generate-sample-art.py
Needs:  pip install pillow numpy
"""
import hashlib
import math
import pathlib
import random
import re

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "images"
MOCK = ROOT / "src" / "lib" / "content" / "mock-data"

W, H = 1600, 1000

PALETTES = {
    # Variation 2 (hospitality) sections
    "hotel-news": ["#e8ecf3", "#0b2a5e", "#c2481a", "#8a97ad", "#d7dde8"],
    "openings-development": ["#efe6da", "#0b2a5e", "#df5f27", "#b9a58c", "#3f4f6b"],
    "design-architecture": ["#f1e9e1", "#8c4a2f", "#2f3d4f", "#d9b48f", "#c7cfd9"],
    "hotel-technology": ["#e4ebf2", "#16325f", "#3aa6a0", "#9fb4cc", "#0d1b2e"],
    "operations-revenue": ["#eceae4", "#0b2a5e", "#c2481a", "#a7a197", "#54606f"],
    "food-beverage": ["#f3e8dc", "#9e3a14", "#2b2b2b", "#e3b070", "#6b4a33"],
    "sustainability": ["#e6eee6", "#2f5d46", "#8fb08c", "#d8c9a8", "#1f3a2c"],
    "leadership": ["#ebe9f1", "#0b2a5e", "#df5f27", "#b8b3c9", "#2a2a3a"],
    "news": ["#ece8e1", "#1c1c1c", "#b3261e", "#9d978c", "#d9d3c7"],
    "features": ["#efe3cf", "#c4622d", "#3b2a20", "#e3b36b", "#8a5a3c"],
    "lifestyle": ["#e9ebe1", "#7d8f69", "#2f3a2a", "#d8c9a8", "#b5c29a"],
    "business": ["#e7e3da", "#1f2f4a", "#c9a96a", "#5c6f8c", "#a5a093"],
    "culture": ["#efe2e4", "#6d2b45", "#d98b8b", "#2a1a22", "#c9a3b5"],
    "technology": ["#e4e9ec", "#26384a", "#6fb3a6", "#a9bccb", "#14202b"],
    "travel": ["#e6ede9", "#1f5c5f", "#e0b27a", "#9cc3bf", "#183a3c"],
    "opinion": ["#ebe7e1", "#2a2a2a", "#b3261e", "#c7c0b4", "#6b6760"],
    "blueprint": ["#ebe5dc", "#2b2d31", "#b08d57", "#8e8a83", "#c9bfae"],
}


def hex_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))


def grain(img, amount, seed):
    rng = np.random.default_rng(seed)
    arr = np.asarray(img).astype(np.int16)
    noise = rng.normal(0, amount, arr.shape[:2])[..., None]
    return Image.fromarray(np.clip(arr + noise, 0, 255).astype(np.uint8))


def compose(seed_text, palette, w=W, h=H):
    seed = int(hashlib.sha256(seed_text.encode()).hexdigest(), 16) % (2**32)
    rnd = random.Random(seed)
    cols = [hex_rgb(c) for c in palette]
    bg, *ink = cols
    img = Image.new("RGB", (w, h), bg)
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    style = rnd.choice(["orbits", "arches", "bands", "horizon"])

    if style == "orbits":
        for _ in range(rnd.randint(2, 4)):
            r = rnd.randint(int(h * 0.25), int(h * 0.7))
            cx, cy = rnd.randint(0, w), rnd.randint(int(h * 0.2), int(h * 0.9))
            d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=rnd.choice(ink) + (rnd.randint(150, 235),))
        for _ in range(3):
            r = rnd.randint(int(h * 0.3), int(h * 0.9))
            cx, cy = rnd.randint(0, w), rnd.randint(0, h)
            d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=ink[0] + (200,), width=3)
    elif style == "arches":
        n = rnd.randint(3, 5)
        bw = w / n
        for i in range(n):
            top = rnd.randint(int(h * 0.15), int(h * 0.55))
            c = rnd.choice(ink) + (rnd.randint(170, 240),)
            x0, x1 = int(i * bw + bw * 0.08), int((i + 1) * bw - bw * 0.08)
            d.rectangle([x0, top + (x1 - x0) // 2, x1, h], fill=c)
            d.pieslice([x0, top, x1, top + (x1 - x0)], 180, 360, fill=c)
        sun_r = rnd.randint(60, 140)
        sx, sy = rnd.randint(sun_r, w - sun_r), rnd.randint(sun_r, int(h * 0.3))
        d.ellipse([sx - sun_r, sy - sun_r, sx + sun_r, sy + sun_r], fill=ink[1] + (230,))
    elif style == "bands":
        angle = rnd.uniform(-0.35, 0.35)
        for i in range(rnd.randint(4, 7)):
            y = rnd.randint(-200, h)
            thick = rnd.randint(40, 220)
            c = rnd.choice(ink) + (rnd.randint(140, 230),)
            dy = math.tan(angle) * w
            d.polygon([(0, y), (w, y + dy), (w, y + dy + thick), (0, y + thick)], fill=c)
        r = rnd.randint(120, 260)
        cx, cy = rnd.randint(r, w - r), rnd.randint(r, h - r)
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=bg + (255,))
        d.ellipse([cx - r + 30, cy - r + 30, cx + r - 30, cy + r - 30], fill=ink[1] + (255,))
    else:  # horizon
        hy = rnd.randint(int(h * 0.5), int(h * 0.7))
        d.rectangle([0, hy, w, h], fill=ink[0] + (235,))
        for i in range(6):
            yy = hy + 30 + i * rnd.randint(28, 46)
            d.line([(rnd.randint(0, w // 3), yy), (rnd.randint(w // 2, w), yy)], fill=ink[2] + (150,), width=3)
        r = rnd.randint(110, 220)
        sx = rnd.randint(r, w - r)
        d.ellipse([sx - r, hy - r * 1.2, sx + r, hy + r * 0.8], fill=ink[1] + (245,))
        for _ in range(rnd.randint(2, 4)):
            px = rnd.randint(0, w)
            ph = rnd.randint(int(h * 0.15), int(h * 0.4))
            pw = rnd.randint(60, 200)
            d.rectangle([px, hy - ph, px + pw, hy], fill=ink[3] + (230,))

    img.paste(layer, (0, 0), layer)
    # soft vignette + grain for a printed feel
    vign = Image.new("L", (w, h), 0)
    ImageDraw.Draw(vign).ellipse([-w * 0.2, -h * 0.2, w * 1.2, h * 1.2], fill=255)
    vign = vign.filter(ImageFilter.GaussianBlur(160))
    dark = Image.new("RGB", (w, h), tuple(int(c * 0.82) for c in bg))
    img = Image.composite(img, dark, vign)
    return grain(img, 4, seed)


def article_index():
    """Read slug + category pairs straight from the mock data files (both variations)."""
    pairs = []
    for f in sorted(MOCK.glob("articles-*.ts")) + sorted((MOCK / "hospitality").glob("articles-*.ts")):
        text = f.read_text()
        for m in re.finditer(r'slug:\s*"([^"]+)".*?category:\s*"([^"]+)"', text, re.S):
            pairs.append((m.group(1), m.group(2)))
    return pairs


def portrait(name, palette, path):
    seed_img = compose(name, palette, 600, 600)
    d = ImageDraw.Draw(seed_img)
    initials = "".join(p[0] for p in name.split()[:2]).upper()
    font = None
    for candidate in ["/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf", "/Library/Fonts/Georgia.ttf"]:
        if pathlib.Path(candidate).exists():
            font = ImageFont.truetype(candidate, 210)
            break
    font = font or ImageFont.load_default()
    d.ellipse([110, 110, 490, 490], fill=hex_rgb(palette[0]))
    d.text((300, 300), initials, fill=hex_rgb(palette[1]), font=font, anchor="mm")
    seed_img.save(path, "WEBP", quality=82)


def display_font(size):
    """Montserrat (bundled, converted from WOFF2) for cover lines; falls back to DejaVu."""
    try:
        from fontTools.ttLib import TTFont as FT
        from fontTools.varLib.instancer import instantiateVariableFont
        import io as _io
        f = FT(ROOT / "src" / "fonts" / "montserrat-latin-wght-normal.woff2")
        inst = instantiateVariableFont(f, {"wght": 800})
        inst.flavor = None
        buf = _io.BytesIO(); inst.save(buf); buf.seek(0)
        return ImageFont.truetype(buf, size)
    except Exception:
        return ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", size)


ISSUES = [
    ("december-2026", "DECEMBER 2026", "The Design Issue", "design-architecture"),
    ("november-2026", "NOVEMBER 2026", "The Operations Issue", "operations-revenue"),
    ("october-2026", "OCTOBER 2026", "The Technology Issue", "hotel-technology"),
    ("september-2026", "SEPTEMBER 2026", "The Sustainability Issue", "sustainability"),
    ("august-2026", "AUGUST 2026", "The Food & Beverage Issue", "food-beverage"),
    ("july-2026", "JULY 2026", "The Resorts Issue", "openings-development"),
]


def magazine_covers():
    """Sample magazine covers: artwork + the official white logo + cover lines."""
    out = OUT / "magazine"
    out.mkdir(parents=True, exist_ok=True)
    logo = Image.open(ROOT / "public" / "brand" / "logo-white.png").convert("RGBA")
    lw = 560
    logo = logo.resize((lw, round(logo.height * lw / logo.width)), Image.LANCZOS)
    for slug, label, theme, cat in ISSUES:
        art = compose("cover-" + slug, PALETTES[cat], 800, 1040).convert("RGBA")
        shade = Image.new("RGBA", art.size, (11, 42, 94, 0))
        d = ImageDraw.Draw(shade)
        d.rectangle([0, 0, 800, 250], fill=(11, 42, 94, 235))
        d.rectangle([0, 820, 800, 1040], fill=(11, 42, 94, 225))
        art.alpha_composite(shade)
        art.alpha_composite(logo, ((800 - lw) // 2, 36))
        d = ImageDraw.Draw(art)
        d.text((400, 214), label + "  ·  HOSPITALITY EDITION", font=display_font(22), fill=(255, 176, 143), anchor="mm")
        d.text((48, 880), theme, font=display_font(52 if len(theme) < 22 else 42), fill=(255, 255, 255))
        d.text((48, 960), "SAMPLE COVER", font=display_font(20), fill=(255, 255, 255, 170))
        art.convert("RGB").save(out / f"{slug}.webp", "WEBP", quality=80)
    return len(ISSUES)


def main():
    (OUT / "articles" / "inline").mkdir(parents=True, exist_ok=True)
    (OUT / "authors").mkdir(parents=True, exist_ok=True)
    pairs = article_index()
    for slug, cat in pairs:
        compose(slug, PALETTES[cat]).save(OUT / "articles" / f"{slug}.webp", "WEBP", quality=76)
    for name, cat in [("repair-bench", "features"), ("ferry-pier", "travel"), ("conversion-site", "openings-development")]:
        compose(name, PALETTES[cat]).save(OUT / "articles" / "inline" / f"{name}.webp", "WEBP", quality=76)
    authors = {
        "amara-okafor": ("Amara Okafor", "news"),
        "daniel-reyes": ("Daniel Reyes", "business"),
        "tomas-lindqvist": ("Tomás Lindqvist", "technology"),
        "lucia-ferrante": ("Lucía Ferrante", "design-architecture"),
        "grace-adeyemi": ("Grace Adeyemi", "operations-revenue"),
        "kenji-arata": ("Kenji Arata", "food-beverage"),
    }
    for slug, (name, cat) in authors.items():
        portrait(name, PALETTES[cat], OUT / "authors" / f"{slug}.webp")
    covers = magazine_covers()
    print(f"Generated {len(pairs)} article images, 3 inline images, {len(authors)} portraits, {covers} magazine covers.")


if __name__ == "__main__":
    main()
