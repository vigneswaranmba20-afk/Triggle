"""Render a silent, visibly unfinished lab-0 preview with the existing encoder.

Usage: python site/tools/trace_g12_matrix_preview.py /absolute/scratch/output
No voice service, network asset, publication or production manifest is used.
The 28-second timing is for visual review, not a narration alignment.
"""
import argparse
from functools import lru_cache, partial
import json
import math
import os
from pathlib import Path
import re
import subprocess
import wave

from PIL import Image, ImageDraw, ImageFont

from trace_mensuration_batch import render_timed_lesson
from trace_video_factory import BOLD, FONT, sha256


WIDTH, HEIGHT, FPS = 1080, 1920, 24
MATRIX = ((2, 1), (3, 4))
BG, PANEL, LINE = "#06251f", "#10352d", "#315b50"
WHITE, MUTED = "#f1f8f3", "#bad1c7"
TEAL, BLUE, GOLD = "#7af0c5", "#96caff", "#ffcf67"
SCENES = (
    (0, 4, "Rows and columns", "First choose the entry.", 2.6),
    (4, 8, "Find the minor", "Delete row 1 and column 2.", 2.4),
    (8, 12, "Give the minor its sign", "The checkerboard alternates.", 2.0),
    (12, 16, "Build the cofactor matrix", "Apply the rule at each position.", 3.0),
    (16, 23, "Transpose to get the adjoint", "Rows become columns.", 6.0),
    (23, 28, "Check the result", "Multiply by the original matrix.", 2.0),
)
FORMULAS = {
    "entry": (r"a_{12}=1", 96, TEAL),
    "minor": (r"M_{12}=\det\!\begin{bmatrix}3\end{bmatrix}=3", 84, TEAL),
    "cofactor": (r"\begin{aligned}C_{12}&=(-1)^{1+2}M_{12}\\&=-1\times3=-3\end{aligned}", 70, GOLD),
    "rule": (r"C_{ij}=(-1)^{i+j}M_{ij}", 72, WHITE),
    "transpose": (r"\operatorname{adj}(A)=C^{\mathsf T}", 82, TEAL),
    "pair": (r"\begin{bmatrix}2&1\\3&4\end{bmatrix}\begin{bmatrix}4&-1\\-3&2\end{bmatrix}", 88, WHITE),
    "product": (r"=\begin{bmatrix}5&0\\0&5\end{bmatrix}=5I", 88, TEAL),
    "determinant": (r"\det(A)=2\cdot4-1\cdot3=5", 62, GOLD),
    "identity": (r"A\,\operatorname{adj}(A)=5I", 78, WHITE),
    "a": ("A=", 80, WHITE),
    "c": ("C=", 80, WHITE),
}
for _value in ("1", "2", "3", "4", "-1", "-3", "+", "-"):
    FORMULAS["value_" + _value] = (_value, 126, WHITE)

# Same self-hosted KaTeX/Chromium method as trace_mensuration_math.cjs, at native
# portrait text sizes. No shrinking is permitted: overlong notation must reflow.
RASTER_MATH = r"""
const fs=require('node:fs'), path=require('node:path');
const {chromium}=require('playwright');
const [config,out,katex]=process.argv.slice(1);
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',
    args:['--no-sandbox','--disable-dev-shm-usage']});
  try{
    const page=await browser.newPage({viewport:{width:1080,height:900},deviceScaleFactor:1});
    await page.route('http://localhost/**',route=>{
      const file=new URL(route.request().url()).pathname;
      if(file==='/')return route.fulfill({contentType:'text/html',body:`<!doctype html><meta charset="utf-8">
        <link rel="stylesheet" href="/katex.min.css"><script src="/katex.min.js"></script>
        <style>body{margin:0;background:transparent}#eq{display:inline-block;padding:12px}
        .katex-display{margin:0}.katex{font-size:1em}</style><div id="eq"></div>`});
      if(!/^\/(?:katex\.min\.(?:css|js)|fonts\/[\w.-]+)$/.test(file))return route.abort();
      return route.fulfill({path:path.join(katex,file)});
    });
    await page.goto('http://localhost/');
    const evidence=[];
    for(const [key,[latex,size,color]] of Object.entries(JSON.parse(fs.readFileSync(config,'utf8')))){
      if(!/^[\w+-]+$/.test(key)||size<48)throw Error('Unsafe formula key or undersized type');
      const bounds=await page.evaluate(async({latex,size,color})=>{
        const box=document.querySelector('#eq');box.style.fontSize=size+'px';box.style.color=color;
        katex.render(latex,box,{displayMode:true,throwOnError:true,strict:'error',trust:false});
        await document.fonts.ready;const r=box.getBoundingClientRect();
        return {width:r.width,height:r.height};
      },{latex,size,color});
      if(bounds.width>916||bounds.height>550)throw Error('Reflow formula '+key+': '+JSON.stringify(bounds));
      await page.locator('#eq').screenshot({path:path.join(out,key+'.png'),omitBackground:true});
      evidence.push({key,latex,fontSize:size,...bounds});
    }
    fs.writeFileSync(path.join(out,'notation-evidence.json'),JSON.stringify(evidence,null,2)+'\n');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
"""


def prepare_latex(root):
    """Unpublished-preview fallback when the installed Chromium is unavailable.

    Only existing TeX files/fonts are used. A missing compiled format is built
    inside the output directory, with no package downloads or global changes.
    """
    import fitz
    work = root / "math"
    runtime = work / "tex-runtime"
    runtime.mkdir(exist_ok=True)
    env = dict(os.environ, TEXMF="{/usr/share/texlive/texmf-dist,/usr/share/texmf,/etc/texmf}",
               TEXFORMATS=str(runtime), TEXMFVAR=str(runtime), MKTEXPK="0")
    if not (runtime / "pdflatex.fmt").exists():
        with (runtime / "format-build.log").open("w") as log:
            subprocess.run(["pdftex", "-ini", "-interaction=nonstopmode", "-halt-on-error",
                            "-jobname=pdflatex", "-progname=pdflatex", "-etex", "pdflatex.ini"],
                           cwd=runtime, env=env, stdout=log, stderr=log, check=True)
    evidence = []
    for key, (latex, size, color) in FORMULAS.items():
        source = (r"\RequirePackage{fix-cm}" "\n"
                  r"\documentclass[border=12bp]{standalone}" "\n"
                  r"\usepackage{amsmath,amssymb,xcolor}" "\n"
                  r"\pdfmapfile{+cm.map}" "\n"
                  r"\begin{document}" "\n"
                  + rf"\fontsize{{{size}bp}}{{{size*1.3}bp}}\selectfont\color[HTML]{{{color[1:]}}}"
                  + "\n" + r"\setlength{\arraycolsep}{0.3em}"
                  + "\n" + r"$\displaystyle " + latex + "$\n"
                  + r"\end{document}" + "\n")
        (runtime / (key + ".tex")).write_text(source)
        with (runtime / (key + "-build.log")).open("w") as log:
            subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", key + ".tex"],
                           cwd=runtime, env=env, stdout=log, stderr=log, check=True)
        with fitz.open(runtime / (key + ".pdf")) as doc:
            page = doc[0]
            if page.rect.width > 916 or page.rect.height > 550 or size < 48:
                raise ValueError("Reflow this formula at a readable size: " + key)
            # 72 PDF points per inch at 72 dpi preserve the native source sizes.
            page.get_pixmap(alpha=True).save(work / (key + ".png"))
            evidence.append({"key": key, "latex": latex, "fontSize": size,
                             "width": page.rect.width, "height": page.rect.height,
                             "renderer": "local pdflatex + PyMuPDF; unpublished preview fallback"})
    (work / "notation-evidence.json").write_text(json.dumps(evidence, indent=2) + "\n")


def exact_math_check():
    """Compute every displayed result from the canonical matrix, using integers."""
    labs = Path(__file__).parents[2] / "development/g12/web/labs.js"
    source = re.search(r"const base\s*=\s*(\[\s*\[[^;]+);", labs.read_text())
    if not source or json.loads(source.group(1)) != [list(row) for row in MATRIX]:
        raise ValueError("The canonical lab-0 matrix changed; review this preview first")
    minors = [[MATRIX[1-i][1-j] for j in range(2)] for i in range(2)]
    cofactors = [[(-1) ** (i+j) * minors[i][j] for j in range(2)] for i in range(2)]
    adjoint = [list(row) for row in zip(*cofactors)]
    determinant = MATRIX[0][0]*MATRIX[1][1]-MATRIX[0][1]*MATRIX[1][0]
    multiply = lambda a, b: [[sum(a[i][k]*b[k][j] for k in range(2))
                             for j in range(2)] for i in range(2)]
    identity = [[determinant if i == j else 0 for j in range(2)] for i in range(2)]
    assert minors == [[4, 3], [1, 2]]
    assert cofactors == [[4, -3], [-1, 2]]
    assert adjoint == [[4, -1], [-3, 2]]
    assert determinant == 5
    assert multiply(MATRIX, adjoint) == multiply(adjoint, MATRIX) == identity
    return {"matrix": MATRIX, "minors": minors, "cofactors": cofactors,
            "adjoint": adjoint, "determinant": determinant, "product": identity,
            "source": str(labs.relative_to(Path(__file__).parents[2])),
            "sourceSha256": sha256(labs), "illustration": "original Triggle, not a textbook exercise"}


@lru_cache(maxsize=None)
def font(size, bold=False):
    if size < 48:
        raise ValueError("Preview text must be at least 48 source pixels")
    return ImageFont.truetype(BOLD if bold else FONT, size)


def text(draw, value, position, size=50, fill=WHITE, bold=False, anchor="mm"):
    if draw.textlength(value, font=font(size, bold)) > 936:
        raise ValueError("Reflow this label: " + value)
    draw.text(position, value, font=font(size, bold), fill=fill, anchor=anchor)


def formula(image, assets, key, position, color=None, opacity=1):
    tile = assets[key]
    if color is not None or opacity < 1:
        alpha = tile.getchannel("A").point(lambda value: round(value*opacity))
        tile = Image.new("RGBA", tile.size, color or WHITE)
        tile.putalpha(alpha)
    image.paste(tile, (round(position[0]-tile.width/2), round(position[1]-tile.height/2)), tile)


def brackets(draw):
    for x, direction in ((270, 1), (810, -1)):
        draw.line([(x+30*direction, 660), (x, 660), (x, 1140), (x+30*direction, 1140)],
                  fill=WHITE, width=7, joint="curve")


POSITIONS = ((410, 770), (670, 770), (410, 1030), (670, 1030))


def transpose_positions(progress):
    """Park one glyph before swapping, so full labels never cross each other."""
    smooth = lambda t: t*t*(3-2*t)
    if progress < .2:
        u = smooth(progress/.2)
        return (670+250*u, 770+130*u), POSITIONS[2]
    if progress < .6:
        u = smooth((progress-.2)/.4)
        return (920, 900), (410+260*u, 1030-260*u)
    u = smooth((progress-.6)/.4)
    v = 1-u
    # The lower arc clears the fixed diagonal entry at (670, 1030).
    return (920*v**3+3*920*v*v*u+3*410*v*u*u+410*u**3,
            900*v**3+3*1260*v*v*u+3*1260*v*u*u+1030*u**3), POSITIONS[1]


def check_transpose_bounds(assets):
    def bounds(key, position):
        tile = assets[key]
        left, top, right, bottom = tile.getchannel("A").getbbox()
        x, y = round(position[0]-tile.width/2), round(position[1]-tile.height/2)
        return x+left, y+top, x+right, y+bottom
    for frame in range(6*FPS+1):
        gold, blue = transpose_positions(frame/(6*FPS))
        rectangles = [bounds("value_4", POSITIONS[0]), bounds("value_2", POSITIONS[3]),
                      bounds("value_-3", gold), bounds("value_-1", blue)]
        for index, a in enumerate(rectangles):
            assert a[0] >= 54 and a[2] <= 1026 and a[1] > 630 and a[3] < 1310
            for b in rectangles[index+1:]:
                assert a[2] <= b[0] or b[2] <= a[0] or a[3] <= b[1] or b[3] <= a[1], \
                    f"Transpose glyph collision at frame {frame}"
    return {"checkedFrames": 6*FPS+1, "fullGlyphBoundsClear": True}


def artwork(beat, stage, progress, _paths, *, assets):
    image = Image.new("RGB", (WIDTH, HEIGHT), BG)
    draw = ImageDraw.Draw(image)
    _, _, title, subtitle, _ = SCENES[beat]
    text(draw, "PRISM · GRADE 12 · CHAPTER 1", (540, 247), 48, MUTED)
    # Long headings keep their type size; two lines fit the same reserved area.
    headings = {3: ("Build the", "cofactor matrix"),
                4: ("Transpose to get", "the adjoint")}.get(beat, (title,))
    for row, line in enumerate(headings):
        text(draw, line, (540, 350+row*80), 66, bold=True)
    text(draw, subtitle, (540, 530), 50, MUTED)
    draw.rounded_rectangle((72, 1310, 1008, 1700), radius=36, fill=PANEL, outline=LINE, width=3)
    p = max(0, min(1, progress))

    if beat in (0, 1):
        text(draw, "Column 1", (410, 607), 48, MUTED)
        text(draw, "Column 2", (670, 607), 48, BLUE)
        if beat == 0:
            draw.rounded_rectangle((310, 680, 770, 860), 24, fill="#3a4027", outline=GOLD, width=4)
            if p > .35:
                draw.rounded_rectangle((575, 675, 765, 1125), 24, outline=BLUE, width=5)
            text(draw, "Row 1", (83, 770), 48, GOLD, anchor="lm")
        brackets(draw)
        formula(image, assets, "a", (130, 910))
        for index, value in enumerate((2, 1, 3, 4)):
            faded = beat == 1 and index != 2
            formula(image, assets, "value_"+str(value), POSITIONS[index],
                    TEAL if index == 2 and beat == 1 else WHITE,
                    1-.78*p if faded else 1)
        if beat == 0:
            draw.ellipse((580, 680, 760, 860), outline=TEAL, width=6)
            formula(image, assets, "entry", (540, 1470))
            text(draw, "Row 1 · Column 2", (540, 1625), 52, MUTED)
        else:
            draw.line((310, 770, 310+460*p, 770), fill=GOLD, width=7)
            draw.line((670, 675, 670, 675+450*p), fill=BLUE, width=7)
            draw.ellipse((315, 935, 505, 1125), outline=TEAL, width=6)
            formula(image, assets, "minor", (540, 1470))
            text(draw, "The remaining determinant", (540, 1625), 50, MUTED)
    elif beat == 2:
        text(draw, "Cofactor signs", (540, 607), 52, MUTED)
        brackets(draw)
        draw.rounded_rectangle((575, 675, 765, 865), 24, fill="#3a4027", outline=GOLD, width=6)
        for value, pos in zip(("+", "-", "-", "+"), POSITIONS):
            formula(image, assets, "value_"+value, pos, GOLD if pos == POSITIONS[1] else WHITE)
        formula(image, assets, "cofactor", (540, 1505))
    elif beat == 3:
        text(draw, "C is the cofactor matrix", (540, 607), 50, MUTED)
        brackets(draw)
        formula(image, assets, "c", (130, 910))
        count = min(4, 1+math.floor(p*4))
        for index, (value, pos) in enumerate(zip((4, -3, -1, 2), POSITIONS)):
            if index < count:
                formula(image, assets, "value_"+str(value), pos,
                        GOLD if index == 1 else BLUE if index == 2 else TEAL)
        formula(image, assets, "rule", (540, 1460))
        text(draw, "Keep the same entry positions.", (540, 1625), 48, MUTED)
    elif beat == 4:
        text(draw, "Cofactors → adjoint", (540, 607), 52, MUTED)
        brackets(draw)
        draw.line((325, 685, 755, 1115), fill=LINE, width=3)
        formula(image, assets, "value_4", POSITIONS[0], TEAL)
        formula(image, assets, "value_2", POSITIONS[3], TEAL)
        gold, blue = transpose_positions(p)
        formula(image, assets, "value_-3", gold, GOLD)
        formula(image, assets, "value_-1", blue, BLUE)
        formula(image, assets, "transpose", (540, 1460))
        text(draw, "Exchange the off-diagonal entries.", (540, 1625), 48, MUTED)
    else:
        formula(image, assets, "pair", (540, 770))
        formula(image, assets, "product", (540, 1080))
        formula(image, assets, "identity", (540, 1435))
        formula(image, assets, "determinant", (540, 1610))

    # Draw this last, on every frame, with no transition or encoder header fade.
    draw.rounded_rectangle((54, 34, 1026, 192), 26, fill="#3a3322", outline=GOLD, width=4)
    text(draw, "VISUAL PREVIEW —", (540, 82), 50, GOLD, True)
    text(draw, "NARRATION PENDING", (540, 145), 50, GOLD, True)
    for step in range(6):
        x = 72+step*158
        draw.rounded_rectangle((x, 1775, x+140, 1787), 6, fill=TEAL if step <= beat else LINE)
    text(draw, f"{beat+1} / 6 · Visual sequence", (540, 1840), 48, MUTED)
    return image


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    parser.add_argument("--math-renderer", choices=("latex", "katex"), default="latex",
                        help="Use installed TeX for this preview, or offline KaTeX when Chromium is available")
    args = parser.parse_args()
    root = args.directory.resolve()
    repo = Path(__file__).parents[2].resolve()
    if root == repo or repo in root.parents:
        raise ValueError("Keep preview media and intermediate files outside the repository")
    for name in ("math", "evidence", "frames"):
        (root/name).mkdir(parents=True, exist_ok=True)
    math_check = exact_math_check()
    (root/"evidence/math-check.json").write_text(json.dumps(math_check, indent=2)+"\n")
    config = root/"math/formulas.json"
    config.write_text(json.dumps(FORMULAS, indent=2)+"\n")
    if args.math_renderer == "katex":
        subprocess.run(["node", "-e", RASTER_MATH, str(config), str(root/"math"),
                        str(repo/"site/assets/vendor/katex")], cwd=repo/"site", check=True)
    else:
        prepare_latex(root)
    assets = {key: Image.open(root/"math"/(key+".png")).convert("RGBA") for key in FORMULAS}
    (root/"evidence/transpose-bounds.json").write_text(
        json.dumps(check_transpose_bounds(assets), indent=2)+"\n")
    build = partial(artwork, assets=assets)
    banner_hashes = set()
    for beat in range(6):
        for progress in (0, .5, 1):
            frame = build(beat, 1, progress, ())
            frame.save(root/"frames"/f"scene-{beat+1}-{int(progress*100):03d}.png")
            import hashlib
            banner_hashes.add(hashlib.sha256(frame.crop((54, 34, 1026, 192)).tobytes()).hexdigest())
    assert len(banner_hashes) == 1, "The preview banner must be identical throughout"
    duration = SCENES[-1][1]
    # Existing verify_video requires an AAC stream. Zero PCM supplies silence,
    # never a placeholder voice, music bed, tone, or claimed narration.
    audio = root/"silent-validation-track.wav"
    with wave.open(str(audio), "wb") as wav:
        wav.setparams((1, 2, 48000, 0, "NONE", "not compressed"))
        wav.writeframes(bytes(duration*48000*2))
    beats = [{"videoStart": start, "videoEnd": end,
              "cues": [{"videoTime": start, "animationSeconds": animation}]}
             for start, end, _, _, animation in SCENES]
    target = root/"PRISM_G12_Lab0_Cofactors_VISUAL_PREVIEW.mp4"
    result = render_timed_lesson(root, "g12-ch1-lab-0-visual-preview", audio, target,
                                 beats, [[(), ()] for _ in beats], build,
                                 width=WIDTH, height=HEIGHT, fps=FPS,
                                 fade_header=False, pad_audio=False)
    result.update({"status": "visual preview — narration pending", "publishable": False,
                   "width": WIDTH, "height": HEIGHT, "fps": FPS,
                   "audio": "silent AAC solely for the existing validator",
                   "mathRenderer": args.math_renderer,
                   "timing": "visual review only; no narration alignment",
                   "sourceScope": "2025 EN/TA Vol I PDF 10–11 and 13, printed 2–3 and 5; original Triggle matrix",
                   "bannerSha256": next(iter(banner_hashes))})
    (root/"evidence/preview.json").write_text(json.dumps(result, indent=2)+"\n")


if __name__ == "__main__":
    main()
