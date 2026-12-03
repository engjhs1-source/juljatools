#!/usr/bin/env python3
"""정적 사이트 생성기.  사용법:  python3 build.py https://내도메인.com
src/assets 의 파일과 아래 문구를 합쳐 dist/ 폴더를 만든다."""
import hashlib, json, os, re, shutil, sys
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
<div class="row"><button type="button" class="btn ghost" data-copy="cc-input">{{COPY}}</button><button type="button" class="btn ghost" id="cc-tidy">{u["tidy"]}</button><button type="button" class="btn ghost" id="cc-clear">{u["clear"]}</button><button type="button" class="btn ghost" id="cc-undo" hidden>{u["undo"]}</button></div>
<div class="stats" id="cc-stats" aria-live="polite"></div>
<div class="goal"><div class="row"><div><label for="cc-goal">{u["goal"]}</label><input type="number" id="cc-goal" min="1" inputmode="numeric" placeholder="{u["goal_ph"]}"></div>
<div><label for="cc-basis">{u["basis"]}</label><select id="cc-basis"></select></div></div>
<div class="chips" id="cc-presets" style="margin-top:10px" role="group" aria-label="{u["presets"]}"></div>
<div id="cc-gwrap" hidden><div class="gbar" id="cc-gbar" aria-hidden="true"><i></i></div><p class="gtext" id="cc-gtext" aria-live="polite"></p></div></div>
<div id="cc-wwrap" hidden><p class="sub">{u["words"]}</p><ol class="words" id="cc-words"></ol><p class="hint" id="cc-wnone" hidden>{u["words_none"]}</p></div></div>'''
    if tool == "ladder":
        return f'''<div class="panel"><div class="row" style="margin-top:0;align-items:center"><span class="sub" style="margin:0" id="ld-n-l">{u["count"]}</span>
<div class="stepper" role="group" aria-labelledby="ld-n-l"><button type="button" id="ld-minus" aria-label="{u["minus"]}">−</button><output id="ld-n" aria-live="polite">4</output><button type="button" id="ld-plus" aria-label="{u["plus"]}">+</button></div></div>
<div class="row" style="align-items:stretch">
<div class="f"><label for="ld-names">{u["names"]}</label><textarea id="ld-names" placeholder="{u["names_ph"]}"></textarea></div>
<div class="f"><label for="ld-results">{u["results"]}</label><textarea id="ld-results" placeholder="{u["results_ph"]}"></textarea>
<div class="chips" id="ld-presets" style="margin-top:8px" role="group" aria-label="{u["presets"]}"></div><p class="hint">{u["hint"]}</p></div></div>
<div class="ld-opts"><label class="check"><input type="checkbox" id="ld-shuffle" checked> {u["shuffle"]}</label><label class="check"><input type="checkbox" id="ld-hide" checked> {u["hide"]}</label>
<label class="check" for="ld-speed">{u["speed"]} <select id="ld-speed"><option value="slow">{u["slow"]}</option><option value="normal" selected>{u["normal"]}</option><option value="fast">{u["fast"]}</option></select></label>{{SOUND}}</div>
<div class="row"><button type="button" class="btn" id="ld-go">{u["go"]}</button></div><p class="msg" id="ld-msg" role="alert"></p>
<div id="ld-stage" hidden><p class="meta" style="margin:0">{u["pick"]}</p><div class="row" id="ld-picks" style="margin-top:8px"></div>
<canvas id="ld-canvas" role="img" aria-label="{u["canvas"]}"></canvas>
<div class="row"><button type="button" class="btn" id="ld-all">{u["all"]}</button><button type="button" class="btn ghost" id="ld-again">{u["again"]}</button><button type="button" class="btn ghost" id="ld-showall" hidden>{u["showall"]}</button></div>
<ul class="results" id="ld-list" style="margin-top:14px" aria-live="polite"></ul><textarea id="ld-text" hidden></textarea>
<div class="row"><button type="button" class="btn ghost" id="ld-copy" data-copy="ld-text" hidden>{{COPY}}</button><button type="button" class="btn ghost" id="ld-save" hidden>{u["save"]}</button></div></div></div>'''
    if tool == "team-split":
        return f'''<div class="panel"><label for="ts-names">{u["names"]}</label><textarea id="ts-names" placeholder="{u["names_ph"]}"></textarea>
<div class="row" style="margin-top:8px"><button type="button" class="btn ghost" id="ts-clear">{u["clear"]}</button></div>
<div class="row" style="align-items:flex-end"><fieldset class="segf"><legend>{u["mode"]}</legend><div class="seg"><label><input type="radio" name="ts-mode" value="teams" checked><span>{u["by_teams"]}</span></label><label><input type="radio" name="ts-mode" value="size"><span>{u["by_size"]}</span></label></div></fieldset>
<div class="f" style="flex:0 1 130px"><label for="ts-count" id="ts-count-l">{u["count"]}</label><input type="number" id="ts-count" min="2" max="50" value="2" inputmode="numeric"></div>
<div class="f" style="flex:0 1 150px"><label for="ts-style">{u["style"]}</label><select id="ts-style"></select></div></div>
<div class="ld-opts"><label class="check"><input type="checkbox" id="ts-leader"> {u["leader"]}</label>{{SOUND}}</div>
<div class="row"><button type="button" class="btn" id="ts-go">{u["go"]}</button><button type="button" class="btn ghost" id="ts-again" hidden>{u["again"]}</button></div>
<p class="msg" id="ts-msg" role="alert"></p><p class="meta" id="ts-sum" aria-live="polite"></p><div class="teams" id="ts-out"></div><textarea id="ts-text" hidden></textarea>
<div class="row"><button type="button" class="btn ghost" id="ts-copy" data-copy="ts-text" hidden>{{COPY}}</button><button type="button" class="btn ghost" id="ts-save" hidden>{u["save"]}</button></div></div>'''
    if tool == "image-resize":
        rl = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>'
        rr = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>'
        return f'''<div class="panel"><div class="drop" id="ir-drop" role="button" tabindex="0">{u["drop"]}</div><input type="file" id="ir-file" accept="image/*" multiple hidden>
<p class="msg" id="ir-msg" role="alert"></p>
<div id="ir-set" class="ir-set" hidden>
<fieldset class="segf"><legend class="sub">{u["size"]}</legend><div class="seg"><label><input type="radio" name="ir-mode" id="ir-mode-pct" value="pct" checked><span>{u["m_pct"]}</span></label><label><input type="radio" name="ir-mode" value="width"><span>{u["m_width"]}</span></label><label><input type="radio" name="ir-mode" id="ir-mode-exact" value="exact"><span>{u["m_exact"]}</span></label></div></fieldset>
<p class="hint" id="ir-exact-note" hidden>{u["exact_note"]}</p>
<div id="ir-p-pct" class="row"><div class="chips" id="ir-pct-chips" role="group" aria-label="{u["m_pct"]}"></div><label class="check" for="ir-pct"><input type="number" id="ir-pct" min="1" max="100" value="50" inputmode="numeric" aria-label="{u["m_pct"]}"> %</label></div>
<div id="ir-p-width" class="row" hidden><div class="chips" id="ir-w-chips" role="group" aria-label="{u["m_width"]}"></div><label class="check" for="ir-wv"><input type="number" id="ir-wv" min="1" max="12000" value="1280" inputmode="numeric" aria-label="{u["m_width"]}"> px</label><p class="hint" style="flex-basis:100%">{u["width_note"]}</p></div>
<div id="ir-p-exact" class="row" hidden><div><label for="ir-w">{u["w"]}</label><input type="number" id="ir-w" min="1" max="12000" inputmode="numeric"></div>
<div><label for="ir-h">{u["h"]}</label><input type="number" id="ir-h" min="1" max="12000" inputmode="numeric"></div><label class="check"><input type="checkbox" id="ir-lock" checked> {u["lock"]}</label></div>
<p class="sub">{u["type"]}</p><div class="row"><select id="ir-type" aria-label="{u["type"]}"><option value="keep">{u["keep"]}</option><option value="image/jpeg">JPG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option></select>
<div style="flex:1 1 180px"><label for="ir-q">{u["q"]} <span id="ir-qv">85</span></label><input type="range" id="ir-q" min="10" max="100" value="85" style="width:100%"></div></div>
<p class="hint" id="ir-qnote" hidden>{u["q_note"]}</p>
<div class="row"><label class="check"><input type="checkbox" id="ir-tgt-on"> {u["target"]}</label><label class="check" for="ir-tgt"><input type="number" id="ir-tgt" min="1" value="300" inputmode="numeric" aria-label="{u["target"]}"> {u["target_unit"]}</label></div>
<p class="hint">{u["target_note"]}</p>
<p class="sub">{u["rotate"]}</p><div class="row" style="margin-top:0"><button type="button" class="btn ghost icon" id="ir-rl">{rl} {u["rot_l"]}</button><button type="button" class="btn ghost icon" id="ir-rr">{rr} {u["rot_r"]}</button><span class="meta" style="margin:0" id="ir-rot" aria-live="polite">0°</span></div>
<div class="row"><button type="button" class="btn" id="ir-go">{u["go"]}</button></div>
<div style="margin-top:12px"><progress id="ir-prog" value="0" max="1"></progress><p class="meta" id="ir-ptext" aria-live="polite"></p></div></div>
<ul class="files" id="ir-list"></ul>
<div class="row" id="ir-acts" hidden><button type="button" class="btn" id="ir-all" disabled>{u["all"]}</button><button type="button" class="btn ghost" id="ir-reset">{u["reset"]}</button></div></div>'''
    if tool == "text-convert":
        return f'''<div class="panel"><div class="tc-bar" style="margin:0 0 6px"><label for="tc-input" style="margin:0">{u["inp"]}</label><button type="button" class="chip" id="tc-example">{u["example"]}</button></div><textarea id="tc-input" placeholder="{u["ph"]}"></textarea>
<div class="chips" id="tc-modes" style="margin-top:12px" role="group" aria-label="{u["modes"]}"></div>
<div style="margin-top:14px"><div class="tc-bar"><label for="tc-output" style="margin:0">{u["out"]}</label><span class="meta" style="margin:0" id="tc-detect" aria-live="polite"></span></div><textarea id="tc-output" readonly></textarea>
<div class="tc-bar"><span class="meta" style="margin:0" id="tc-count"></span></div></div>
<div class="row"><button type="button" class="btn ghost" data-copy="tc-output">{{COPY}}</button><button type="button" class="btn ghost" id="tc-swap">{u["swap"]}</button></div></div>'''


SOUND_SVG = ('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h4l5 4v-13l-5 4z"/>'
             '<path class="w" d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/><path class="x" d="M16.5 9.5l5 5M21.5 9.5l-5 5"/></svg>')


def sound_btn(lang):
    return f'<button type="button" class="btn ghost icon jt-sound" aria-pressed="true">{SOUND_SVG} {e(SITE[lang]["sound"])}</button>'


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


_HASH = {}


def bust(text):
    """/assets/파일 주소 뒤에 ?v=내용 해시를 붙여 배포 후 옛 캐시를 피한다"""
    def rep(m):
        n = m.group(1)
        if n not in _HASH:
            with open(os.path.join(ROOT, "src", "assets", n), "rb") as f:
                _HASH[n] = hashlib.sha1(f.read()).hexdigest()[:8]
        return f'/assets/{n}?v={_HASH[n]}"'
    return re.sub(r'/assets/([\w.-]+)"', rep, text)


def write(rel, text):
    if rel.endswith(".html"):
        text = bust(text)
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
            t = {"copied": s["copied"], "saved": s["saved"], key: c["js"]}
            faq = "".join(f"<h3>{e(q)}</h3><p>{e(a)}</p>" for q, a in c["faq"])
            m = (f'<h1>{e(c["name"])}</h1><p class="intro">{e(c["intro"])}</p>' + body(tool, c["ui"]).replace("{COPY}", e(s["copy"])).replace("{SOUND}", sound_btn(lang))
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
