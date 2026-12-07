#!/usr/bin/env python3
"""
Verificação automática de um site em 6 tamanhos de tela.

Uso:
    uv run --with playwright python scripts/checar.py http://127.0.0.1:8080/ [--prints pasta]
    (ou: pip install playwright && playwright install chromium)

Verifica em 360x740, 375x667, 390x844, 820x1180, 1366x768 e 1440x900:
  - rolagem horizontal;
  - botão principal ([data-cta="principal"], senão o primeiro .btn) visível sem rolar
    e sem nada por cima (ex.: aviso de cookies);
  - seções (<section>) mais altas que a tela (aviso);
  - erros no console, arquivos que falharam (404/500) e imagens quebradas;
  - links que apontam para "#" ou estão vazios.
Sai com código 1 se houver FALHA; avisos não reprovam.
"""
import asyncio
import sys
from pathlib import Path

from playwright.async_api import async_playwright

TAMANHOS = {
    "celular-pequeno": (360, 740, True),
    "celular-antigo": (375, 667, True),
    "celular": (390, 844, True),
    "tablet": (820, 1180, True),
    "notebook": (1366, 768, False),
    "computador": (1440, 900, False),
}

MEDIR = """() => {
  const vw = innerWidth, vh = innerHeight;
  const cta = document.querySelector('[data-cta="principal"]') || document.querySelector('.btn');
  const r = cta ? cta.getBoundingClientRect() : null;
  let coberto = null;
  if (r) {
    const el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (el && !cta.contains(el)) coberto = (el.className && el.className.toString().split(' ')[0]) || el.tagName.toLowerCase();
  }
  const secoes = [...document.querySelectorAll('main section')].map(s => ({
    id: s.id || s.className.split(' ')[0], h: Math.round(s.getBoundingClientRect().height)
  })).filter(s => s.h > vh * 1.05);
  const quebradas = [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.currentSrc).map(i => i.currentSrc);
  const vazios = [...document.querySelectorAll('a[href="#"], a:not([href])')].filter(a => !a.closest('[aria-hidden="true"]')).map(a => a.innerText.trim().slice(0, 40));
  return {
    largura: document.documentElement.scrollWidth, vw, vh,
    cta: r ? { texto: cta.innerText.trim().slice(0, 40), topo: Math.round(r.top), base: Math.round(r.bottom), coberto } : null,
    secoes, quebradas, vazios,
  };
}"""


async def checar(url: str, prints: Path | None) -> int:
    falhas = 0
    async with async_playwright() as p:
        nav = await p.chromium.launch()
        for nome, (w, h, toque) in TAMANHOS.items():
            pagina = await nav.new_page(viewport={"width": w, "height": h}, is_mobile=toque, has_touch=toque)
            erros, falhou = [], []
            pagina.on("console", lambda m: erros.append(m.text) if m.type == "error" else None)
            pagina.on("pageerror", lambda e: erros.append(str(e)))
            pagina.on("response", lambda r: falhou.append(f"{r.status} {r.url}") if r.status >= 400 else None)
            await pagina.goto(url, wait_until="networkidle", timeout=60000)
            await pagina.wait_for_timeout(2500)
            m = await pagina.evaluate(MEDIR)
            linha = [f"{nome:16} {w}x{h}"]
            # No celular, conteúdo largo demais faz o navegador reduzir o zoom (innerWidth cresce)
            if m["largura"] > w + 1 or m["vw"] > w + 1:
                linha.append(f"FALHA conteúdo mais largo que a tela ({max(m['largura'], m['vw'])}px > {w}px)"); falhas += 1
            if not m["cta"]:
                linha.append("FALHA sem botão principal"); falhas += 1
            elif m["cta"]["base"] > m["vh"] or m["cta"]["topo"] < 0:
                linha.append(f"FALHA botão principal fora da 1ª tela (base {m['cta']['base']}/{m['vh']})"); falhas += 1
            elif m["cta"]["coberto"]:
                linha.append(f"FALHA botão principal coberto por '{m['cta']['coberto']}'"); falhas += 1
            else:
                linha.append(f"ok botão '{m['cta']['texto']}' em {m['cta']['base']}/{m['vh']}")
            if erros:
                linha.append(f"FALHA {len(erros)} erro(s) no console: {erros[0][:90]}"); falhas += 1
            if falhou:
                linha.append(f"FALHA {len(falhou)} arquivo(s) com erro: {falhou[0][:90]}"); falhas += 1
            if m["quebradas"]:
                linha.append(f"FALHA {len(m['quebradas'])} imagem(ns) quebrada(s)"); falhas += 1
            if m["secoes"]:
                linha.append("aviso seções maiores que a tela: " + ", ".join(f"{s['id']}({s['h']})" for s in m["secoes"]))
            if m["vazios"]:
                linha.append(f"aviso {len(m['vazios'])} link(s) para '#': {m['vazios'][:3]}")
            print(" | ".join(linha))
            if prints:
                prints.mkdir(parents=True, exist_ok=True)
                await pagina.screenshot(path=str(prints / f"{nome}.png"))
            await pagina.close()
        await nav.close()
    print("RESULTADO:", "PASSOU" if falhas == 0 else f"{falhas} FALHA(S)")
    return 1 if falhas else 0


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__); sys.exit(2)
    pasta = Path(sys.argv[sys.argv.index("--prints") + 1]) if "--prints" in sys.argv else None
    sys.exit(asyncio.run(checar(sys.argv[1], pasta)))
