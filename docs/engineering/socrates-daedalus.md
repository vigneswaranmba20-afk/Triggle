# DAEDALUS V1 — deterministic mathematical figure drafts

DAEDALUS generates a standalone SVG from a structured mathematical
specification. It does not interpret textbook scans or invent geometry,
modify existing figures, or approve a figure for release.

## Author workflow

    python development/g12/test_socrates_daedalus.py
    python development/g12/socrates_daedalus.py /tmp/spec.json /tmp/draft.svg

Example specification (absolute cosine over [0, pi], shaded to the x-axis):

    {
      "bounds": [-0.4, 3.6, -0.3, 1.4],
      "axes": true,
      "shapes": [
        {"kind":"curve","function":"abs_cos","domain":[0,3.141592653589793],"baseline":0}
      ],
      "labels": [
        {"at":[0,1],"text":"1"},
        {"at":[1.5707963267948966,0],"text":"π/2"},
        {"at":[3.141592653589793,0],"text":"π"}
      ]
    }

Supported shapes are segments (a and b), nondegenerate triangles (three
points), circles (center and radius), and bounded curves. Curve functions
are absolute cosine and polynomials of degree at most three (coefficients
in ascending power order). Curves are sampled on their domain and include
supported critical points. All geometry uses a common equal-scale coordinate
transform, so circles remain circles and lengths/angles are represented
consistently. Optional baseline shading must remain on one side of the
baseline; split crossing regions into separately specified intervals.
There is no symbolic input evaluator. Unsupported functions and geometry
outside the declared bounds fail rather than producing a guessed plot.

Label placement searches eight positions and rejects conservative estimated
label boxes that collide with other labels, anchor markers, or represented
geometry segments. Text measurement is approximate; circles are sampled
for collision checks. This is not a guarantee of pixel-perfect font layout.
Authors must review at mobile size, validate labels, axes, units, exact
source fidelity and mathematical geometry, and provide appropriate bilingual
caption/alt text before integrating an approved SVG through the existing
figure workflow. General conics, 3D vectors, arbitrary piecewise curves,
automatic textbook figure extraction and full visual regression are not
included in V1. The tool is opt-in, not connected automatically to SOCRATES.

## Validation and rollout

Five local unit tests passed, including normalized absolute-cosine plot
coordinates, shading, polynomial extrema, equal-scale triangle/circle
geometry, label placement/escaping and rejection of unsupported or invalid
geometry. The illustrative absolute-cosine draft rendered successfully at
360 px using CairoSVG. One local synthetic generation loop produced 100
SVG strings in approximately 103 ms (excluding SVG rendering, agent
authoring, source review, file I/O and CI). These measurements are not an
end-to-end speedup claim.

No existing figure, question, reader, CI policy or release gate is changed.
Before rollout, benchmark against representative source-backed questions,
perform independent mathematical and actual Chromium/WebKit visual review
in both languages, and pass the existing mandatory hosted quality gates.
