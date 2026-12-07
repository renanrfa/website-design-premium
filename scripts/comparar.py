#!/usr/bin/env python3
"""
Teste de semelhança objetivo: compara as direções (um DESIGN.md por direção) nos 6 eixos
da direção criativa e reprova o par que diferir em menos de 4.

Uso:
    python3 scripts/comparar.py direcoes/a/DESIGN.md direcoes/b/DESIGN.md direcoes/c/DESIGN.md [projeto-anterior/DESIGN.md]

Eixos:
  Luz, Tipo do título (família + faixa de peso), Composição do topo, Elemento assinatura,
  Imagem e Movimento. Luz e tipo vêm dos tokens; os outros 4 vêm da "Ficha da direção"
  no Overview (linhas "- **Eixo:** valor", como em assets/DESIGN.template.md).
Também mostra, só como informação, a distância de cor da ação e o raio do botão.
Sem dependências.
"""
import itertools
import re
import sys
from pathlib import Path

EIXOS = ["Luz", "Composição do topo", "Elemento assinatura", "Imagem", "Movimento"]


def frontmatter(texto: str) -> str:
    m = re.match(r"---\n(.*?)\n---", texto, re.S)
    return m.group(1) if m else ""


def bloco(yaml: str, nome: str) -> str:
    m = re.search(rf"^{nome}:\n((?:[ \t]+.*\n?)*)", yaml, re.M)
    return m.group(1) if m else ""


def cor(yaml: str, chaves) -> str | None:
    cores = bloco(yaml, "colors")
    for k in chaves:
        m = re.search(rf"^\s+{re.escape(k)}:\s*['\"]?(#[0-9a-fA-F]{{6}})", cores, re.M)
        if m:
            return m.group(1)
    return None


def luminancia(h: str | None) -> float | None:
    if not h:
        return None
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))
    f = lambda c: c / 12.92 if c <= .03928 else ((c + .055) / 1.055) ** 2.4  # noqa: E731
    return .2126 * f(r) + .7152 * f(g) + .0722 * f(b)


def tipo_titulo(yaml: str) -> str:
    tipo = bloco(yaml, "typography")
    m = re.search(r"^  ([\w-]+):\n((?:    .*\n?)*)", tipo, re.M)  # primeiro papel = maior título
    if not m:
        return "?"
    corpo = m.group(2)
    fam = re.search(r"fontFamily:\s*['\"]?([^,'\"\n]+)", corpo)
    peso = re.search(r"fontWeight:\s*['\"]?(\d+)", corpo)
    p = int(peso.group(1)) if peso else 400
    faixa = "fino" if p < 400 else "regular" if p < 600 else "forte" if p < 800 else "pesado"
    return f"{fam.group(1).strip() if fam else '?'} {faixa}"


def ficha(texto: str) -> dict:
    d = {}
    for eixo in EIXOS:
        m = re.search(rf"\*\*{re.escape(eixo)}:\*\*\s*(.+)", texto)
        d[eixo] = m.group(1).strip() if m else ""
    return d


def norm(v: str) -> str:
    v = re.sub(r"\(.*?\)", "", v.lower())
    palavras = re.findall(r"[a-zà-ú0-9]+", v)
    return " ".join(palavras[:3])


def ler(caminho: Path) -> dict:
    t = caminho.read_text(encoding="utf-8")
    y = frontmatter(t)
    f = ficha(t)
    fundo = cor(y, ["canvas", "background", "surface", "neutral"])
    lum = luminancia(fundo)
    luz = norm(f["Luz"]) or ("escuro" if lum is not None and lum < .2 else "claro")
    return {
        "nome": caminho.parent.name if caminho.name.lower() == "design.md" else caminho.stem,
        "Luz": luz,
        "Tipo do título": tipo_titulo(y).lower(),
        **{e: norm(f[e]) for e in EIXOS[1:]},
        "_acao": cor(y, ["primary", "action", "accent"]),
        "_raio": (re.search(r"^\s+(?:full|pill|button|md):\s*(\S+)", bloco(y, "rounded"), re.M) or [None, "?"])[1],
        "_faltam": [e for e in EIXOS[1:] if not f[e]],
    }


def dist_cor(a: str | None, b: str | None) -> str:
    if not a or not b:
        return "?"
    va = [int(a[i:i + 2], 16) for i in (1, 3, 5)]
    vb = [int(b[i:i + 2], 16) for i in (1, 3, 5)]
    return str(round(sum((x - y) ** 2 for x, y in zip(va, vb)) ** .5))


def main() -> int:
    arqs = [Path(a) for a in sys.argv[1:]]
    if len(arqs) < 2:
        print(__doc__)
        return 2
    dirs = [ler(a) for a in arqs]
    ok = True
    for d in dirs:
        if d["_faltam"]:
            print(f"aviso {d['nome']}: faltam na ficha da direção: {', '.join(d['_faltam'])}")
    eixos = ["Luz", "Tipo do título"] + EIXOS[1:]
    for a, b in itertools.combinations(dirs, 2):
        dif = [e for e in eixos if a[e] and b[e] and a[e] != b[e]]
        iguais = [e for e in eixos if e not in dif]
        res = "PASSA" if len(dif) >= 4 else "REPROVA"
        ok &= res == "PASSA"
        print(f"{a['nome']} × {b['nome']}: {len(dif)}/6 eixos diferentes → {res}"
              f" | iguais: {', '.join(iguais) or '—'} | distância da cor de ação: {dist_cor(a['_acao'], b['_acao'])} | raio: {a['_raio']} × {b['_raio']}")
    print("RESULTADO:", "PASSOU" if ok else "REPROVOU (mude luz, tipo e composição de uma das direções)")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
