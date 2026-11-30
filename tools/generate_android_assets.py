#!/usr/bin/env python3
"""Generate Android adaptive launcher icons, splash screen, and Google Play graphics
from the approved Samacheer Maths icons in site/icons/."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

REPO = Path(__file__).resolve().parent.parent
ICON_SRC = REPO / "site" / "icons" / "icon-512-v2.png"
MASKABLE_SRC = REPO / "site" / "icons" / "icon-512-maskable.png"
RES_DIR = REPO / "android" / "app" / "src" / "main" / "res"
PLAY_DIR = REPO / "docs" / "google-play" / "assets"

BG_COLOR = (247, 246, 242, 255)  # #F7F6F2 (Samacheer Maths Bond-light paper)
ACCENT_INDIGO = (47, 73, 209, 255)
INK_DARK = (23, 32, 51, 255)
MUTED_INK = (75, 85, 99, 255)

MIPMAP_SIZES = {
    "mdpi": (48, 108),
    "hdpi": (72, 162),
    "xhdpi": (96, 216),
    "xxhdpi": (144, 324),
    "xxxhdpi": (192, 432),
}


def make_round(img: Image.Image) -> Image.Image:
    size = img.size[0]
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((0, 0, size - 1, size - 1), fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    return out


def generate_android_icons():
    icon_base = Image.open(ICON_SRC).convert("RGBA")
    maskable_base = Image.open(MASKABLE_SRC).convert("RGBA")

    for density, (legacy_px, fg_px) in MIPMAP_SIZES.items():
        d = RES_DIR / f"mipmap-{density}"
        d.mkdir(parents=True, exist_ok=True)
        # Legacy square launcher icon
        legacy = icon_base.resize((legacy_px, legacy_px), Image.Resampling.LANCZOS)
        legacy.save(d / "ic_launcher.png")
        # Round launcher icon
        make_round(legacy).save(d / "ic_launcher_round.png")
        # Adaptive foreground (with safe-zone padding)
        fg = Image.new("RGBA", (fg_px, fg_px), (0, 0, 0, 0))
        inner = int(fg_px * 0.66)
        resized = icon_base.resize((inner, inner), Image.Resampling.LANCZOS)
        offset = (fg_px - inner) // 2
        fg.paste(resized, (offset, offset), resized)
        fg.save(d / "ic_launcher_foreground.png")

    # Adaptive background color resource
    values_dir = RES_DIR / "values"
    values_dir.mkdir(parents=True, exist_ok=True)
    bg_xml = values_dir / "ic_launcher_background.xml"
    bg_xml.write_text(
        '<?xml version="1.0" encoding="utf-8"?>\n'
        '<resources>\n'
        '    <color name="ic_launcher_background">#F7F6F2</color>\n'
        '</resources>\n',
        encoding="utf-8",
    )

    # Splash screen PNGs across portrait/landscape/default drawable folders
    splash_canvas = Image.new("RGBA", (1080, 1920), BG_COLOR)
    logo = icon_base.resize((360, 360), Image.Resampling.LANCZOS)
    splash_canvas.paste(logo, ((1080 - 360) // 2, (1920 - 360) // 2 - 60), logo)

    splash_land = Image.new("RGBA", (1920, 1080), BG_COLOR)
    logo_land = icon_base.resize((320, 320), Image.Resampling.LANCZOS)
    splash_land.paste(logo_land, ((1920 - 320) // 2, (1080 - 320) // 2), logo_land)

    for sub in ["drawable", "drawable-port-hdpi", "drawable-port-mdpi", "drawable-port-xhdpi", "drawable-port-xxhdpi", "drawable-port-xxxhdpi"]:
        target = RES_DIR / sub
        if target.exists() or sub == "drawable":
            target.mkdir(parents=True, exist_ok=True)
            splash_canvas.convert("RGB").save(target / "splash.png", optimize=True)
    for sub in ["drawable-land-hdpi", "drawable-land-mdpi", "drawable-land-xhdpi", "drawable-land-xxhdpi", "drawable-land-xxxhdpi"]:
        target = RES_DIR / sub
        if target.exists():
            splash_land.convert("RGB").save(target / "splash.png", optimize=True)

    # Google Play Store assets (Section 21)
    PLAY_DIR.mkdir(parents=True, exist_ok=True)
    # 512x512 Play Store high-res icon (32-bit PNG, no alpha corners required, clean square)
    play_icon = Image.new("RGBA", (512, 512), BG_COLOR)
    play_icon.paste(maskable_base.resize((512, 512), Image.Resampling.LANCZOS), (0, 0), maskable_base.resize((512, 512), Image.Resampling.LANCZOS))
    play_icon.save(PLAY_DIR / "play-store-icon-512x512.png")

    # 1024x500 Feature Graphic
    fg_img = Image.new("RGB", (1024, 500), (247, 246, 242))
    draw = ImageDraw.Draw(fg_img)
    # Subtle mathematical coordinate grid lines
    for x in range(0, 1024, 48):
        draw.line([(x, 0), (x, 500)], fill=(235, 234, 228), width=1)
    for y in range(0, 500, 48):
        draw.line([(0, y), (1024, y)], fill=(235, 234, 228), width=1)
    # Left accent bar
    draw.rectangle([(0, 0), (14, 500)], fill=(47, 73, 209))
    # App icon on left
    fg_logo = icon_base.resize((220, 220), Image.Resampling.LANCZOS)
    fg_img.paste(fg_logo, (76, 140), fg_logo)

    # Load clean system font
    font_bold = None
    font_reg = None
    for candidate in [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ]:
        if Path(candidate).exists():
            font_bold = candidate
            break
    for candidate in [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]:
        if Path(candidate).exists():
            font_reg = candidate
            break

    f_title = ImageFont.truetype(font_bold, 56) if font_bold else ImageFont.load_default()
    f_sub = ImageFont.truetype(font_reg, 28) if font_reg else ImageFont.load_default()
    f_pill = ImageFont.truetype(font_bold, 22) if font_bold else ImageFont.load_default()
    f_brand = ImageFont.truetype(font_reg, 22) if font_reg else ImageFont.load_default()

    draw.text((344, 130), "Samacheer Maths", fill=(23, 32, 51), font=f_title)
    draw.text((344, 206), "Classes 9 & 10  |  English & Tamil", fill=(75, 85, 99), font=f_sub)
    draw.text((344, 250), "Step-by-step solutions, concepts & offline study", fill=(75, 85, 99), font=f_sub)

    # Badges
    pills = [("100% Free", 344), ("Offline Ready", 514), ("No Ads", 714)]
    for label, px in pills:
        draw.rounded_rectangle([(px, 314), (px + 156, 360)], radius=22, fill=(47, 73, 209))
        draw.text((px + 22, 324), label, fill=(255, 255, 255), font=f_pill)

    draw.text((344, 412), "VER labs  •  samacheermaths.in", fill=(100, 116, 139), font=f_brand)
    fg_img.save(PLAY_DIR / "play-store-feature-graphic-1024x500.png", optimize=True)
    print("Generated Android adaptive icons, splash screens, and Google Play graphics.")


if __name__ == "__main__":
    generate_android_icons()
