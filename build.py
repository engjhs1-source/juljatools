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
TOOLS = ["char-counter", "ladder", "team-split", "image-resize", "text-convert", "id-photo", "mosaic", "gif-maker", "typing-test", "screen-recorder", "hangul-romanize", "number-words", "age-calc", "word-quiz", "which-right", "time-sense", "rps-brain", "color-word", "proverb-quiz", "eyeball", "idiom-tiles", "word-memory", "number-baseball"]
ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "dist")

def _load(name):
    with open(os.path.join(ROOT, "content", name + ".json"), encoding="utf-8") as f:
        return json.load(f)


SITE = _load("site")  # 사이트 공통 문구
C = {t: _load(t) for t in TOOLS}  # 도구별 문구: content/<도구>.json


def body(tool, u):
    u = {k: e(v) if isinstance(v, str) else [e(x) for x in v] for k, v in u.items()}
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

    if tool == "id-photo":
        return f'''<div class="panel"><div class="drop" id="ip-drop" role="button" tabindex="0">{u["drop"]}</div><input type="file" id="ip-file" accept="image/*" hidden>
<p class="msg" id="ip-msg" role="alert"></p>
<p class="sub" style="margin-top:4px">{u["size"]}</p><div class="chips" id="ip-presets" role="group" aria-label="{u["size"]}"></div>
<div class="row" id="ip-custom" hidden><div class="f" style="flex:0 1 140px"><label for="ip-cw">{u["cw"]}</label><input type="number" id="ip-cw" min="10" max="200" step="0.5" value="35" inputmode="decimal"></div>
<div class="f" style="flex:0 1 140px"><label for="ip-ch">{u["ch"]}</label><input type="number" id="ip-ch" min="10" max="200" step="0.5" value="45" inputmode="decimal"></div></div>
<p class="meta" id="ip-size" aria-live="polite"></p>
<div id="ip-edit" hidden><p class="meta" id="ip-name"></p>
<div class="ip-stage"><canvas id="ip-cv" tabindex="0" role="img" aria-label="{u["canvas"]}"></canvas></div>
<p class="hint">{u["drag"]}</p>
<div class="ip-ctl"><div><label for="ip-zoom">{u["zoom"]} <span id="ip-zv">100%</span></label><input type="range" id="ip-zoom" min="100" max="500" value="100"></div>
<div><label for="ip-rot">{u["rotate"]} <span id="ip-rv">0.0°</span></label><input type="range" id="ip-rot" min="-15" max="15" step="0.5" value="0"></div>
<div><label for="ip-b">{u["bright"]} <span id="ip-bv">100%</span></label><input type="range" id="ip-b" min="60" max="140" value="100"></div>
<div><label for="ip-c">{u["contrast"]} <span id="ip-cv2">100%</span></label><input type="range" id="ip-c" min="60" max="140" value="100"></div></div>
<div class="row" style="align-items:center"><button type="button" class="btn ghost" id="ip-fit">{u["fit"]}</button><label class="check"><input type="checkbox" id="ip-guide" checked> {u["guide"]}</label></div>
<p class="hint">{u["guide_note"]}</p>
<h2 class="ip-h">{u["out_single"]}</h2>
<div class="row" style="align-items:center;margin-top:6px"><label class="check"><input type="checkbox" id="ip-max-on"> {u["max"]}</label><label class="check" for="ip-max"><input type="number" id="ip-max" min="10" value="200" inputmode="numeric" aria-label="{u["max"]}" style="width:100px"> KB</label></div>
<div class="row"><button type="button" class="btn" id="ip-single">{u["make_single"]}</button></div>
<h2 class="ip-h">{u["out_sheet"]}</h2>
<fieldset class="segf"><legend>{u["paper"]}</legend><div class="seg"><label><input type="radio" name="ip-paper" value="4x6" checked><span>{u["p46"]}</span></label><label><input type="radio" name="ip-paper" value="a4"><span>A4</span></label></div></fieldset>
<p class="meta" id="ip-copies" aria-live="polite"></p>
<div class="row"><button type="button" class="btn" id="ip-sheet">{u["make_sheet"]}</button></div>
<div id="ip-out" hidden><img id="ip-img" class="preview" alt="{u["result"]}"><p class="meta" id="ip-info" aria-live="polite"></p><p class="hint" id="ip-note"></p>
<div class="row"><a class="btn" id="ip-dl" href="#">{u["dl"]}</a></div></div></div></div>'''
    if tool == "mosaic":
        return f'''<div class="panel"><div class="drop" id="mz-drop" role="button" tabindex="0">{u["drop"]}</div><input type="file" id="mz-file" accept="image/*" hidden>
<p class="msg" id="mz-msg" role="alert"></p>
<div id="mz-edit" hidden>
<div class="mz-tools"><fieldset class="segf"><legend>{u["effect"]}</legend><div class="seg"><label><input type="radio" name="mz-fx" value="pixelate" checked><span>{u["pixelate"]}</span></label><label><input type="radio" name="mz-fx" value="blur"><span>{u["blur"]}</span></label><label><input type="radio" name="mz-fx" value="cover"><span>{u["cover"]}</span></label></div></fieldset>
<fieldset class="segf"><legend>{u["shape"]}</legend><div class="seg"><label><input type="radio" name="mz-shape" value="rect" checked><span>{u["rect"]}</span></label><label><input type="radio" name="mz-shape" value="ellipse"><span>{u["ellipse"]}</span></label><label><input type="radio" name="mz-shape" value="brush"><span>{u["brush"]}</span></label></div></fieldset></div>
<div class="ip-ctl"><div id="mz-str-w"><label for="mz-str">{u["strength"]} <span id="mz-sv">5</span></label><input type="range" id="mz-str" min="1" max="10" value="5"></div>
<div id="mz-size-w"><label for="mz-size">{u["size"]} <span id="mz-zv">5</span></label><input type="range" id="mz-size" min="1" max="10" value="5"></div>
<div id="mz-color-w"><label for="mz-color">{u["color"]}</label><input type="color" id="mz-color" value="#000000"></div></div>
<p class="hint">{u["draw"]}</p>
<div class="mz-stage"><canvas id="mz-cv" tabindex="0" role="img" aria-label="{u["canvas"]}"></canvas></div>
<div class="row" style="align-items:center"><button type="button" class="btn ghost" id="mz-undo">{u["undo"]}</button><button type="button" class="btn ghost" id="mz-redo">{u["redo"]}</button><button type="button" class="btn ghost" id="mz-reset">{u["reset"]}</button><button type="button" class="btn ghost" id="mz-cmp" aria-pressed="false">{u["compare"]}</button><span class="meta" style="margin:0" id="mz-count" aria-live="polite"></span></div>
<div class="row" style="align-items:center"><fieldset class="segf"><legend class="sr">{u["type"]}</legend><div class="seg"><label><input type="radio" name="mz-type" value="jpg" checked><span>JPG</span></label><label><input type="radio" name="mz-type" value="png"><span>PNG</span></label></div></fieldset><button type="button" class="btn" id="mz-save">{u["save"]}</button><a class="btn ghost" id="mz-dl" href="#" hidden>{u["dl"]}</a></div>
<p class="meta" id="mz-info" aria-live="polite"></p></div></div>'''
    if tool == "gif-maker":
        return f'''<div class="panel" id="gf" data-worker="/assets/gif-worker.js"><fieldset class="segf"><legend>{u["source"]}</legend><div class="seg"><label><input type="radio" name="gf-src" value="images" checked><span>{u["images"]}</span></label><label><input type="radio" name="gf-src" value="video"><span>{u["video"]}</span></label></div></fieldset>
<div id="gf-imgs"><div class="drop" id="gf-drop" role="button" tabindex="0" style="margin-top:14px">{u["drop_imgs"]}</div><input type="file" id="gf-file" accept="image/*" multiple hidden>
<div id="gf-strip-w" hidden><div class="tc-bar"><span class="sub" id="gf-fcount" style="margin:14px 0 6px"></span><button type="button" class="chip" id="gf-clear">{u["clear"]}</button></div><p class="hint" style="margin:0 0 6px">{u["order"]}</p><ol class="gf-strip" id="gf-strip"></ol></div>
<div class="row" style="align-items:center"><div id="gf-delay-w" style="flex:1 1 200px"><label for="gf-delay">{u["delay"]} <span id="gf-dv"></span></label><input type="range" id="gf-delay" min="1" max="30" value="5" style="width:100%"></div>
<fieldset class="segf"><legend>{u["fit"]}</legend><div class="seg"><label><input type="radio" name="gf-fit" value="contain" checked><span>{u["contain"]}</span></label><label><input type="radio" name="gf-fit" value="cover"><span>{u["cover"]}</span></label></div></fieldset>
<div id="gf-bg-w"><label for="gf-bg">{u["bg"]}</label><input type="color" id="gf-bg" value="#ffffff"></div></div></div>
<div id="gf-vids" hidden><div class="drop" id="gf-vdrop" role="button" tabindex="0" style="margin-top:14px">{u["drop_video"]}</div><input type="file" id="gf-vfile" accept="video/*" hidden>
<div id="gf-vbox" hidden><video id="gf-video" class="gf-video" controls playsinline muted preload="auto"></video><p class="meta" id="gf-vinfo"></p>
<div class="ip-ctl"><div><label for="gf-start">{u["start"]} <span id="gf-sv"></span></label><input type="range" id="gf-start" min="0" max="1" step="0.1" value="0"></div>
<div><label for="gf-end">{u["end"]} <span id="gf-ev"></span></label><input type="range" id="gf-end" min="0" max="1" step="0.1" value="1"></div></div>
<div class="row" style="margin-top:8px;align-items:center"><button type="button" class="btn ghost" id="gf-setstart">{u["set_start"]}</button><button type="button" class="btn ghost" id="gf-setend">{u["set_end"]}</button><span class="meta" style="margin:0" id="gf-len"></span></div>
<p class="sub">{u["fps"]}</p><div class="chips" id="gf-fps" role="group" aria-label="{u["fps"]}"></div></div></div>
<p class="sub">{u["width"]}</p><div class="chips" id="gf-widths" role="group" aria-label="{u["width"]}"></div><p class="hint">{u["width_note"]}</p>
<div class="row" style="align-items:center"><label class="check"><input type="checkbox" id="gf-dither"> {u["dither"]}</label></div><p class="hint">{u["dither_note"]}</p>
<p class="meta gf-est" id="gf-est" aria-live="polite"></p>
<div class="row"><button type="button" class="btn" id="gf-go" disabled>{u["go"]}</button><button type="button" class="btn ghost" id="gf-cancel" hidden>{u["cancel"]}</button></div>
<p class="msg" id="gf-msg" role="alert"></p>
<div id="gf-pw" hidden><progress id="gf-prog" value="0" max="1"></progress><p class="meta" id="gf-ptext" aria-live="polite"></p></div>
<div id="gf-out" hidden><img id="gf-img" class="preview gf-img" alt="{u["result"]}"><p class="meta" id="gf-info"></p><p class="hint" id="gf-hint" hidden>{u["smaller"]}</p>
<div class="row"><a class="btn" id="gf-dl" href="#">{u["dl"]}</a></div></div></div>'''

    if tool == "typing-test":
        dur = "".join(f'<label><input type="radio" name="ty-dur" value="{d}"{" checked" if d == 60 else ""}><span>{u["sec"].replace("{s}", str(d))}</span></label>' for d in (30, 60, 120))
        kindf = (f'''<fieldset class="segf" id="ty-kind-f"><legend>{u["kind"]}</legend><div class="seg"><label><input type="radio" name="ty-kind" value="sent" checked><span>{u["k_sent"]}</span></label><label><input type="radio" name="ty-kind" value="words"><span>{u["k_words"]}</span></label></div></fieldset>''' if "k_words" in u else '<span id="ty-kind-f" hidden></span>')
        return f'''<div class="panel ty" id="ty"><div class="ty-opts"><fieldset class="segf"><legend>{u["time"]}</legend><div class="seg">{dur}</div></fieldset>
{kindf}
<button type="button" class="btn ghost icon ty-snd" id="ty-snd" aria-pressed="false">{SOUND_SVG} {u["tick"]}</button></div>
<div class="ty-live"><div><b id="ty-left">60</b><span>{u["left"]}</span></div><div><b id="ty-speed">0</b><span>{u["unit"]}</span></div><div><b id="ty-acc">-</b><span>{u["acc"]}</span></div><div><b id="ty-best">-</b><span>{u["best"]}</span></div></div>
<div class="gbar ty-bar" aria-hidden="true"><i id="ty-prog"></i></div>
<div class="ty-box" id="ty-box"><div class="ty-view"><div class="ty-text" id="ty-text"></div><textarea id="ty-in" class="ty-in" rows="1" aria-label="{u["input"]}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="next"></textarea></div><p class="ty-hint" id="ty-hint">{u["start"]}</p></div>
<p class="ty-echo" id="ty-echo" aria-hidden="true"></p>
<div class="row" style="margin-top:8px;align-items:center"><button type="button" class="btn ghost" id="ty-restart">{u["restart"]}</button><span class="hint" style="margin:0">{u["keys"]}</span></div>
<section class="ty-res" id="ty-res" hidden aria-live="polite"><h2 class="ip-h">{u["result"]}</h2>
<div class="ty-head"><b id="ty-r-speed">0</b><span id="ty-r-unit"></span><em class="ty-rec" id="ty-r-rec" hidden></em></div><p class="meta" id="ty-r-sub" style="margin:0"></p>
<div class="stats"><div class="stat"><b id="ty-r-acc">-</b><span>{u["acc"]}</span></div><div class="stat"><b id="ty-r-chars">0</b><span>{u["chars"]}</span></div><div class="stat"><b id="ty-r-miss">0</b><span>{u["miss"]}</span></div></div>
<p class="meta" id="ty-r-mode"></p><canvas id="ty-chart" class="ty-chart" role="img" aria-label="{u["chart"]}"></canvas><p class="hint">{u["chart"]}</p>
<textarea id="ty-share" hidden></textarea><div class="row"><button type="button" class="btn" id="ty-again">{u["again"]}</button><button type="button" class="btn ghost" data-copy="ty-share">{u["copy"]}</button></div></section>
<div id="ty-hist-w" hidden><p class="sub">{u["history"]}</p><div class="ty-hist" id="ty-hist" role="img"></div></div></div>'''
    if tool == "screen-recorder":
        return f'''<div class="panel" id="sr"><p class="msg" id="sr-env" role="alert" style="margin:0;min-height:0"></p>
<div id="sr-setup"><fieldset class="segf"><legend>{u["source"]}</legend><div class="seg"><label><input type="radio" name="sr-src" value="screen" checked><span>{u["screen"]}</span></label><label><input type="radio" name="sr-src" value="camera"><span>{u["camera"]}</span></label></div></fieldset>
<p class="hint" id="sr-src-note"></p>
<div class="ld-opts"><label class="check" id="sr-mic-l"><input type="checkbox" id="sr-mic"> {u["mic"]}</label><label class="check"><input type="checkbox" id="sr-cd-on" checked> {u["countdown"]}</label></div>
<p class="hint" id="sr-audio-note">{u["audio_note"]}</p>
<p class="sub">{u["quality"]}</p><div class="chips" id="sr-q" role="group" aria-label="{u["quality"]}"></div><p class="meta" id="sr-est"></p>
<div class="row"><button type="button" class="btn" id="sr-start">{u["start"]}</button></div></div>
<div id="sr-live" hidden><div class="sr-stage"><video id="sr-video" muted playsinline autoplay aria-label="{u["live"]}"></video><div class="sr-cd" id="sr-cd" hidden aria-live="assertive"></div></div>
<div class="sr-bar" aria-live="polite"><span class="sr-dot" aria-hidden="true"></span><b id="sr-time">00:00</b><span id="sr-state"></span><span class="meta" style="margin:0" id="sr-size"></span></div>
<div class="row" style="margin-top:10px"><button type="button" class="btn ghost" id="sr-pause" aria-pressed="false" hidden></button><button type="button" class="btn" id="sr-stop">{u["stop"]}</button></div>
<p class="hint" id="sr-mem" hidden>{u["mem"]}</p><p class="gf-est warn" id="sr-long" hidden>{u["long"]}</p></div>
<p class="msg" id="sr-msg" role="alert"></p>
<div id="sr-done" hidden><video id="sr-out" class="gf-video" controls playsinline aria-label="{u["preview"]}"></video><p class="meta" id="sr-info"></p>
<div class="row"><a class="btn" id="sr-dl" href="#" download>{u["dl"]}</a><button type="button" class="btn ghost" id="sr-again">{u["again"]}</button></div><p class="hint">{u["kept"]}</p></div></div>'''

    if tool == "hangul-romanize":
        def res(i, lab):
            return (f'<div class="hr-res" id="hr-b-{i}"{" hidden" if i == "com" else ""}><div class="tc-bar"><span class="sub" style="margin:0" id="hr-l-{i}">{lab}</span>'
                    f'<button type="button" class="btn ghost hr-copy" data-copy="hr-{i}" aria-describedby="hr-l-{i}">{{COPY}}</button></div><div class="hr-out" id="hr-{i}" aria-live="polite"></div></div>')
        alt = f'<div class="hr-res" id="hr-b-alt" hidden><span class="sub" style="margin:0 0 6px;display:block" id="hr-l-alt">{u["alt"]}</span><ul class="hr-alts" id="hr-alts" aria-labelledby="hr-l-alt"></ul></div>'
        outs = [res("com", u["com"]), alt, res("std", u["std"]), res("kana", u["kana"])]
        if u.get("first") == "kana":
            outs = [outs[3]] + outs[:3]
        return f'''<div class="panel"><label for="hr-input">{u["inp"]}</label><textarea id="hr-input" class="hr-in" placeholder="{u["ph"]}" autocomplete="off" spellcheck="false"></textarea>
<div class="chips" id="hr-ex" style="margin-top:10px" role="group" aria-label="{u["examples"]}"></div>
<div class="row"><fieldset class="segf"><legend>{u["mode"]}</legend><div class="seg"><label><input type="radio" name="hr-mode" value="name"><span>{u["m_name"]}</span></label><label><input type="radio" name="hr-mode" value="text" checked><span>{u["m_text"]}</span></label></div></fieldset></div>
<div id="hr-gopts" class="ld-opts"><label class="check"><input type="checkbox" id="hr-cap" checked> {u["cap"]}</label></div>
<div id="hr-nopts" hidden><div class="row"><fieldset class="segf"><legend>{u["order"]}</legend><div class="seg"><label><input type="radio" name="hr-order" value="sg" checked><span>{u["o_sg"]}</span></label><label><input type="radio" name="hr-order" value="gs"><span>{u["o_gs"]}</span></label></div></fieldset></div>
<div class="ld-opts"><label class="check"><input type="checkbox" id="hr-hyph"> {u["hyphen"]}</label><label class="check"><input type="checkbox" id="hr-caps"> {u["caps"]}</label></div>
<div id="hr-surw" hidden><p class="sub">{u["sur"]}</p><div id="hr-sur"></div><p class="hint">{u["sur_note"]}</p></div></div>
<div class="hr-outs">{"".join(outs)}</div><p class="meta" id="hr-hint" hidden></p></div>'''

    if tool == "number-words":
        def box(i, lab, opts="", hid=False):
            return (f'<div class="hr-res" id="nw-b-{i}"{" hidden" if hid else ""}><div class="tc-bar"><span class="sub" style="margin:0" id="nw-l-{i}">{lab}</span>'
                    f'<button type="button" class="btn ghost hr-copy" data-copy="nw-{i}" aria-describedby="nw-l-{i}">{{COPY}}</button></div>{opts}<div class="hr-out" id="nw-{i}"></div></div>')
        def seg(name, legend, opts, default):
            r = "".join(f'<label><input type="radio" name="{name}" value="{v}" data-k="{name}"{" checked" if v == default else ""}><span>{l}</span></label>' for v, l in opts)
            return f'<fieldset class="segf"><legend class="sr">{legend}</legend><div class="seg">{r}</div></fieldset>'
        def opts(*x):
            return '<div class="ld-opts" style="margin:0 0 8px">' + "".join(x) + '</div>'
        def chk(i, lab, on=True):
            return f'<label class="check"><input type="checkbox" id="{i}" data-k="{i}"{" checked" if on else ""}> {lab}</label>'
        head = (f'<div class="panel" id="nw"><label for="nw-input">{u["inp"]}</label><input type="text" id="nw-input" class="nw-in" placeholder="{u["ph"]}" autocomplete="off" spellcheck="false" style="font-size:20px">'
                f'<div class="chips" id="nw-ex" style="margin-top:10px" role="group" aria-label="{u["examples"]}"></div><p class="msg" id="nw-msg" role="alert"></p>')
        if u["page"] == "en":
            top = opts(chk("nw-brit", u["brit"], False), seg("nw-case", u["case"], [("lower", u["c_lower"]), ("sentence", u["c_sentence"]), ("upper", u["c_upper"])], "lower"))
            cur = f'<div class="ld-opts" style="margin:0 0 8px"><label class="check" for="nw-cur">{u["cur"]} <input type="text" id="nw-cur" data-k="nw-cur" value="Dollars" autocomplete="off" style="width:140px;padding:6px 10px"></label></div>'
            outs = top + box("words", u["words"]) + box("cheque", u["cheque"], cur) + box("ord", u["ord"]) + box("ords", u["ords"]) + '<p class="hint" id="nw-note"></p>'
            return head + f'<div id="nw-outs" hidden>{outs}</div></div>'
        if u["page"] == "ko":
            outs = (box("doc", u["doc"], opts(chk("nw-kin", u["kin"]), seg("nw-suf", u["suf"], [("원", u["suf_won"]), ("원정", u["suf_jeong"]), ("", u["suf_none"])], "원정")))
                    + box("read", u["read"]) + box("hanja", u["hanja"], opts(chk("nw-gaji", u["gaji"], False))) + box("comma", u["comma"]) + box("man", u["man"]))
        else:
            outs = (opts(chk("nw-kin", u["kin"])) + box("kan", u["kan"]) + box("da", u["da"], opts(seg("nw-sufa", u["suf"], [("円", "円"), ("円也", "円也")], "円也")))
                    + box("db", u["db"], opts(seg("nw-sufb", u["suf"], [("圓", "圓"), ("圓也", "圓也")], "圓"))) + box("comma", u["comma"]) + box("man", u["man"]))
        rev = (f'<h2 class="ip-h">{u["rev"]}</h2><label for="nw-rin">{u["rinp"]}</label><input type="text" id="nw-rin" placeholder="{u["rph"]}" autocomplete="off" spellcheck="false" style="font-size:20px">'
               f'<div class="chips" id="nw-rex" style="margin-top:10px" role="group" aria-label="{u["examples"]}"></div><p class="msg" id="nw-rmsg" role="alert"></p>'
               f'<div id="nw-routs" hidden>{box("rc", u["rc"])}{box("rw", u["rw"])}</div>')
        return head + f'<div id="nw-outs" hidden>{outs}</div>{rev}</div>'

    if tool == "age-calc":
        P = u["page"]
        def stat(i, lab, extra=""):
            return f'<div class="stat"><b id="{i}" data-l="{lab}"></b>{extra}<span>{lab}</span></div>'
        stats = stat("ag-days", u["l_days"]) + stat("ag-born", u["l_born"]) + (stat("ag-lunar", u["l_lunar"]) if P == "ko" else "") + stat("ag-wd", u["l_wd"])
        if P == "ja":
            stats += stat("ag-kazoe", u["l_kazoe"]) + stat("ag-wareki", u["l_wareki"])
        if P == "ko":
            stats += stat("ag-kor", u["l_kor"]) + stat("ag-yr", u["l_yr"])
        kan = f'<i class="ag-k" id="ag-kanshi" data-l="{u["l_kanshi"]}"></i>' if P != "en" else ""
        stats += stat("ag-animal", u["l_animal"], kan) + stat("ag-star", u["l_star"])
        notes = f'<p class="hint">{u["animal_note"]}</p>'
        cal = lnext = ""
        if P == "ko":
            cal = (f'<div class="ag-cal"><fieldset class="segf"><legend class="sr">{u["cal"]}</legend><div class="seg">'
                   f'<label><input type="radio" name="ag-cal" id="ag-cal-s" value="s" checked><span>{u["cal_s"]}</span></label>'
                   f'<label><input type="radio" name="ag-cal" id="ag-cal-l" value="l"><span>{u["cal_l"]}</span></label></div></fieldset>'
                   f'<label class="check" id="ag-leapw" hidden><input type="checkbox" id="ag-leap" disabled> {u["leap"]}</label></div>')
            lnext = f'<p class="ag-nextw"><span class="sub">{u["l_lnext"]}</span><span id="ag-lnext" data-l="{u["l_lnext"]}"></span></p>'
        if P == "ko":
            notes = '<ul class="ag-notes">' + "".join(f"<li>{x}</li>" for x in u["ages"]) + "</ul>" + notes
        school = ""
        if P == "ja":
            school = (f'<h2 class="ip-h">{u["school"]}</h2><div class="ag-tw"><table class="ag-tbl" id="ag-school"><thead><tr><th scope="col">{u["school_y"]}</th><th scope="col">{u["school_e"]}</th></tr></thead><tbody></tbody></table></div>'
                      f'<p class="hint">{u["school_note"]}</p><textarea id="ag-school-text" hidden></textarea><div class="row" style="margin-top:8px"><button type="button" class="btn ghost" data-copy="ag-school-text">{u["school_copy"]}</button></div>')
        conv = ""
        if P == "ja":
            eras = "".join(f'<option value="{k}"{" selected" if k == "H" else ""}>{n}</option>' for k, n in [("M", "明治"), ("T", "大正"), ("S", "昭和"), ("H", "平成"), ("R", "令和")])
            conv = (f'<h2 class="ip-h">{u["conv"]}</h2><div class="row ag-conv" style="margin-top:6px"><div><label for="ag-era">{u["era"]}</label><select id="ag-era">{eras}</select></div>'
                    f'<div><label for="ag-eyear">{u["eyear"]}</label><input type="text" id="ag-eyear" inputmode="numeric" autocomplete="off" placeholder="{u["eyear_ph"]}"></div>'
                    f'<div class="ag-co"><span class="sub" style="margin:0" id="ag-e2w-l">{u["e2w"]}</span><output id="ag-e2w" aria-labelledby="ag-e2w-l" aria-live="polite"></output></div></div>'
                    f'<div class="row ag-conv"><div><label for="ag-wyear">{u["wyear"]}</label><input type="text" id="ag-wyear" inputmode="numeric" autocomplete="off" placeholder="{u["wyear_ph"]}"></div>'
                    f'<div class="ag-co"><span class="sub" style="margin:0" id="ag-w2e-l">{u["w2e"]}</span><output id="ag-w2e" aria-labelledby="ag-w2e-l" aria-live="polite"></output></div></div><p class="hint">{u["conv_note"]}</p>')
        return f'''<div class="panel" id="ag"><fieldset class="segf"><legend>{u["birth"]}</legend>{cal}<div class="ag-date">
<div class="ag-yf"><label for="ag-y">{u["y"]}</label><input type="text" id="ag-y" inputmode="numeric" autocomplete="bday-year" placeholder="{u["y_ph"]}" spellcheck="false"></div>
<div><label for="ag-m">{u["m"]}</label><select id="ag-m" autocomplete="bday-month"></select></div>
<div><label for="ag-d">{u["d"]}</label><select id="ag-d" autocomplete="bday-day"></select></div></div></fieldset>
<p class="hint">{u["paste"]}</p><div class="chips" id="ag-ex" style="margin-top:10px" role="group" aria-label="{u["examples"]}"></div>
<div class="row"><div class="ag-reff"><label for="ag-ref">{u["ref"]}</label><input type="date" id="ag-ref" min="1873-01-01" max="2100-12-31"></div><button type="button" class="btn ghost" id="ag-today">{u["today"]}</button></div>
<p class="msg" id="ag-msg" aria-live="polite"></p><p class="ag-empty" id="ag-empty">{u["empty"]}</p>
<div id="ag-out" hidden><div class="ag-main"><span class="sub" style="margin:0">{u["l_full"]}</span><div class="ag-big" id="ag-full" data-l="{u["l_full"]}"></div>
<p class="ag-ymd"><span class="sr">{u["l_ymd"]}: </span><span id="ag-ymd" data-l="{u["l_ymd"]}"></span></p></div>
<p class="ag-nextw"><span class="sub">{u["l_next"]}</span><span id="ag-next" data-l="{u["l_next"]}"></span></p>{lnext}
<div class="stats ag-stats{" ag-s4" if P == "ko" else ""}">{stats}</div>{notes}{school}
<h2 class="ip-h">{u["miles"]}</h2><ul class="ag-miles" id="ag-miles"></ul>
<textarea id="ag-sum" hidden></textarea><div class="row"><button type="button" class="btn" data-copy="ag-sum">{u["copy_all"]}</button></div></div>{conv}</div>'''

    if tool == "word-quiz":
        stat = lambda i, lab: f'<div class="stat"><b id="{i}"></b><span>{lab}</span></div>'
        return f'''<div class="panel wq" id="wq"><p class="wq-how">{u["how"]}<br><b>{u["how_ex"]}</b></p>
<div class="wq-top"><div class="wq-tabs" role="group" aria-label="{u["modes"]}"><button type="button" class="btn ghost" id="wq-tab-d" aria-pressed="true">{u["tab_d"]}</button><button type="button" class="btn ghost" id="wq-tab-t" aria-pressed="false">{u["tab_t"]}</button></div></div>
<div class="wq-bar" id="wq-bar"><span class="wq-cat" id="wq-cat"></span><span class="wq-meta" id="wq-dbar"><b id="wq-prog"></b></span>
<span class="wq-meta" id="wq-tbar" hidden><span><span class="sr">{u["time"]} </span><b id="wq-time">60</b>{u["sec"]}</span><span>{u["pts"]} <b id="wq-pts">0</b></span><span>{u["best"]} <b id="wq-best">-</b></span></span></div>
<div id="wq-play"><div class="wq-q" id="wq-q" role="img"></div>
<form class="wq-form" id="wq-form" autocomplete="off"><label class="sr" for="wq-in">{u["input"]}</label><input type="text" id="wq-in" lang="{u["lang"]}" placeholder="{u["ph"]}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><button type="submit" class="btn" id="wq-go">{u["go"]}</button></form>
<div class="wq-acts"><button type="button" class="btn ghost" id="wq-hint">{u["hint"]}</button><button type="button" class="btn ghost" id="wq-skip">{u["skip"]}</button><button type="button" class="btn" id="wq-nx" hidden>{u["next"]}</button></div>
<p class="wq-fb" id="wq-fb" aria-live="polite"></p></div>
<div class="wq-start" id="wq-tstart" hidden><p>{u["t_intro"]}</p><button type="button" class="btn" id="wq-start">{u["start"]}</button></div>
<section class="wq-res" id="wq-res" hidden><h2 class="ip-h">{u["res_title"]}</h2><p class="wq-prac" id="wq-prac" hidden>{u["practice"]}</p>
<div class="wq-marks" id="wq-marks" role="img"></div><div class="stats">{stat("wq-score", u["score"])}{stat("wq-streak", u["streak"])}</div>
<p class="sub">{u["answers"]}</p><ol class="wq-ans" id="wq-ans"></ol>
<div class="row"><button type="button" class="btn" id="wq-share">{u["share"]}</button><button type="button" class="btn" id="wq-more">{u["more"]}</button><button type="button" class="btn ghost" id="wq-to-t">{u["to_t"]}</button><button type="button" class="btn ghost" id="wq-today" hidden>{u["today"]}</button></div>
<p class="meta" id="wq-next-w">{u["next_in"]} <b class="wq-clock" id="wq-next" role="timer">--:--:--</b></p></section>
<section class="wq-res" id="wq-tres" hidden><h2 class="ip-h">{u["t_over"]}</h2><div class="stats">{stat("wq-tpts", u["t_pts"])}{stat("wq-tbest", u["t_best"])}</div>
<p class="wq-rec" id="wq-trec" hidden></p><div class="row"><button type="button" class="btn" id="wq-again">{u["again"]}</button><button type="button" class="btn ghost" id="wq-share-t">{u["share_t"]}</button></div></section>
<div class="wq-foot">{{SOUND}}</div></div>'''

    if tool == "which-right":
        stat = lambda i, lab: f'<div class="stat"><b id="{i}"></b><span>{lab}</span></div>'
        dots = "<i></i>" * 10
        return f'''<div class="panel wr" id="wr"><p class="wr-how">{u["how"]}<br><b>{u["how2"]}</b></p>
<div class="wr-top"><div class="wr-tabs" role="group" aria-label="{u["modes"]}"><button type="button" class="btn ghost" id="wr-tab-d" aria-pressed="true">{u["tab_d"]}</button><button type="button" class="btn ghost" id="wr-tab-s" aria-pressed="false">{u["tab_s"]}</button></div></div>
<p class="wr-prac" id="wr-prac" hidden>{u["practice"]}</p>
<div class="wr-bar" id="wr-bar"><span class="wr-meta" id="wr-dbar"><b id="wr-prog"></b><span class="wr-dots" id="wr-dots" aria-hidden="true">{dots}</span></span>
<span class="wr-meta" id="wr-sbar" hidden><span><span class="sr">{u["lives"]} </span><b class="wr-lives" id="wr-lives" role="img" aria-label=""></b></span><span>{u["pts"]} <b id="wr-pts">0</b></span><span>{u["best"]} <b id="wr-sbest">-</b></span></span></div>
<div class="wr-time" id="wr-time" role="progressbar" aria-label="{u["time"]}" aria-valuemin="0" aria-valuemax="8" aria-valuenow="8" hidden><i></i></div>
<div id="wr-play"><p class="wr-s" id="wr-s" tabindex="-1"></p>
<div class="wr-opts" role="group" aria-label="{u["choices"]}"><button type="button" class="btn ghost wr-o" id="wr-o0" aria-keyshortcuts="1 ArrowLeft"></button><button type="button" class="btn ghost wr-o" id="wr-o1" aria-keyshortcuts="2 ArrowRight"></button></div>
<div class="wr-after"><p class="wr-fb" id="wr-fb" aria-live="polite"></p><div class="wr-nxw"><button type="button" class="btn" id="wr-nx" hidden>{u["next"]}</button></div></div></div>
<div class="wr-start" id="wr-sstart" hidden><p>{u["s_intro"]}</p><button type="button" class="btn" id="wr-start">{u["start"]}</button></div>
<section class="wr-res" id="wr-res" hidden><h2 class="ip-h">{u["res_title"]}</h2>
<div class="wr-marks" id="wr-marks" role="img"></div><div class="stats">{stat("wr-score", u["score"])}{stat("wr-rank", u["rank"])}{stat("wr-streak", u["streak"])}</div>
<div class="row"><button type="button" class="btn" id="wr-share">{u["share"]}</button><button type="button" class="btn" id="wr-more">{u["more"]}</button><button type="button" class="btn ghost" id="wr-to-s">{u["to_s"]}</button><button type="button" class="btn ghost" id="wr-today" hidden>{u["today"]}</button></div>
<p class="meta" id="wr-next-w">{u["next_in"]} <b class="wr-clock" id="wr-next" role="timer">--:--:--</b></p>
<p class="sub">{u["list"]}</p><ol class="wr-list" id="wr-list"></ol></section>
<section class="wr-res" id="wr-sres" hidden><h2 class="ip-h">{u["s_over"]}</h2><div class="stats">{stat("wr-spts", u["s_pts"])}{stat("wr-best", u["s_best"])}</div>
<p class="wr-rec" id="wr-rec" hidden></p><div class="row"><button type="button" class="btn" id="wr-again">{u["again"]}</button><button type="button" class="btn ghost" id="wr-share-s">{u["share_s"]}</button></div></section>
<div class="wr-foot">{{SOUND}}</div></div>'''
    if tool == "time-sense":
        stat = lambda i, lab: f'<div class="stat"><b id="{i}"></b><span>{lab}</span></div>'
        chips = "".join(f'<button type="button" class="chip" id="ts-t{n}" aria-pressed="{"true" if n == 10 else "false"}">{u["sec_n"].replace("{s}", str(n))}</button>' for n in (3, 5, 10, 20, 30))
        return f'''<div class="panel tsg" id="ts"><p class="ts-how">{u["how"]}<br><b>{u["how2"]}</b></p>
<div class="ts-tabs" role="group" aria-label="{u["modes"]}"><button type="button" class="btn ghost" id="ts-tab-d" aria-pressed="true">{u["tab_d"]}</button><button type="button" class="btn ghost" id="ts-tab-f" aria-pressed="false">{u["tab_f"]}</button></div>
<p class="ts-prac" id="ts-prac" hidden>{u["practice"]}</p>
<div class="ts-fopts" id="ts-fopts" hidden><div class="chips" role="group" aria-label="{u["f_target"]}">{chips}</div><label class="check"><input type="checkbox" id="ts-blind" checked> {u["blind"]}</label></div>
<div id="ts-play"><div class="ts-bar"><span class="ts-meta" id="ts-dbar"><span>{u["tries"]} <b id="ts-prog">1 / 5</b></span><span class="ts-marks" id="ts-marks" role="img" aria-label=""></span></span>
<span class="ts-meta" id="ts-fbar" hidden><span>{u["f_best"]} <b id="ts-fbest">-</b></span></span></div>
<div class="ts-stage"><p class="ts-tgt"><span>{u["target"]}</span><b id="ts-target" data-ms="0"></b></p><div class="ts-clock" id="ts-clock" data-state="idle">0.00</div></div>
<button type="button" class="btn ts-btn" id="ts-btn" data-state="idle"></button>
<p class="ts-fb" id="ts-fb" aria-live="polite"></p></div>
<section class="ts-res" id="ts-res" hidden><h2 class="ip-h">{u["res_title"]}</h2>
<div class="ts-rmarks" id="ts-rmarks" role="img"></div><div class="stats">{stat("ts-best", u["best"])}{stat("ts-avg", u["avg"])}{stat("ts-rank", u["rank"])}{stat("ts-streak", u["streak"])}{stat("ts-record", u["record"])}</div>
<p class="ts-rec" id="ts-recnote" hidden></p>
<div class="row"><button type="button" class="btn" id="ts-share">{u["share"]}</button><button type="button" class="btn ghost" id="ts-to-f">{u["to_f"]}</button></div>
<p class="meta" id="ts-next-w">{u["next_in"]} <b class="ts-cd" id="ts-next" role="timer">--:--:--</b></p>
<p class="sub">{u["list"]}</p><ol class="ts-list" id="ts-list"></ol></section>
<div id="ts-fw" hidden><p class="hint">{u["f_note"]}</p><div id="ts-hist-w" hidden><p class="sub">{u["hist"]}</p><ol class="ts-list" id="ts-hist"></ol></div></div>
<div class="ts-foot">{{SOUND}}</div></div>'''

    if tool == "rps-brain":
        stat = lambda i, lab: f'<div class="stat"><b id="{i}"></b><span>{lab}</span></div>'
        emo = ["\u270c\ufe0f", "\u270a", "\U0001f590\ufe0f"]
        keys = [("1", "ArrowLeft", "1 / ←"), ("2", "ArrowDown", "2 / ↓"), ("3", "ArrowRight", "3 / →")]
        hands = "".join(f'<button type="button" class="btn ghost rp-h" id="rp-h{i}" data-h="{i}" aria-keyshortcuts="{k[0]} {k[1]}" disabled><span class="rp-he" aria-hidden="true">{emo[i]}</span><span class="rp-hn">{u["hn"][i]}</span><span class="rp-hk" aria-hidden="true">{k[2]}</span></button>' for i, k in enumerate(keys))
        return f'''<div class="panel rpg" id="rp"><p class="rp-how">{u["how"]}<br><b>{u["how2"]}</b></p>
<div class="rp-tabs" role="group" aria-label="{u["modes"]}"><button type="button" class="btn ghost" id="rp-tab-d" aria-pressed="true">{u["tab_d"]}</button><button type="button" class="btn ghost" id="rp-tab-t" aria-pressed="false">{u["tab_t"]}</button></div>
<p class="rp-prac" id="rp-prac" hidden>{u["practice"]}</p>
<div id="rp-play" class="rp-play" tabindex="-1"><div class="rp-bar"><span class="rp-meta" id="rp-dbar"><span>{u["prog"]} <b id="rp-prog">1 / 20</b></span><span>{u["time"]} <b id="rp-clock" aria-hidden="true">0.0</b></span><span>{u["miss"]} <b id="rp-missn">0</b></span></span>
<span class="rp-meta" id="rp-tbar" hidden><span>{u["left"]} <b id="rp-time">30</b>{u["sec"]}</span><span>{u["pts"]} <b id="rp-pts">0</b></span><span class="rp-combo off" id="rp-combo"></span></span></div>
<div class="rp-stage" id="rp-stage"><p class="rp-cmd" id="rp-cmd" data-c=""><span class="sr">{u["cmd"]}: </span><span class="rp-ci" aria-hidden="true"></span><span class="rp-ct"></span></p>
<p class="rp-opp-w"><span class="rp-lab">{u["opp"]}</span><span class="rp-opp" id="rp-opp" data-h=""><span class="rp-oe" aria-hidden="true"></span><span class="rp-on"></span></span></p>
<div class="rp-over" id="rp-over"><button type="button" class="btn rp-go" id="rp-start"></button><span class="rp-cd" id="rp-cd" aria-live="assertive"></span></div></div>
<p class="rp-lv" id="rp-lv" aria-live="polite" hidden></p>
<div class="rp-hands" role="group" aria-label="{u["hands"]}">{hands}</div>
<p class="rp-fb" id="rp-fb" aria-live="polite"></p><p class="sr" id="rp-say" aria-live="assertive"></p></div>
<section class="rp-res" id="rp-res" hidden><h2 class="ip-h">{u["res_title"]}</h2>
<div class="rp-big"><span class="sub">{u["total"]}</span><b id="rp-total"></b></div>
<div class="stats">{stat("rp-raw", u["raw"])}{stat("rp-miss", u["miss_r"])}{stat("rp-rank", u["rank"])}{stat("rp-streak", u["streak"])}{stat("rp-record", u["record"])}</div>
<p class="rp-rec" id="rp-recnote" hidden></p><p class="rp-note" id="rp-resnote" hidden></p>
<div class="row"><button type="button" class="btn" id="rp-share">{u["share"]}</button><button type="button" class="btn ghost" id="rp-retry">{u["retry"]}</button><button type="button" class="btn ghost" id="rp-to-t">{u["to_t"]}</button></div>
<p class="meta" id="rp-next-w">{u["next_in"]} <b class="rp-nx" id="rp-next" role="timer">--:--:--</b></p></section>
<section class="rp-res" id="rp-tres" hidden><h2 class="ip-h">{u["t_over"]}</h2><div class="stats">{stat("rp-tpts", u["t_pts"])}{stat("rp-best", u["t_best"])}</div>
<p class="rp-rec" id="rp-trec" hidden></p><div class="row"><button type="button" class="btn" id="rp-again">{u["again"]}</button><button type="button" class="btn ghost" id="rp-share-t">{u["share_t"]}</button></div></section>
<div class="rp-foot">{{SOUND}}</div></div>'''


    if tool == "color-word":
        stat = lambda i, lab: f'<div class="stat"><b id="{i}"></b><span>{lab}</span></div>'
        drop = '<svg class="cw-ic cw-ic-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5C9 7 6 10.4 6 14a6 6 0 0 0 12 0c0-3.6-3-7-6-11.5z"/></svg>'
        text = '<svg class="cw-ic cw-ic-m" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6V4h16v2M12 4v16M8.5 20h7"/></svg>'
        btns = "".join(f'<button type="button" class="btn ghost cw-c" id="cw-c{i}" data-c="{i}" aria-keyshortcuts="{i + 1}" disabled><span class="cw-dot" aria-hidden="true"></span><span class="cw-cn">{u["cn"][i]}</span><span class="cw-ck" aria-hidden="true">{i + 1}</span></button>' for i in range(4))
        return f'''<div class="panel cwg" id="cw"><p class="cw-how">{u["how"]}<br><b>{u["how2"]}</b></p>
<div class="cw-tabs" role="group" aria-label="{u["modes"]}"><button type="button" class="btn ghost" id="cw-tab-d" aria-pressed="true">{u["tab_d"]}</button><button type="button" class="btn ghost" id="cw-tab-t" aria-pressed="false">{u["tab_t"]}</button></div>
<p class="cw-prac" id="cw-prac" hidden>{u["practice"]}</p>
<div id="cw-play" class="cw-play" tabindex="-1"><div class="cw-bar"><span class="cw-meta" id="cw-dbar"><span>{u["prog"]} <b id="cw-prog">1 / 20</b></span><span>{u["time"]} <b id="cw-clock" aria-hidden="true">0.0</b></span><span>{u["miss"]} <b id="cw-missn">0</b></span></span>
<span class="cw-meta" id="cw-tbar" hidden><span>{u["left"]} <b id="cw-time">30</b>{u["sec"]}</span><span>{u["pts"]} <b id="cw-pts">0</b></span><span class="cw-combo off" id="cw-combo"></span></span></div>
<div class="cw-stage" id="cw-stage"><p class="cw-rule" id="cw-rule" data-r=""><span class="sr">{u["rule"]}: </span><span class="cw-ri">{drop}{text}</span><span class="cw-rt"></span></p>
<p class="cw-ww"><span class="cw-word" id="cw-word" data-w="" data-k=""></span></p>
<div class="cw-over" id="cw-over"><button type="button" class="btn cw-go" id="cw-start"></button><span class="cw-cd" id="cw-cd" aria-live="assertive"></span></div></div>
<p class="cw-lv" id="cw-lv" aria-live="polite" hidden></p>
<div class="cw-cs" role="group" aria-label="{u["choices"]}">{btns}</div>
<p class="cw-fb" id="cw-fb" aria-live="polite"></p><p class="sr" id="cw-say" aria-live="assertive"></p></div>
<section class="cw-res" id="cw-res" hidden><h2 class="ip-h">{u["res_title"]}</h2>
<div class="cw-big"><span class="sub">{u["total"]}</span><b id="cw-total"></b></div>
<div class="stats">{stat("cw-raw", u["raw"])}{stat("cw-miss", u["miss_r"])}{stat("cw-rank", u["rank"])}{stat("cw-streak", u["streak"])}{stat("cw-record", u["record"])}</div>
<p class="cw-rec" id="cw-recnote" hidden></p><p class="cw-note" id="cw-resnote" hidden></p>
<div class="row"><button type="button" class="btn" id="cw-share">{u["share"]}</button><button type="button" class="btn ghost" id="cw-retry">{u["retry"]}</button><button type="button" class="btn ghost" id="cw-to-t">{u["to_t"]}</button></div>
<p class="meta" id="cw-next-w">{u["next_in"]} <b class="cw-nx" id="cw-next" role="timer">--:--:--</b></p></section>
<section class="cw-res" id="cw-tres" hidden><h2 class="ip-h">{u["t_over"]}</h2><div class="stats">{stat("cw-tpts", u["t_pts"])}{stat("cw-best", u["t_best"])}</div>
<p class="cw-rec" id="cw-trec" hidden></p><div class="row"><button type="button" class="btn" id="cw-again">{u["again"]}</button><button type="button" class="btn ghost" id="cw-share-t">{u["share_t"]}</button></div></section>
<div class="cw-foot">{{SOUND}}</div></div>'''

    if tool == "proverb-quiz":
        stat = lambda i, lab: f'<div class="stat"><b id="{i}"></b><span>{lab}</span></div>'
        dots = "<i></i>" * 10
        opts = "".join(f'<button type="button" class="btn ghost pq-o" id="pq-o{k}" aria-keyshortcuts="{k + 1}"></button>' for k in range(4))
        return f'''<div class="panel pq" id="pq"><p class="pq-how">{u["how"]}<br><b>{u["how2"]}</b></p>
<div class="pq-top"><div class="pq-tabs" role="group" aria-label="{u["modes"]}"><button type="button" class="btn ghost" id="pq-tab-d" aria-pressed="true">{u["tab_d"]}</button><button type="button" class="btn ghost" id="pq-tab-s" aria-pressed="false">{u["tab_s"]}</button></div></div>
<p class="pq-prac" id="pq-prac" hidden>{u["practice"]}</p>
<div class="pq-bar" id="pq-bar"><span class="pq-meta" id="pq-dbar"><b id="pq-prog"></b><span class="pq-dots" id="pq-dots" aria-hidden="true">{dots}</span></span>
<span class="pq-meta" id="pq-sbar" hidden><span><span class="sr">{u["lives"]} </span><b class="pq-lives" id="pq-lives" role="img" aria-label=""></b></span><span>{u["pts"]} <b id="pq-pts">0</b></span><span>{u["best"]} <b id="pq-sbest">-</b></span></span></div>
<div class="pq-time" id="pq-time" role="progressbar" aria-label="{u["time"]}" aria-valuemin="0" aria-valuemax="10" aria-valuenow="10" hidden><i></i></div>
<div id="pq-play"><p class="pq-s" id="pq-s" tabindex="-1"></p>
<div class="pq-opts" role="group" aria-label="{u["choices"]}">{opts}</div>
<div class="pq-after"><p class="pq-fb" id="pq-fb" aria-live="polite"></p><div class="pq-nxw"><button type="button" class="btn" id="pq-nx" hidden>{u["next"]}</button></div></div></div>
<div class="pq-start" id="pq-sstart" hidden><p>{u["s_intro"]}</p><button type="button" class="btn" id="pq-start">{u["start"]}</button></div>
<section class="pq-res" id="pq-res" hidden><h2 class="ip-h">{u["res_title"]}</h2>
<div class="pq-marks" id="pq-marks" role="img"></div><div class="stats">{stat("pq-score", u["score"])}{stat("pq-rank", u["rank"])}{stat("pq-streak", u["streak"])}</div>
<div class="row"><button type="button" class="btn" id="pq-share">{u["share"]}</button><button type="button" class="btn" id="pq-more">{u["more"]}</button><button type="button" class="btn ghost" id="pq-to-s">{u["to_s"]}</button><button type="button" class="btn ghost" id="pq-today" hidden>{u["today"]}</button></div>
<p class="meta" id="pq-next-w">{u["next_in"]} <b class="pq-clock" id="pq-next" role="timer">--:--:--</b></p>
<p class="sub">{u["list"]}</p><ol class="pq-list" id="pq-list"></ol></section>
<section class="pq-res" id="pq-sres" hidden><h2 class="ip-h">{u["s_over"]}</h2><div class="stats">{stat("pq-spts", u["s_pts"])}{stat("pq-best", u["s_best"])}</div>
<p class="pq-rec" id="pq-rec" hidden></p><div class="row"><button type="button" class="btn" id="pq-again">{u["again"]}</button><button type="button" class="btn ghost" id="pq-share-s">{u["share_s"]}</button></div></section>
<div class="pq-foot">{{SOUND}}</div></div>'''

    if tool == "eyeball":
        stat = lambda i, lab: f'<div class="stat"><b id="{i}"></b><span>{lab}</span></div>'
        chips = "".join(f'<button type="button" class="chip" id="eb-t-{k}" aria-pressed="{"true" if k == "all" else "false"}">{u["t_" + k]}</button>' for k in ("all", "bar", "pie", "angle", "ratio", "dots"))
        return f'''<div class="panel eb" id="eb"><p class="eb-how">{u["how"]}<br><b>{u["how2"]}</b></p>
<div class="eb-tabs" role="group" aria-label="{u["modes"]}"><button type="button" class="btn ghost" id="eb-tab-d" aria-pressed="true">{u["tab_d"]}</button><button type="button" class="btn ghost" id="eb-tab-f" aria-pressed="false">{u["tab_f"]}</button></div>
<p class="eb-prac" id="eb-prac" hidden>{u["practice"]}</p>
<div class="eb-fopts" id="eb-fopts" hidden><div class="chips" role="group" aria-label="{u["f_type"]}">{chips}</div></div>
<div id="eb-play"><div class="eb-bar"><span class="eb-meta" id="eb-dbar"><span>{u["round"]} <b id="eb-prog">1 / 5</b></span><span>{u["sum"]} <b id="eb-sum">0</b></span></span>
<span class="eb-meta" id="eb-fbar" hidden><span>{u["f_n"]} <b id="eb-fn">0</b></span><span>{u["f_avg"]} <b id="eb-favg">-</b></span></span></div>
<p class="eb-q" id="eb-q" tabindex="-1"></p>
<div class="eb-stw"><svg id="eb-stage" class="eb-svg" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet" role="img" aria-label="{u["stage"]}" data-type=""></svg>
<div class="eb-dt" id="eb-dt" aria-hidden="true" hidden><i></i></div><button type="button" class="btn eb-show" id="eb-show" hidden>{u["show"]}</button></div>
<div class="eb-ans"><input type="range" id="eb-range" class="eb-range" min="0" max="100" step="1" value="50" aria-label="{u["slider"]}">
<div class="eb-row"><label class="sr" for="eb-in">{u["answer"]}</label><input type="number" id="eb-in" class="eb-in" inputmode="numeric" step="1" min="0" max="100" autocomplete="off" aria-describedby="eb-q"><span class="eb-unit" id="eb-unit" aria-hidden="true">%</span>
<span class="eb-btns"><button type="button" class="btn" id="eb-go">{u["go"]}</button><button type="button" class="btn" id="eb-nx" hidden>{u["next"]}</button></span></div></div>
<p class="eb-fb" id="eb-fb" aria-live="polite"></p></div>
<section class="eb-res" id="eb-res" hidden><h2 class="ip-h">{u["res_title"]}</h2>
<div class="eb-marks" id="eb-marks" role="img" aria-label=""></div><div class="stats">{stat("eb-total", u["total"])}{stat("eb-rank", u["rank"])}{stat("eb-streak", u["streak"])}{stat("eb-record", u["record"])}</div>
<p class="eb-rec" id="eb-recnote" hidden></p>
<div class="row"><button type="button" class="btn" id="eb-share">{u["share"]}</button><button type="button" class="btn ghost" id="eb-to-f">{u["to_f"]}</button></div>
<p class="meta" id="eb-next-w">{u["next_in"]} <b class="eb-cd" id="eb-next" role="timer">--:--:--</b></p>
<p class="sub">{u["list"]}</p><ol class="eb-list" id="eb-list"></ol></section>
<div class="eb-foot">{{SOUND}}</div></div>'''

    if tool == "idiom-tiles":
        stat = lambda i, lab: f'<div class="stat"><b id="{i}"></b><span>{lab}</span></div>'
        dots = "<i></i>" * 5
        return f'''<div class="panel ij" id="ij"><p class="ij-how">{u["how"]}<br><b>{u["how2"]}</b></p>
<div class="ij-tabs" role="group" aria-label="{u["modes"]}"><button type="button" class="btn ghost" id="ij-tab-d" aria-pressed="true">{u["tab_d"]}</button><button type="button" class="btn ghost" id="ij-tab-f" aria-pressed="false">{u["tab_f"]}</button></div>
<p class="ij-prac" id="ij-prac" hidden>{u["practice"]}</p>
<div id="ij-play"><div class="ij-bar"><span class="ij-meta" id="ij-dbar"><b id="ij-prog">1 / 5</b><span class="ij-dots" id="ij-dots" aria-hidden="true">{dots}</span></span>
<span class="ij-meta" id="ij-fbar" hidden><span>{u["f_n"]} <b id="ij-fn">0</b></span><span>{u["f_tot"]} <b id="ij-ftot">0</b></span></span></div>
<p class="ij-clue" id="ij-clue" data-i=""><span class="ij-lab">{u["clue"]}</span> <span id="ij-mt"></span></p>
<div class="ij-slots" id="ij-slots" role="group" aria-label="{u["slots"]}"></div>
<div class="ij-tiles" id="ij-tiles" role="group" aria-label="{u["tiles"]}"></div>
<div class="ij-acts"><button type="button" class="btn ghost" id="ij-hint">{u["hint"]}</button><button type="button" class="btn ghost" id="ij-clear">{u["clear"]}</button><button type="button" class="btn ghost" id="ij-skip">{u["skip"]}</button><button type="button" class="btn" id="ij-nx" hidden>{u["next"]}</button></div>
<p class="ij-fb" id="ij-fb" aria-live="polite"></p></div>
<section class="ij-res" id="ij-res" hidden><h2 class="ip-h">{u["res_title"]}</h2>
<div class="ij-marks" id="ij-marks" role="img"></div><div class="stats">{stat("ij-score", u["score"])}{stat("ij-streak", u["streak"])}</div>
<div class="row"><button type="button" class="btn" id="ij-share">{u["share"]}</button><button type="button" class="btn ghost" id="ij-more">{u["more"]}</button></div>
<p class="meta" id="ij-next-w">{u["next_in"]} <b class="ij-clock" id="ij-next" role="timer">--:--:--</b></p>
<p class="sub">{u["list"]}</p><ol class="ij-list" id="ij-list"></ol></section>
<div class="ij-foot">{{SOUND}}</div></div>'''

    if tool == "word-memory":
        stat = lambda i, lab: f'<div class="stat"><b id="{i}"></b><span>{lab}</span></div>'
        eye = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'
        star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.6 6.2 6.7.6-5.1 4.4 1.6 6.6L12 16.8l-5.8 3.5 1.6-6.6-5.1-4.4 6.7-.6z"/></svg>'
        def btn(a, icon, lab, keys, hint):
            return (f'<button type="button" class="btn wm-b wm-{a}" id="wm-{"seen" if a == "s" else "new"}" data-a="{"seen" if a == "s" else "new"}" aria-keyshortcuts="{keys}" disabled>'
                    f'<span class="wm-bi" aria-hidden="true">{icon}</span><span class="wm-bl">{lab}</span><span class="wm-bk" aria-hidden="true">{hint}</span></button>')
        btns = btn("s", eye, u["seen"], "ArrowLeft S 1", "← S 1") + btn("n", star, u["new"], "ArrowRight N 2", "→ N 2")
        return f'''<div class="panel wm" id="wm"><p class="wm-how">{u["how"]}<br><b>{u["how2"]}</b></p>
<div class="wm-tabs" role="group" aria-label="{u["modes"]}"><button type="button" class="btn ghost" id="wm-tab-d" aria-pressed="true">{u["tab_d"]}</button><button type="button" class="btn ghost" id="wm-tab-f" aria-pressed="false">{u["tab_f"]}</button></div>
<p class="wm-prac" id="wm-prac" hidden>{u["practice"]}</p>
<div id="wm-play" class="wm-play" tabindex="-1"><div class="wm-bar"><span><span class="sr">{u["lives"]} </span><b class="wm-lives" id="wm-lives" role="img" aria-label="">♥♥♥</b></span><span>{u["pts"]} <b id="wm-pts">0</b></span></div>
<div class="wm-stage" id="wm-stage"><p class="wm-word" id="wm-word" data-k="" data-i=""><span class="wm-wm"></span><span class="wm-rd"></span></p>
<div class="wm-over" id="wm-over"><button type="button" class="btn wm-go" id="wm-start"></button></div></div>
<div class="wm-btns" role="group" aria-label="{u["answer"]}">{btns}</div>
<p class="wm-fb" id="wm-fb" aria-live="polite"></p><p class="sr" id="wm-say" aria-live="assertive"></p></div>
<section class="wm-res" id="wm-res" hidden><h2 class="ip-h" id="wm-res-h"></h2>
<p class="wm-win" id="wm-win" hidden>{u["win"]}</p>
<div class="stats">{stat("wm-score", u["score"])}{stat("wm-rank", u["rank"])}{stat("wm-streak", u["streak"])}{stat("wm-record", u["record"])}{stat("wm-fbest", u["fbest"])}</div>
<p class="wm-rec" id="wm-recnote" hidden></p><p class="wm-note" id="wm-resnote" hidden></p>
<div id="wm-mw" hidden><p class="sub">{u["missed"]}</p><ol class="wm-missed" id="wm-missed"></ol></div>
<div class="row" id="wm-dacts"><button type="button" class="btn" id="wm-share">{u["share"]}</button><button type="button" class="btn ghost" id="wm-retry">{u["retry"]}</button><button type="button" class="btn ghost" id="wm-to-f">{u["to_f"]}</button></div>
<p class="meta" id="wm-next-w">{u["next_in"]} <b class="wm-nx" id="wm-next" role="timer">--:--:--</b></p>
<div class="row" id="wm-facts" hidden><button type="button" class="btn" id="wm-again">{u["again"]}</button><button type="button" class="btn ghost" id="wm-share-f">{u["share_f"]}</button></div></section>
<div class="wm-foot">{{SOUND}}</div></div>'''

    if tool == "number-baseball":
        stat = lambda i, lab: f'<div class="stat"><b id="{i}"></b><span>{lab}</span></div>'
        def key(d):
            return f'<button type="button" class="nb-key" id="nb-k{d}" data-d="{d}" aria-keyshortcuts="{d}"><span>{d}</span></button>'
        dl = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h11v14H9l-6-7z"/><path d="M12.5 9.5l5 5M17.5 9.5l-5 5"/></svg>'
        keys = ("".join(key(d) for d in "12345") + f'<button type="button" class="nb-key nb-del" id="nb-del" aria-label="{u["del"]}" aria-keyshortcuts="Backspace">{dl}</button>'
                + "".join(key(d) for d in "67890") + f'<button type="button" class="nb-key nb-go" id="nb-go" aria-keyshortcuts="Enter">{u["go"]}</button>')
        memo = "".join(f'<button type="button" class="nb-mb" id="nb-m{d}" data-d="{d}" data-m="0"><span>{d}</span></button>' for d in "1234567890")
        return f'''<div class="panel nb" id="nb"><p class="nb-how">{u["how"]}<br><b>{u["how2"]}</b></p>
<div class="nb-tabs" role="group" aria-label="{u["modes"]}"><button type="button" class="btn ghost" id="nb-tab-d" aria-pressed="true">{u["tab_d"]}</button><button type="button" class="btn ghost" id="nb-tab-f" aria-pressed="false">{u["tab_f"]}</button></div>
<p class="nb-prac" id="nb-prac" hidden>{u["practice"]}</p>
<div class="nb-fbar" id="nb-fbar" hidden><div class="nb-lens" role="group" aria-label="{u["len"]}"><button type="button" class="btn ghost" id="nb-len3" aria-pressed="false">{u["len3"]}</button><button type="button" class="btn ghost" id="nb-len4" aria-pressed="true">{u["len4"]}</button></div>
<button type="button" class="btn ghost" id="nb-new">{u["new"]}</button><span class="nb-meta"><span>{u["fwin"]} <b id="nb-fwin">0</b></span><span>{u["fgames"]} <b id="nb-fgames">0</b></span></span></div>
<div class="nb-bar"><span>{u["left"]} <b id="nb-left">10</b></span><span id="nb-rem" hidden></span></div>
<ol class="nb-rows" id="nb-rows" aria-label="{u["rows"]}"></ol>
<div class="nb-cur" id="nb-cur" data-v="" role="group" aria-label="{u["cur"]}"><span class="nb-cbs" aria-hidden="true"></span><span class="sr" id="nb-cur-sr" aria-live="polite"></span></div>
<p class="nb-fb" id="nb-fb" aria-live="polite"></p>
<div id="nb-pad"><div class="nb-keys" id="nb-keys" role="group" aria-label="{u["keypad"]}">{keys}</div>
<p class="nb-mh" id="nb-mh"><b>{u["memo"]}</b> {u["memo_hint"]}</p>
<div class="nb-memo" id="nb-memo" role="group" aria-labelledby="nb-mh">{memo}</div></div>
<section class="nb-res" id="nb-res" hidden><h2 class="ip-h">{u["res_title"]}</h2>
<div class="stats">{stat("nb-ans", u["ans"])}{stat("nb-tries", u["tries"])}</div>
<div class="nb-marks" id="nb-marks" role="img"></div>
<div class="stats">{stat("nb-streak", u["streak"])}{stat("nb-record", u["record"])}</div>
<div class="row"><button type="button" class="btn" id="nb-share">{u["share"]}</button><button type="button" class="btn ghost" id="nb-more">{u["more"]}</button></div>
<p class="meta" id="nb-next-w">{u["next_in"]} <b class="nb-clock" id="nb-next" role="timer">--:--:--</b></p></section>
<div class="nb-foot"><label class="check"><input type="checkbox" id="nb-rem-on"> {u["rem_on"]}</label>{{SOUND}}</div></div>'''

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


NEW_COUNT = 3  # 가장 최근에 추가한 도구 몇 개에 '새 도구' 표시를 붙일지


def tool_list(lang, skip=None):
    """새로 만든 도구가 맨 위에 오도록 TOOLS 의 역순으로 늘어놓는다"""
    new = set(TOOLS[-NEW_COUNT:])
    badge = f' <em class="new">{e(SITE[lang]["new"])}</em>'
    return '<ul class="tools">' + "".join(
        f'<li data-slug="{t}"><a href="/{lang}/{t}/"><b>{e(C[t][lang]["name"])}{badge if t in new else ""}</b><span>{e(C[t][lang]["one"])}</span></a></li>'
        for t in reversed(TOOLS) if t != skip) + "</ul>"


def main():
    shutil.rmtree(OUT, ignore_errors=True)
    shutil.copytree(os.path.join(ROOT, "src", "assets"), os.path.join(OUT, "assets"))
    urls = []
    for lang in LANGS:
        s = SITE[lang]
        write(f"{lang}/index.html", page(lang, "", s["home_title"], s["home_desc"],
              f'<h1>{e(s["home_h1"])}</h1><p class="intro">{e(s["home_intro"])}</p>'
              f'<section class="more recent" id="jt-recent" hidden><h2>{e(s["recent"])}</h2><ul class="tools"></ul></section>'
              f'<h2 class="all-h" id="jt-all-h" hidden>{e(s["all"])}</h2>{tool_list(lang)}',
              '<script src="/assets/common.js"></script>'))
        urls.append(f"{lang}/")
        write(f"{lang}/privacy/index.html", page(lang, "privacy/", f'{s["privacy"]} | {BRAND}', s["privacy_body"][0],
              f'<h1>{e(s["privacy"])}</h1>' + "".join(f"<p>{e(p)}</p>" for p in s["privacy_body"])))
        urls.append(f"{lang}/privacy/")
        for tool in TOOLS:
            c = C[tool][lang]
            key = {"char-counter": "cc", "ladder": "ld", "team-split": "ts", "image-resize": "ir", "text-convert": "tc",
                   "id-photo": "ip", "mosaic": "mz", "gif-maker": "gf", "typing-test": "ty", "screen-recorder": "sr", "hangul-romanize": "hr", "number-words": "nw", "age-calc": "ag", "word-quiz": "wq", "which-right": "wr", "time-sense": "ts", "rps-brain": "rp", "color-word": "cw", "proverb-quiz": "pq", "eyeball": "eb", "idiom-tiles": "ij", "word-memory": "wm", "number-baseball": "nb"}[tool]
            t = {"copied": s["copied"], "saved": s["saved"], key: c["js"]}
            faq = "".join(f"<h3>{e(q)}</h3><p>{e(a)}</p>" for q, a in c["faq"])
            m = (f'<h1>{e(c["name"])}</h1><p class="intro">{e(c["intro"])}</p>' + body(tool, c["ui"]).replace("{COPY}", e(s["copy"])).replace("{SOUND}", sound_btn(lang))
                 + f'<section class="faq"><h2>{e(s["faq"])}</h2>{faq}</section><section class="more"><h2>{e(s["more"])}</h2>{tool_list(lang, tool)}</section>')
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
