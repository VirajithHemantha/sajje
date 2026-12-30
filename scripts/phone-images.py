"""Makes the small copies (name-m.webp) that phones load. Run after replacing any picture listed here:

    python scripts/phone-images.py      (needs: pip install pillow)
"""
from pathlib import Path
from PIL import Image

PUBLIC = Path(__file__).resolve().parent.parent / "public"
LIGHTS = ["amb", "l0", "l1", "l2", "l3", "mic", "inst"]
WIDTHS = {
    **{f"stage/stage-p-{n}": 720 for n in LIGHTS},
    "stage/set-p": 810,
    "stage/gramophone": 1300,
    "stage/mic": 560,
    "stage/guitar": 480,
    "stage/violin": 660,
    "stage/tabla": 760,
    "stage/congas": 760,
    "assets/cast/lead": 820,
    "assets/cast/band": 1160,
    "assets/cast/seniors": 1060,
}

for name, width in WIDTHS.items():
    src = PUBLIC / f"{name}.webp"
    im = Image.open(src)
    im = im.convert("RGBA" if "A" in im.getbands() else "RGB")
    out = PUBLIC / f"{name}-m.webp"
    im.resize((width, round(im.height * width / im.width)), Image.LANCZOS).save(out, quality=78, alpha_quality=85, method=6)
    print(f"{name}: {src.stat().st_size // 1024} KB -> {out.stat().st_size // 1024} KB")
