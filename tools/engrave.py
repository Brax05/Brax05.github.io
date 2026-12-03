"""Convierte una foto (fondo claro) en un grabado de líneas verticales con fondo transparente.

Las zonas oscuras se vuelven líneas gruesas, las claras desaparecen: sobre el rojo del
portal queda la estética de plumilla/manga del sitio.

Uso:
    python tools/engrave.py FOTO.jpg frontend/src/assets/brax-engraved.webp \
        --crop 0,200,1792,2400 --height 1100 --period 6

Requiere: pip install pillow numpy
"""

import argparse

import numpy as np
from PIL import Image, ImageFilter, ImageOps


def engrave(src: str, dst: str, crop: tuple[int, int, int, int] | None, height: int, period: float,
            lo: float, hi: float, gamma: float, preview: str | None) -> None:
    im = Image.open(src).convert("RGB")
    if crop:
        im = im.crop(crop)
    w = round(im.width * height / im.height)
    im = im.resize((w, height), Image.LANCZOS)

    g = ImageOps.grayscale(im)
    g = g.filter(ImageFilter.GaussianBlur(1.1))
    g = g.filter(ImageFilter.UnsharpMask(radius=6, percent=140, threshold=2))  # realza rasgos
    lum = np.asarray(g, dtype=np.float32) / 255.0

    # curva de tono: fondo blanco → 0 tinta; sombras → tinta plena
    t = np.clip((lum - lo) / (hi - lo), 0, 1)
    dark = (1.0 - t) ** gamma

    # trama de líneas verticales con una ondulación leve (trazo a mano)
    yy, xx = np.mgrid[0:height, 0:w].astype(np.float32)
    xs = xx + 1.3 * np.sin(yy / 23.0 + xx / 97.0) + 0.8 * np.sin(yy / 7.3)
    phase = (xs % period) / period
    dist = np.abs(phase - 0.5)  # 0 en el centro de la línea, 0.5 entre líneas
    half = dark * 0.5
    cover = np.clip((half - dist) * period + 0.5, 0, 1)  # antialias en píxeles
    cover[dark > 0.9] = 1.0
    cover[dark < 0.04] = 0.0

    rgba = np.zeros((height, w, 4), dtype=np.uint8)
    rgba[..., :3] = (10, 10, 10)
    rgba[..., 3] = (cover * 255).astype(np.uint8)
    out = Image.fromarray(rgba, "RGBA")
    out.save(dst, "WEBP", quality=82, method=6)
    print(f"{dst}: {w}x{height}")

    if preview:
        bg = Image.new("RGBA", out.size, (225, 6, 0, 255))
        Image.alpha_composite(bg, out).convert("RGB").save(preview, quality=85)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("dst")
    ap.add_argument("--crop", type=lambda s: tuple(int(v) for v in s.split(",")), default=None)
    ap.add_argument("--height", type=int, default=1100)
    ap.add_argument("--period", type=float, default=6.0, help="separación de líneas en px")
    ap.add_argument("--lo", type=float, default=0.08)
    ap.add_argument("--hi", type=float, default=0.86)
    ap.add_argument("--gamma", type=float, default=1.15)
    ap.add_argument("--preview", default=None, help="JPG de prueba sobre rojo")
    a = ap.parse_args()
    engrave(a.src, a.dst, a.crop, a.height, a.period, a.lo, a.hi, a.gamma, a.preview)


if __name__ == "__main__":
    main()
