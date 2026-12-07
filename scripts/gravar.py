#!/usr/bin/env python3
"""
Grava a página (entrada do topo + rolagem lenta até o fim) para rever as animações.

Uso:
    uv run --with playwright python scripts/gravar.py http://127.0.0.1:8080/ saida.mp4 [--celular] [--lento 2]

- --celular   grava em 390x844 com toque (senão 1440x900 com mouse)
- --lento N   rola N vezes mais devagar (para ver em câmera lenta)
Gera .webm do Playwright e, se houver ffmpeg, converte para .mp4.
"""
import asyncio
import time
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from playwright.async_api import async_playwright


async def gravar(url: str, saida: Path, celular: bool, lento: float) -> None:
    w, h = (390, 844) if celular else (1440, 900)
    tmp = Path(tempfile.mkdtemp())
    async with async_playwright() as p:
        nav = await p.chromium.launch()
        ctx = await nav.new_context(viewport={"width": w, "height": h}, is_mobile=celular, has_touch=celular,
                                    record_video_dir=str(tmp), record_video_size={"width": w, "height": h})
        pg = await ctx.new_page()
        t0 = time.monotonic()
        await pg.goto(url, wait_until="commit", timeout=60000)
        corte = max(0.0, time.monotonic() - t0 - 0.1)          # tira a tela em branco do início
        await pg.wait_for_load_state("networkidle")
        await pg.wait_for_timeout(int(2600 * lento))                 # entrada do topo
        if not celular:                                                # passa o mouse no botão principal
            cta = pg.locator('[data-cta="principal"]').first
            if await cta.count():
                box = await cta.bounding_box()
                if box:
                    await pg.mouse.move(box["x"] + box["width"] * .8, box["y"] + box["height"] * .3, steps=12)
                    await pg.wait_for_timeout(700)
        total = await pg.evaluate("document.documentElement.scrollHeight - innerHeight")
        y = 0
        while y < total:                                               # rolagem lenta e contínua
            y = min(total, y + 14)
            await pg.evaluate(f"scrollTo(0, {y})")
            await pg.wait_for_timeout(int(16 * lento))
        await pg.wait_for_timeout(1200)
        video = pg.video
        await ctx.close(); await nav.close()
        webm = Path(await video.path())
    if saida.suffix == ".mp4" and shutil.which("ffmpeg"):
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{corte:.2f}", "-i", str(webm), "-c:v", "libx264", "-pix_fmt", "yuv420p",
                        "-crf", "23", "-movflags", "+faststart", str(saida)], check=True)
    else:
        shutil.copy(webm, saida.with_suffix(".webm"))
    print("gravado:", saida)


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(__doc__); sys.exit(2)
    lento = float(sys.argv[sys.argv.index("--lento") + 1]) if "--lento" in sys.argv else 1.0
    asyncio.run(gravar(sys.argv[1], Path(sys.argv[2]), "--celular" in sys.argv, lento))
