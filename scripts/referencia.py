#!/usr/bin/env python3
"""
Baixa a ficha DESIGN.md de uma marca da biblioteca awesome-design-md (VoltAgent, MIT)
para ler o DNA visual com precisão. Uso só como referência: no máximo 2 traços por marca.

Uso:
    python3 scripts/referencia.py stripe [pasta]     # salva em <pasta>/stripe.md (padrão: referencias/)
    python3 scripts/referencia.py --listar           # nomes disponíveis
Sem dependências (só a biblioteca padrão do Python).
"""
import json
import sys
import urllib.request
from pathlib import Path

REPO = "VoltAgent/awesome-design-md"
RAW = f"https://raw.githubusercontent.com/{REPO}/main/design-md/{{}}/DESIGN.md"
API = f"https://api.github.com/repos/{REPO}/contents/design-md"


def baixar(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "website-design-premium"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    if sys.argv[1] == "--listar":
        itens = json.loads(baixar(API))
        print(" ".join(sorted(i["name"] for i in itens if i["type"] == "dir")))
        return 0
    nome = sys.argv[1].strip().lower()
    if not nome.replace("-", "").replace(".", "").isalnum():
        print("nome inválido:", nome)
        return 2
    pasta = Path(sys.argv[2] if len(sys.argv) > 2 else "referencias")
    try:
        dados = baixar(RAW.format(nome))
    except Exception as e:  # noqa: BLE001 - mensagem simples para quem usa
        print(f"não encontrei '{nome}' ({e}). Veja os nomes com --listar.")
        return 1
    pasta.mkdir(parents=True, exist_ok=True)
    destino = pasta / f"{nome}.md"
    destino.write_bytes(dados)
    print(f"salvo: {destino}  (fonte: github.com/{REPO}, licença MIT)")
    print("Lembrete: pegue no máximo 2 traços e diga quais; nada de fonte proprietária, logo, texto ou layout inteiro.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
