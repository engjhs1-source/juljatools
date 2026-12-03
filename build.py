#!/usr/bin/env python3
"""정적 사이트 생성기.  사용법:  python3 build.py https://내도메인.com
src/assets 의 파일과 아래 문구를 합쳐 dist/ 폴더를 만든다."""
import json, os, shutil, sys
from datetime import date
from html import escape as e

DOMAIN = (sys.argv[1] if len(sys.argv) > 1 else "https://example.com").rstrip("/")
BRAND = "Julja Tools"
LANGS = ["ko", "en", "ja"]
LANG_LABEL = {"ko": "한국어", "en": "English", "ja": "日本語"}
TOOLS = ["char-counter", "ladder", "team-split", "image-resize", "text-convert"]
ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "dist")

def _load(name):
    with open(os.path.join(ROOT, "content", name + ".json"), encoding="utf-8") as f:
        return json.load(f)


SITE = _load("site")  # 사이트 공통 문구
C = {t: _load(t) for t in TOOLS}  # 도구별 문구: content/<도구>.json


def body(tool, u):
    u = {k: e(v) for k, v in u.items()}
    if tool == "char-counter":
        return f'''<div class="panel"><label for="cc-input">{u["label"]}</label><textarea id="cc-input" placeholder="{u["ph"]}"></textarea>
<div class="stats" id="cc-stats" aria-live="polite"></div>
<div class="row"><button type="button" class="btn ghost" id="cc-clear">{u["clear"]}</button><button type="button" class="btn ghost" data-copy="cc-input">{{COPY}}</button></div></div>'''
    if tool == "ladder":
        return f'''<div class="panel"><div class="row" style="margin-top:0;align-items:stretch">
<div class="f"><label for="ld-names">{u["names"]}</label><textarea id="ld-names" placeholder="{u["names_ph"]}"></textarea></div>
<div class="f"><label for="ld-results">{u["results"]}</label><textarea id="ld-results" placeholder="{u["results_ph"]}"></textarea></div></div>
<div class="row"><button type="button" class="btn" id="ld-go">{u["go"]}</button></div><p class="msg" id="ld-msg" role="alert"></p>
<div id="ld-stage" hidden><canvas id="ld-canvas" role="img" aria-label="{u["canvas"]}"></canvas>
<p class="meta">{u["pick"]}</p><div class="row" id="ld-picks" style="margin-top:8px"></div>
<div class="row"><button type="button" class="btn ghost" id="ld-all">{u["all"]}</button><button type="button" class="btn ghost" id="ld-copy" data-copy="ld-list" hidden>{{COPY}}</button></div>
<ul class="results" id="ld-list" style="margin-top:14px" aria-live="polite"></ul></div></div>'''
    if tool == "team-split":
        return f'''<div class="panel"><label for="ts-names">{u["names"]}</label><textarea id="ts-names" placeholder="{u["names_ph"]}"></textarea>
<div class="row"><div class="f" style="flex:0 1 140px"><label for="ts-count">{u["count"]}</label><input type="number" id="ts-count" min="2" max="50" value="2" inputmode="numeric"></div>
<button type="button" class="btn" id="ts-go">{u["go"]}</button><button type="button" class="btn ghost" id="ts-copy" data-copy="ts-text" hidden>{{COPY}}</button></div>
<p class="msg" id="ts-msg" role="alert"></p><div class="teams" id="ts-out" aria-live="polite"></div><textarea id="ts-text" hidden></textarea></div>'''
    if tool == "image-resize":
        return f'''<div class="panel"><div class="drop" id="ir-drop" role="button" tabindex="0">{u["drop"]}</div><input type="file" id="ir-file" accept="image/*" hidden>
<p class="msg" id="ir-msg" role="alert"></p>
<div id="ir-form" hidden><p class="meta" id="ir-orig"></p>
<div class="row"><div class="f"><label for="ir-w">{u["w"]}</label><input type="number" id="ir-w" min="1" inputmode="numeric"></div>
<div class="f"><label for="ir-h">{u["h"]}</label><input type="number" id="ir-h" min="1" inputmode="numeric"></div>
<div class="f"><label><input type="checkbox" id="ir-lock" checked> {u["lock"]}</label></div></div>
<div class="row"><div class="f"><label for="ir-type">{u["type"]}</label><select id="ir-type"><option value="image/jpeg">JPG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option></select></div>
<div class="f"><label for="ir-q">{u["q"]} <span id="ir-qv">85</span></label><input type="range" id="ir-q" min="10" max="100" value="85" style="width:100%"></div>
<button type="button" class="btn" id="ir-go">{u["go"]}</button></div></div>
<div id="ir-result" hidden><img class="preview" id="ir-prev" alt=""><p class="meta" id="ir-out" aria-live="polite"></p>
<div class="row"><a class="btn" id="ir-dl" href="#">{u["dl"]}</a></div></div></div>'''
    if tool == "text-convert":
        return f'''<div class="panel"><label for="tc-input">{u["inp"]}</label><textarea id="tc-input" placeholder="{u["ph"]}"></textarea>
<div class="row" id="tc-modes"></div>
<div style="margin-top:14px"><label for="tc-output">{u["out"]}</label><textarea id="tc-output" readonly></textarea></div>
<div class="row"><button type="button" class="btn ghost" data-copy="tc-output">{{COPY}}</button></div></div>'''


def page(lang, path, title, desc, main, scripts="", t=None, alt=True):
    s = SITE[lang]
    url = f"{DOMAIN}/{lang}/{path}"
    alts = "".join(f'<link rel="alternate" hreflang="{l}" href="{DOMAIN}/{l}/{path}">' for l in LANGS) if alt else ""
    alts += f'<link rel="alternate" hreflang="x-default" href="{DOMAIN}/en/{path}">' if alt else ""
    cur = ' aria-current="page"'
    langs = "".join(f'<a href="/{l}/{path}" lang="{l}"{cur if l == lang else ""}>{LANG_LABEL[l]}</a>' for l in LANGS)
    tjson = json.dumps(t or {}, ensure_ascii=False).replace("</", "<\\/")
    return f'''<!doctype html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title><meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">{alts}
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}"><meta property="og:type" content="website">
<link rel="stylesheet" href="/assets/style.css">
</head><body>
<header class="top"><div class="wrap"><a class="brand" href="/{lang}/">{BRAND}</a><nav class="langs">{langs}</nav></div></header><div class="ruler"></div>
<main><div class="wrap">
{main}
</div></main>
<footer><div class="wrap"><a href="/{lang}/">{BRAND}</a><a href="/{lang}/privacy/">{e(s["privacy"])}</a></div></footer>
<script>window.T={tjson}</script>{scripts}
</body></html>
'''


def write(rel, text):
    p = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        f.write(text)


def tool_list(lang, skip=None):
    return '<ul class="tools">' + "".join(
        f'<li><a href="/{lang}/{t}/"><b>{e(C[t][lang]["name"])}</b><span>{e(C[t][lang]["one"])}</span></a></li>' for t in TOOLS if t != skip) + "</ul>"


def main():
    shutil.rmtree(OUT, ignore_errors=True)
    shutil.copytree(os.path.join(ROOT, "src", "assets"), os.path.join(OUT, "assets"))
    urls = []
    for lang in LANGS:
        s = SITE[lang]
        write(f"{lang}/index.html", page(lang, "", s["home_title"], s["home_desc"],
              f'<h1>{e(s["home_h1"])}</h1><p class="intro">{e(s["home_intro"])}</p>{tool_list(lang)}'))
        urls.append(f"{lang}/")
        write(f"{lang}/privacy/index.html", page(lang, "privacy/", f'{s["privacy"]} | {BRAND}', s["privacy_body"][0],
              f'<h1>{e(s["privacy"])}</h1>' + "".join(f"<p>{e(p)}</p>" for p in s["privacy_body"])))
        urls.append(f"{lang}/privacy/")
        for tool in TOOLS:
            c = C[tool][lang]
            key = {"char-counter": "cc", "ladder": "ld", "team-split": "ts", "image-resize": "ir", "text-convert": "tc"}[tool]
            t = {"copied": s["copied"], key: c["js"]}
            faq = "".join(f"<h3>{e(q)}</h3><p>{e(a)}</p>" for q, a in c["faq"])
            m = (f'<h1>{e(c["name"])}</h1><p class="intro">{e(c["intro"])}</p>' + body(tool, c["ui"]).replace("{COPY}", e(s["copy"]))
                 + f'<section class="faq"><h2>{e(s["faq"])}</h2>{faq}</section><section><h2>{e(s["more"])}</h2>{tool_list(lang, tool)}</section>')
            sc = f'<script src="/assets/common.js"></script><script src="/assets/{tool}.js"></script>'
            write(f"{lang}/{tool}/index.html", page(lang, f"{tool}/", f'{c["title"]} | {BRAND}', c["desc"], m, sc, t))
            urls.append(f"{lang}/{tool}/")
    # 첫 화면: 브라우저 언어에 맞춰 이동, 스크립트가 꺼져 있으면 언어 목록을 보여 준다
    links = "".join(f'<li><a href="/{l}/" lang="{l}"><b>{LANG_LABEL[l]}</b><span>{e(SITE[l]["home_h1"])}</span></a></li>' for l in LANGS)
    write("index.html", f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{BRAND}</title><link rel="canonical" href="{DOMAIN}/en/"><link rel="stylesheet" href="/assets/style.css">
<script>(function(){{var l=(navigator.language||"en").slice(0,2).toLowerCase();location.replace("/"+(["ko","ja"].indexOf(l)>=0?l:"en")+"/")}})()</script>
</head><body><header class="top"><div class="wrap"><span class="brand">{BRAND}</span></div></header><div class="ruler"></div>
<main><div class="wrap"><ul class="tools">{links}</ul></div></main></body></html>''')
    write("404.html", f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Page not found | {BRAND}</title><link rel="stylesheet" href="/assets/style.css"></head><body><header class="top"><div class="wrap"><a class="brand" href="/">{BRAND}</a></div></header><div class="ruler"></div>
<main><div class="wrap"><h1>Page not found</h1><ul class="tools">{links}</ul></div></main></body></html>''')
    today = date.today().isoformat()
    write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
          + "".join(f"<url><loc>{DOMAIN}/{u}</loc><lastmod>{today}</lastmod></url>\n" for u in urls) + "</urlset>\n")
    write("CNAME", DOMAIN.split("//")[1] + "\n")  # GitHub Pages 사용자 도메인 설정
    write("robots.txt", f"User-agent: *\nAllow: /\nSitemap: {DOMAIN}/sitemap.xml\n")
    print(f"built {len(urls)} pages for {DOMAIN}")


if __name__ == "__main__":
    main()
