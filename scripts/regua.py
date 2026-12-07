#!/usr/bin/env python3
"""
A régua: põe o site novo lado a lado com os sites de comparação (references/regua.md).

Uso:
    uv run --with playwright --with pillow python scripts/regua.py <url-novo> <url1> [<url2> ...] [--saida regua/] [--rolar 0.25,0.5]

Gera, na pasta de saída:
  computador.jpg  primeira tela (1440x900) de todos, lado a lado, com o novo primeiro
  celular.jpg     primeira tela (390x844) de todos
  e, com --rolar, uma linha extra por fração da página (ex.: 0.25 = um quarto da rolagem).
Avisos de cookies são fechados quando possível (botão com o texto exato "Recusar", "Deny", "Accept"...).
Sites que bloqueiam robôs (ex.: nike.com) aparecem como "Access Denied": troque por outra referência.
"""
import asyncio
import sys
from pathlib import Path

from PIL import Image, ImageDraw
from playwright.async_api import async_playwright

TAMANHOS = {"computador": (1440, 900, False), "celular": (390, 844, True)}
FECHAR = ["Recusar", "Rejeitar", "Reject", "Reject all", "Decline", "Deny", "Aceitar", "Accept", "Accept all", "Allow all", "Aceptar", "Rechazar", "OK", "Entendi"]


async def capturar(nav, url, w, h, toque, fracoes):
    pg = await nav.new_page(viewport={"width": w, "height": h}, is_mobile=toque, has_touch=toque)
    imgs = []
    try:
        await pg.goto(url, wait_until="networkidle", timeout=60000)
    except Exception:
        pass  # alguns sites nunca ficam "ociosos"; seguimos com o que carregou
    await pg.wait_for_timeout(3000)
    for txt in FECHAR:  # fecha aviso de cookies para não esconder a primeira tela
        try:
            b = pg.get_by_role("button", name=txt, exact=True).first
            if await b.is_visible(timeout=300):
                await b.click(timeout=800); await pg.wait_for_timeout(500); break
        except Exception:
            continue
    await pg.evaluate("scrollTo(0, 0)"); await pg.wait_for_timeout(800)  # clicar pode ter rolado a página
    for f in [0.0] + fracoes:
        if f:
            alvo = await pg.evaluate(f"Math.round((document.documentElement.scrollHeight - innerHeight) * {f})")
            for k in range(1, 11):  # rolagem gradual: efeitos ligados à rolagem precisam do caminho
                await pg.evaluate(f"scrollTo(0, {int(alvo * k / 10)})"); await pg.wait_for_timeout(60)
            await pg.wait_for_timeout(1200)
        caminho = f"/tmp/regua-{abs(hash((url, w, f)))}.png"
        await pg.screenshot(path=caminho)
        imgs.append(caminho)
    await pg.close()
    return imgs


def folha(colunas, rotulos, saida, escala):
    abertas = [[Image.open(p) for p in c] for c in colunas]
    w, h = abertas[0][0].size
    W, H = int(w * escala), int(h * escala)
    linhas = len(abertas[0])
    out = Image.new("RGB", (len(abertas) * (W + 16) + 16, linhas * (H + 16) + 56), "white")
    d = ImageDraw.Draw(out)
    for i, (col, rot) in enumerate(zip(abertas, rotulos)):
        x = 16 + i * (W + 16)
        d.text((x, 18), rot[:60], fill="#C8181F" if i == 0 else "#111111")
        for j, im in enumerate(col):
            out.paste(im.resize((W, H)), (x, 56 + j * (H + 16)))
    out.save(saida, quality=85)
    print("salvo:", saida)


async def main():
    args = sys.argv[1:]
    if len(args) < 2:
        print(__doc__); return 2
    saida = Path(args[args.index("--saida") + 1]) if "--saida" in args else Path("regua")
    fracoes = [float(x) for x in args[args.index("--rolar") + 1].split(",")] if "--rolar" in args else []
    urls = [a for i, a in enumerate(args) if not a.startswith("--") and (i == 0 or args[i - 1] not in ("--saida", "--rolar"))]
    saida.mkdir(parents=True, exist_ok=True)
    rotulos = ["NOVO · " + urls[0]] + urls[1:]
    async with async_playwright() as p:
        nav = await p.chromium.launch()
        for nome, (w, h, toque) in TAMANHOS.items():
            colunas = [await capturar(nav, u, w, h, toque, fracoes) for u in urls]
            folha(colunas, rotulos, saida / f"{nome}.jpg", 0.4 if nome == "computador" else 0.6)
        await nav.close()
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
