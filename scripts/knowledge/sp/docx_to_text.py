#!/usr/bin/env python3
"""DOCX → tekst (akapity), bez zewnętrznych zależności.

Użycie: python3 -I scripts/knowledge/sp/docx_to_text.py <wejście.docx> <wyjście.txt>
"""
import re
import sys
import zipfile
from xml.etree import ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'


def main(src, dst):
    with zipfile.ZipFile(src) as z:
        xml = z.read('word/document.xml')
    root = ET.fromstring(xml)
    out = []
    for p in root.iter(W + 'p'):
        parts = []
        for node in p.iter():
            if node.tag == W + 't' and node.text:
                parts.append(node.text)
            elif node.tag == W + 'tab':
                parts.append('\t')
            elif node.tag == W + 'br':
                parts.append('\n')
        line = ''.join(parts).strip()
        if line:
            out.append(re.sub(r'[  ]+', ' ', line))
    with open(dst, 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(out) + '\n')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
