# Critical English concept videos

This ranking is for the reviewed learning targets below. Keep production on hold until the paired lesson review closes. No video, narration or audio assets were created.

## Existing Grade 12 media

| Record | Language | Coverage and availability | Captions and transcript |
| --- | --- | --- | --- |
| `triggle-c12-ex4-1-q1-ii-gemini-en`, linked to legacy `c12-4-4-1-2` | English | “All angles where sin x = −1,” 170.17 s, marked ready in the media manifest. R2 returned HTTP 206 with MP4 content. Chromium played the 720 px source and reported 170.17 s. Local fallback hash and WebM checks passed. The maintained Grade 12 reader does not expose that legacy video ID. | Manifest records no Tamil subtitles. No separate English caption or transcript entry was found. |
| Maintained Grade 12 reader concept inventory | English and Tamil | No video-tagged concept route was found in the reader. The legacy sine asset remains the only Grade 12 lesson in the repository’s video manifest. | Existing asset and caption status appear above. |

The legacy sine video covers a trigonometric equation. It partly overlaps the branch lesson at the sine endpoint, but the review includes a reflection and principal range activity. A new inverse-trig video provides less incremental value than the two cases below. [Existing media manifest](../../site/data/video-lessons.json)

## 1. Moving slices on a surface

- **Concept** `g12-ch8-partial-derivative-slices`, Chapter 8, §§8.3, 8.5–8.6.
- **Score 10/10**. Difficulty 3, incremental temporal value 3, curriculum 2, misconception and transfer 2. No exam frequency estimate. The preview already has a labelled adjustable one-dimensional slice. The temporal gain comes from watching the slice plane move across a three-dimensional surface and comparing it with a path that changes both coordinates.
- **Outcome**. Freeze the indicated input, distinguish two directional slices at the same point, and predict which slopes contribute to a change along a path.
- **Storyboard**. (1) Place a dot at `(2,3,12)` on `z=x²y`. (2) Animate the plane `y=3` intersecting the surface. (3) Rotate the view to show the x-slice and tangent slope 12. (4) Hold `x=2` instead and reveal the straight y-slice of slope 4. (5) Trace `x=t, y=t²` and show both increments in the same frame. (6) Freeze before revealing the chain-rule contribution at `t=1`.
- **Equation checks**. On `y=3`, `z=3x²` and `dz/dx=6x=12` at 2. On `x=2`, `z=4y` and `dz/dy=4`. On the new path, `z=t⁴` and at 1 the derivative is 4. By the chain rule it is `2+2·1·1=4` there. The path does not pass through the original marked point at `t=1`. Label the new point separately.
- **Narration**. Ask which input is allowed to move. Explain the plane, trace the tangent, and let the viewer predict the result of freezing the other input. End by allowing both inputs to vary and explaining why both terms then matter.
- **Production**. About 2 min 30 s, medium effort. Reuse colour and mathematical state from the existing slice scene. Add a projected 3D mesh and a text-equivalent cutaway, English WebVTT captions and an English transcript spelling out the held input and every slope. Depends on independent verification of §8.6 wording and the path scene.

## 2. Related rates and a moving right triangle

- **Concept** `g12-ch7-secant-to-tangent`, Chapter 7, §7.2. Label the video for the related-rates objective within that lesson.
- **Score 9/10**. Difficulty 3, incremental temporal value 3, curriculum 2, misconception and transfer 1. No exam frequency estimate. The current lab already demonstrates secant convergence. The video adds an application where time changes two lengths simultaneously and the relation is differentiated before substituting a snapshot.
- **Outcome**. Define time-dependent quantities, differentiate a constraint, and use a snapshot to find the sign and unit of another rate.
- **Storyboard**. (1) Introduce a sliding 5 m ladder in profile. (2) Trace the horizontal and vertical legs as the bottom slides out. (3) Label `x(t)`, `y(t)` and the fixed hypotenuse. (4) Freeze just before the 3–4–5 frame and ask for the sign of the vertical rate. (5) Differentiate the constraint with both chain-rule factors. (6) Substitute that frame and align the vertical arrow with the negative result.
- **Equation checks**. `x²+y²=25` on the physical interval `0<x<5`. At `x=3`, take the positive branch `y=4`. If `dx/dt=2 m/s`, then `2x dx/dt+2y dy/dt=0` gives `dy/dt=−3/2 m/s`. The scene stops before `y=0`, where division by y is undefined.
- **Narration**. Describe the constraint, let the viewer predict the falling rate, and connect the simultaneous motion to the time derivatives. End by distinguishing a negative rate from a negative height.
- **Production**. About 2 min, low-to-medium effort. Reuse the reader's related-rates visual conventions and label treatment. Provide English WebVTT captions and a transcript with signs, units, and the physical domain. Depends on independent verification of the related-rates lesson. It can be produced in parallel with the surface brief after the respective lessons clear review.
