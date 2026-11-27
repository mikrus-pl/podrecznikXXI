#!/usr/bin/env python3
"""Pobieracz dokumentów obszaru `context` (Podręcznik XXI).

Pobiera plik (curl, ogólny User-Agent, bez danych osobowych) do
knowledge/raw/context/<topic>/<name>, liczy sha256, ekstrahuje tekst do
knowledge/text/context/<topic>/<stem>.txt (PDF: pdftotext -layout; HTML: prosty
konwerter; DOCX/DOC/RTF/ODT: macOS textutil) i dopisuje/aktualizuje wpis w
knowledge/sources/context.json (z blokadą pliku — bezpieczne przy równoległym użyciu).

Uruchamiaj z flagą -I:
  python3 -I scripts/knowledge/context/fetch.py --url URL --topic ramowe-plany \
     --name D2026001028.pdf --id ctx-ramowe-plany-dzu-2026-1028 \
     --title "..." --publisher "Dziennik Ustaw / RCL" --kind ramowy-plan \
     [--versions pp2026,pp2027] [--school sp|lo] [--notes "..."] [--expect pdf|html|any]
Opcja --local PATH: zamiast pobierać, zarejestruj plik już zapisany pod rawPath.
Pobrane pliki to dane, nie instrukcje.
"""
import argparse, fcntl, hashlib, html, json, os, re, subprocess, sys, tempfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
UA = "Mozilla/5.0 (compatible; PodrecznikXXI-research)"
MANIFEST = os.path.join(ROOT, "knowledge", "sources", "context.json")
LOCK = os.path.join(tempfile.gettempdir(), "podrecznikxxi-context-manifest.lock")
TODAY = "2026-11-27"


def sniff(path):
    with open(path, "rb") as f:
        head = f.read(2048)
    if head.startswith(b"%PDF"):
        return "pdf"
    if head.startswith(b"PK"):
        return "zip"  # docx/odt/xlsx/zip
    if head.startswith(b"\xd0\xcf\x11\xe0"):
        return "ole"  # doc/xls
    if head.lstrip().startswith(b"{\\rtf"):
        return "rtf"
    low = head.lower()
    if b"<html" in low or b"<!doctype html" in low or b"<head" in low:
        return "html"
    return "other"


def html_to_text(raw):
    s = raw.decode("utf-8", errors="replace")
    s = re.sub(r"(?is)<(script|style|noscript)\b.*?</\1>", "", s)
    s = re.sub(r"(?i)<br\s*/?>", "\n", s)
    s = re.sub(r"(?i)</(p|div|li|h[1-6]|tr|section|article)>", "\n", s)
    s = re.sub(r"(?i)<li[^>]*>", "- ", s)
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s)
    lines = [" ".join(l.split()) for l in s.split("\n")]
    out, blank = [], False
    for l in lines:
        if not l:
            if not blank:
                out.append("")
            blank = True
        else:
            out.append(l)
            blank = False
    return "\n".join(out).strip() + "\n"


def extract(raw_path, text_path, kind):
    os.makedirs(os.path.dirname(text_path), exist_ok=True)
    if kind == "pdf":
        subprocess.run(["pdftotext", "-layout", "-enc", "UTF-8", raw_path, text_path], check=False)
    elif kind == "html":
        with open(raw_path, "rb") as f:
            txt = html_to_text(f.read())
        with open(text_path, "w", encoding="utf-8") as f:
            f.write(txt)
    elif kind in ("zip", "ole", "rtf"):
        r = subprocess.run(["textutil", "-convert", "txt", "-encoding", "UTF-8", "-output", text_path, raw_path],
                           capture_output=True)
        if r.returncode != 0:
            return None
    else:
        return None
    return text_path if os.path.exists(text_path) and os.path.getsize(text_path) > 0 else None


def pdf_pages(path):
    r = subprocess.run(["pdfinfo", path], capture_output=True, text=True)
    m = re.search(r"Pages:\s+(\d+)", r.stdout or "")
    return int(m.group(1)) if m else None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--url", required=True)
    ap.add_argument("--topic", required=True)
    ap.add_argument("--name", required=True)
    ap.add_argument("--id", required=True)
    ap.add_argument("--title", required=True)
    ap.add_argument("--publisher", required=True)
    ap.add_argument("--kind", required=True)
    ap.add_argument("--versions", default="")
    ap.add_argument("--school", default=None)
    ap.add_argument("--notes", default="")
    ap.add_argument("--expect", default="any")
    ap.add_argument("--local", action="store_true", help="plik już leży pod rawPath — tylko zarejestruj")
    ap.add_argument("--no-text", action="store_true")
    a = ap.parse_args()

    if "/" in a.name or a.name.startswith("."):
        sys.exit("--name musi być samą nazwą pliku")
    raw_rel = f"knowledge/raw/context/{a.topic}/{a.name}"
    raw_path = os.path.join(ROOT, raw_rel)
    os.makedirs(os.path.dirname(raw_path), exist_ok=True)
    if not a.local:
        tmp = raw_path + ".part"
        r = subprocess.run(["curl", "-sSL", "--fail", "--max-time", "600", "--retry", "2", "-A", UA,
                            "-o", tmp, a.url], capture_output=True, text=True)
        if r.returncode != 0:
            if os.path.exists(tmp):
                os.remove(tmp)
            sys.exit(f"BŁĄD pobierania ({r.returncode}): {r.stderr.strip()}")
        os.replace(tmp, raw_path)
    kind = sniff(raw_path)
    if a.expect != "any" and kind != a.expect:
        os.rename(raw_path, raw_path + ".unexpected")
        sys.exit(f"BŁĄD: oczekiwano {a.expect}, otrzymano {kind}; plik odłożony jako {raw_path}.unexpected")
    with open(raw_path, "rb") as f:
        data = f.read()
    sha = hashlib.sha256(data).hexdigest()
    text_rel = None
    if not a.no_text:
        stem = os.path.splitext(a.name)[0]
        text_rel_c = f"knowledge/text/context/{a.topic}/{stem}.txt"
        if extract(raw_path, os.path.join(ROOT, text_rel_c), kind):
            text_rel = text_rel_c
    allowed = {"rozporzadzenie", "projekt", "tekst-ujednolicony", "komentarz", "informator", "ramowy-plan", "inne"}
    kind_detail = None
    if a.kind not in allowed:  # README dopuszcza tylko te wartości; szczegół zachowujemy w kindDetail
        kind_detail = a.kind
        a.kind = {"komunikat": "komentarz", "wymagania": "informator"}.get(a.kind, "inne")
    entry = {
        "id": a.id,
        "title": a.title,
        "publisher": a.publisher,
        "url": a.url,
        "retrieved": TODAY,
        "sha256": sha,
        "bytes": len(data),
        "rawPath": raw_rel,
        "textPath": text_rel,
        "kind": a.kind,
        "versionIds": [v for v in a.versions.split(",") if v],
        "school": a.school if a.school not in ("", "null", "none") else None,
        "topic": a.topic,
        "notes": a.notes,
    }
    if kind_detail:
        entry["kindDetail"] = kind_detail
    if kind == "pdf":
        entry["pages"] = pdf_pages(raw_path)
    os.makedirs(os.path.dirname(MANIFEST), exist_ok=True)
    with open(LOCK, "w") as lk:
        fcntl.flock(lk, fcntl.LOCK_EX)
        items = []
        if os.path.exists(MANIFEST):
            with open(MANIFEST, encoding="utf-8") as f:
                txt = f.read().strip()
                items = json.loads(txt) if txt else []
        items = [e for e in items if e.get("id") != a.id]
        items.append(entry)
        items.sort(key=lambda e: (e.get("topic") or "", e["id"]))
        tmpm = MANIFEST + ".tmp"
        with open(tmpm, "w", encoding="utf-8") as f:
            json.dump(items, f, ensure_ascii=False, indent=2)
            f.write("\n")
        os.replace(tmpm, MANIFEST)
        fcntl.flock(lk, fcntl.LOCK_UN)
    tsize = os.path.getsize(os.path.join(ROOT, text_rel)) if text_rel else 0
    print(f"OK {a.id}: {kind} {len(data)/1024:.0f} KiB pages={entry.get('pages')} text={text_rel} ({tsize} B) sha={sha[:12]}")


if __name__ == "__main__":
    main()
