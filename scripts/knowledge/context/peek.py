#!/usr/bin/env python3
"""Pobiera stronę HTML (curl, ogólny UA) i wypisuje tekst + linki (do dokumentów).
Użycie: python3 -I peek.py URL [--links-only] [--grep WZORZEC] [--max N]
Narzędzie badawcze — nie zapisuje niczego w knowledge/."""
import sys, subprocess, re, html, urllib.parse
UA = "Mozilla/5.0 (compatible; PodrecznikXXI-research)"
args = sys.argv[1:]
url = args[0]
links_only = "--links-only" in args
grep = None
mx = 12000
if "--grep" in args: grep = args[args.index("--grep") + 1]
if "--max" in args: mx = int(args[args.index("--max") + 1])
raw = subprocess.run(["curl", "-sSL", "--max-time", "60", "-A", UA, url], capture_output=True).stdout
s = raw.decode("utf-8", errors="replace")
links = []
for m in re.finditer(r'<a\b[^>]*href=["\']([^"\']+)["\'][^>]*>(.*?)</a>', s, re.S | re.I):
    href = html.unescape(m.group(1)); txt = re.sub(r"<[^>]+>", " ", m.group(2)); txt = " ".join(html.unescape(txt).split())
    links.append((urllib.parse.urljoin(url, href), txt))
body = re.sub(r"(?s)<script.*?</script>|<style.*?</style>|<noscript.*?</noscript>", "", s)
t = html.unescape(re.sub(r"<[^>]+>", "\n", body))
lines = [l.strip() for l in t.split("\n") if l.strip()]
if not links_only:
    print("\n".join(lines)[:mx])
print("\n=== LINKS ===")
seen = set()
for h, txt in links:
    if (h, txt) in seen: continue
    seen.add((h, txt))
    if grep and not re.search(grep, h + " " + txt, re.I): continue
    print(f"{txt[:120]} -> {h}")
