#!/usr/bin/env python3
"""Walidacja plików knowledge/structured/<wersja>/lo/*.json – schemat README + heurystyki jakości tekstu.

Użycie: python3 -I scripts/knowledge/lo/validate_lo.py <repo_root> [wersja …]
"""
import json
import os
import re
import sys

REQ_TOP = ["versionId", "school", "stage", "subjectId", "subjectName", "level", "variant", "grades", "source",
           "generalGoals", "sections", "conditions", "extraction"]
SUSPICIOUS = [
    (re.compile(r"Dziennik Ustaw|Poz\. \d{3,4}\b"), "nagłówek strony"),
    (re.compile(r"[a-ząćęłńóśźż]- [a-ząćęłńóśźż]"), "rozdzielony łącznik"),
    (re.compile(r"\s{2,}"), "podwójna spacja"),
    (re.compile(r"\s[,;:.](?:\s|$)"), "spacja przed interpunkcją"),
    (re.compile(r"(?<![\w(])\d{1,2}\)\s+[a-ząćęłńóśźż]{3,}.*\s\d{1,2}\)\s+[a-ząćęłńóśźż]{3,}"), "dwa punkty w jednym tekście?"),
    (re.compile(r"[\U0001D400-\U0001D7FF]"), "znak matematyczny Unicode"),
    (re.compile(r"\^\{|_\{"), "notacja ^{}/_{}"),
    (re.compile(r"�"), "znak zastępczy"),
]


def walk(items, path, out):
    prev = None
    for it in items:
        for k in ("code", "label", "text", "items"):
            if k not in it:
                out.append((path, "brak pola %s" % k))
        t = it.get("text") or ""
        if not t.strip():
            out.append((it.get("code"), "pusty tekst"))
        for rx, msg in SUSPICIOUS:
            if rx.search(t):
                out.append((it.get("code"), msg + ": " + t[:120]))
        lab = it.get("label") or ""
        m = re.match(r"^(\d+)\)$", lab)
        if m and prev is not None and prev.isdigit() and int(m.group(1)) != int(prev) + 1:
            out.append((it.get("code"), "luka w numeracji po %s" % prev))
        prev = m.group(1) if m else (re.match(r"^(\d+)", lab).group(1) if re.match(r"^\d+\.$", lab) else None)
        if it.get("items") is not None:
            walk(it["items"], it.get("code"), out)


def check_file(path):
    j = json.load(open(path, encoding="utf-8"))
    out = []
    for k in REQ_TOP:
        if k not in j:
            out.append(("", "brak pola %s" % k))
    for g in j.get("generalGoals", []):
        for k in ("code", "title", "text"):
            if k not in g:
                out.append(("goal", "brak %s" % k))
        for rx, msg in SUSPICIOUS[:4]:
            if rx.search(g.get("text") or "") or rx.search(g.get("title") or ""):
                out.append(("goal " + str(g.get("code")), msg))
    for s in j.get("sections", []):
        for k in ("code", "title", "intro", "items"):
            if k not in s:
                out.append(("sec", "brak %s" % k))
        for rx, msg in SUSPICIOUS[:4]:
            if rx.search(s.get("title") or "") or rx.search(s.get("intro") or ""):
                out.append(("sec " + str(s.get("code")), msg + ": " + ((s.get("title") or "") + " | " + (s.get("intro") or ""))[:120]))
        walk(s.get("items", []), s.get("code"), out)
    return j, out


def main():
    root = sys.argv[1]
    versions = sys.argv[2:] or ["pp2024", "pp2025", "pp2026", "pp2027"]
    total = 0
    for v in versions:
        d = os.path.join(root, "knowledge/structured", v, "lo")
        if not os.path.isdir(d):
            continue
        for fn in sorted(os.listdir(d)):
            if not fn.endswith(".json") or fn.startswith("_"):
                continue
            j, out = check_file(os.path.join(d, fn))
            if out:
                print("== %s/%s (%d)" % (v, fn, len(out)))
                for code, msg in out[:40]:
                    print("   ", code, "|", msg)
                total += len(out)
    print("RAZEM uwag:", total)


if __name__ == "__main__":
    main()
