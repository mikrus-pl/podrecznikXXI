#!/usr/bin/env python3
"""Ekstrakcja tekstu z PDF-ów (knowledge/raw/sp/**) do knowledge/text/sp/** (1:1).

Użycie (z katalogu repo):
    python3 -I scripts/knowledge/sp/extract_text.py knowledge/raw/sp knowledge/text/sp

Dla każdego PDF powstaje <nazwa>.txt wygenerowany przez `pdftotext -layout`
(tryb layout zachowuje wcięcia, co parser wykorzystuje do rozróżniania
kontynuacji wierszy od nowych punktów; strony są rozdzielone znakiem \f).
"""
import os
import subprocess
import sys


def main(raw_root: str, text_root: str) -> None:
    for dirpath, _dirs, files in os.walk(raw_root):
        for name in sorted(files):
            if not name.lower().endswith('.pdf'):
                continue
            src = os.path.join(dirpath, name)
            rel = os.path.relpath(src, raw_root)
            dst = os.path.join(text_root, os.path.splitext(rel)[0] + '.txt')
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            subprocess.run(['pdftotext', '-layout', '-enc', 'UTF-8', src, dst], check=True)
            print(f'{src} -> {dst}')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        print(__doc__)
        sys.exit(2)
    main(sys.argv[1], sys.argv[2])
