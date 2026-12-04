# Critical English concept videos (V1.2 independent ranking & storyboards)

This ranking expands and independently reviews the Grade 12 critical-video shortlist across all twelve chapters. Keep production on hold until human editorial review of each paired lesson closes. **No video, narration, or audio assets were produced during this mission.**

## Evaluation rubric (10-point educational impact scale)

Each candidate concept was scored on five equal criteria (0–2 points each):
1. **Student difficulty (0–2):** Cognitive load, 3D/temporal abstraction, or multi-step setup difficulty.
2. **Examination relevance (0–2):** Grounded in the verified 5-year (May 2022–March 2026) TN Grade 12 public examination ledger (`docs/exam-intelligence/v3-1/PUBLICATION_CLEARANCE_LEDGER.json`, 270 exam records across 5 official papers).
3. **Foundational importance (0–2):** Role as a conceptual gateway for multiple exercises and later calculus/algebra topics.
4. **Common misconceptions (0–2):** Prevalence of documented student sign, domain, orientation, or geometric errors.
5. **Animated visual gain (0–2):** Genuine pedagogical value added by continuous motion or 3D projection **beyond** what the reader's 18 interactive 2D SVG labs already convey.

**Selection threshold:** Only concepts scoring **≥ 8/10** are recommended below. Concepts scoring ≤ 7/10 are explicitly deferred because interactive labs or existing media already address them effectively.

## Existing Grade 12 media (no duplication)

| Record | Language | Coverage and availability | Captions and transcript |
| --- | --- | --- | --- |
| `triggle-c12-ex4-1-q1-ii-gemini-en`, linked to legacy `c12-4-4-1-2` | English | “All angles where sin x = −1,” 170.17 s, marked ready in `site/data/video-lessons.json`. R2 returned HTTP 206 with MP4 content; Chromium played 720 px source cleanly; local fallback hash and WebM checks passed. | Manifest records no Tamil subtitles and no separate English caption or transcript file yet. |
| Maintained Grade 12 reader concept inventory | English and Tamil | No video-tagged concept route is exposed in the reader yet. The legacy sine asset remains the sole Grade 12 video in the manifest. | Preserve existing asset untouched; do not duplicate inverse-sine endpoint coverage. |

## Ranked shortlist (all ≥ 8/10, SymPy equation-verified)

| Rank | Concept | Route / ID | Ch. | 5-Yr Exam Freq. (Ch.) | Diff | Exam | Found | Misc | Visual | **Total** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **1** | Moving slices on a 3D surface & multivariable chain rule | `#concept/g12-ch8-partial-derivative-slices` | 8 | 16 records | 2 | 2 | 2 | 2 | 2 | **10/10** |
| **2** | 3D lines, planes, skew distances & line–plane sine angle | `#concept/g12-ch6-lines-planes-and-reflection` | 6 | 28 records (#2) | 2 | 2 | 2 | 2 | 2 | **10/10** |
| **3** | Related rates & simultaneous moving right-triangle constraints | `#concept/g12-ch7-secant-to-tangent` | 7 | 31 records (#1) | 2 | 2 | 2 | 1 | 2 | **9/10** |
| **4** | Signed area & 3D washer/disc revolution solids | `#concept/g12-ch9-area-between-curves-and-volume` | 9 | 24 records | 2 | 2 | 2 | 1 | 2 | **9/10** |
| **5** | Rouché–Capelli rank geometry & 3-plane linear systems | `#lab-7` / `#workshop/7` | 1 | 25 records | 2 | 2 | 2 | 1 | 2 | **9/10** |
| **6** | De Moivre’s theorem & $n$-th roots spinning on the unit circle | `#complex-lab-8` | 2 | 26 records (#3) | 1 | 2 | 2 | 1 | 2 | **8/10** |
| **7** | Conic eccentricity transition & reflective focus rays | `#concept/g12-ch5-ellipse-hyperbola-parameters` | 5 | 24 records | 1 | 2 | 2 | 1 | 2 | **8/10** |

---

### 1. Moving slices on a 3D surface & multivariable chain rule (10/10)
- **Concept:** `g12-ch8-partial-derivative-slices`, Chapter 8, §§8.3, 8.5–8.6.
- **Why animation wins:** The review lab provides a labelled 2D slice slider, but watching a cutting plane sweep across a 3D surface $z = x^2 y$ and comparing it with a curved path changing both coordinates simultaneously resolves the classic "why do both partial terms add in the chain rule?" bottleneck.
- **Outcome:** Freeze the held variable, distinguish the two directional tangent slopes at the same point, and predict both chain-rule terms along a parametric curve.
- **Storyboard:** (1) Plot $(2,3,12)$ on the 3D surface $z = x^2 y$. (2) Slide the plane $y = 3$ into the surface to highlight the parabola $z = 3x^2$. (3) Rotate to profile view showing tangent slope $12$. (4) Switch to plane $x = 2$, revealing the straight line $z = 4y$ of slope $4$. (5) Trace the path $x = t, y = t^2$ passing through $(1,1,1)$ at $t = 1$, animating simultaneous $\Delta x$ and $\Delta y$ steps. (6) Freeze before revealing $\frac{dz}{dt} = f_x \frac{dx}{dt} + f_y \frac{dy}{dt} = 4$.
- **SymPy-verified equation checks:** On $y = 3$, $z = 3x^2 \implies \frac{\partial z}{\partial x}\big|_{(2,3)} = 12$. On $x = 2$, $z = 4y \implies \frac{\partial z}{\partial y}\big|_{(2,3)} = 4$. Along $(t, t^2)$, $z = t^4 \implies \frac{dz}{dt}\big|_{t=1} = 4$, matching $2(1)(1)(1) + (1)^2(2\cdot 1) = 4$. Clearly label $(1,1,1)$ separately from $(2,3,12)$.
- **Narration & captions:** ~2 min 30 s. Ask which input is allowed to move before each cut; provide English WebVTT captions and full plain-text transcript naming every held coordinate and slope.

### 2. 3D lines, planes, skew distances & line–plane sine angle (10/10)
- **Concept:** `g12-ch6-lines-planes-and-reflection`, Chapter 6, §§6.7–6.8 (28 exam records over 5 years — #2 highest-frequency chapter).
- **Why animation wins:** Students routinely confuse skew lines with parallel lines and use $\cos\theta$ instead of $\sin\theta$ for the acute angle between a line and a plane because static 2D textbook sketches collapse depth. A slow 3D camera orbit makes the common perpendicular segment and the complementary angle to the plane normal $\mathbf{n}$ unmistakable.
- **Outcome:** Distinguish intersecting, parallel, and skew lines in $\mathbb{R}^3$; project a connecting vector onto $\mathbf{v}_1 \times \mathbf{v}_2$ for skew distance; and explain why the line–plane angle uses $\sin\theta = \frac{|\mathbf{v}\cdot\mathbf{n}|}{|\mathbf{v}||\mathbf{n}|}$.
- **Storyboard:** (1) Show two non-parallel lines $\mathbf{r}_1 = s(1,0,0)$ and $\mathbf{r}_2 = (0,0,3) + u(0,1,0)$ from top-down view (they look like they cross!). (2) Orbit camera 70° to expose the vertical gap of height 3 along $\mathbf{v}_1 \times \mathbf{v}_2 = (0,0,1)$. (3) Project any slant bridge $\mathbf{a}_2 - \mathbf{a}_1$ onto the unit normal to isolate the shortest distance $d = 3$. (4) Introduce plane $z = 0$ with normal $\mathbf{n} = (0,0,1)$ and line $\mathbf{r} = t(1,0,1)$. (5) Highlight the right triangle between $\mathbf{v}$, $\mathbf{n}$, and the plane shadow, showing $\theta = \frac{\pi}{2} - \phi$ so $\sin\theta = \cos\phi = \frac{1}{\sqrt{2}} \implies \theta = \frac{\pi}{4}$.
- **SymPy-verified equation checks:** $|\mathbf{a}_{12}\cdot(\mathbf{v}_1\times\mathbf{v}_2)| / |\mathbf{v}_1\times\mathbf{v}_2| = 3/1 = 3$; $\sin\theta = |(1,0,1)\cdot(0,0,1)|/(\sqrt{2}\cdot 1) = \frac{1}{\sqrt{2}} \implies \theta = \frac{\pi}{4}$.
- **Narration & captions:** ~2 min 45 s. Include English WebVTT captions, explicit spoken vector components, and a high-contrast static cutaway transcript for screen-reader users.

### 3. Related rates & simultaneous moving right-triangle constraints (9/10)
- **Concept:** `g12-ch7-secant-to-tangent`, Chapter 7, §7.2 (31 exam records over 5 years — #1 highest-frequency chapter).
- **Why animation wins:** The interactive lab shows secant-to-tangent slope convergence, whereas related rates require distinguishing a *dynamic constraint* from a *single frozen snapshot*. Animating a sliding 5 m ladder exposes why substituting $x = 3$ before differentiating destroys the derivative.
- **Outcome:** Differentiate a time-dependent geometric constraint using the chain rule, substitute the snapshot afterward, and interpret negative rates versus positive lengths.
- **Storyboard:** (1) Show a 5 m ladder sliding smoothly away from a vertical wall. (2) Label $x(t)$, $y(t)$, and constant hypotenuse $5$. (3) Freeze at the 3–4–5 triangle and ask viewers whether $\frac{dy}{dt}$ is positive or negative. (4) Differentiate $x^2 + y^2 = 25$ into $2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0$. (5) Substitute $x = 3, y = 4, \frac{dx}{dt} = 2\text{ m/s}$ and align the downward velocity arrow with $\frac{dy}{dt} = -\frac{3}{2}\text{ m/s}$. (6) Stop before $y = 0$ to note the physical domain $0 < x < 5$.
- **SymPy-verified equation checks:** $x^2 + y^2 = 25$ on $0 < x < 5$; at $(3,4)$ with $\frac{dx}{dt} = 2$, $\frac{dy}{dt} = -\frac{3\cdot 2}{4} = -\frac{3}{2}\text{ m/s}$.
- **Narration & captions:** ~2 min. English WebVTT captions + transcript naming every sign, unit, and domain boundary.

### 4. Signed area & 3D washer/disc revolution solids (9/10)
- **Concept:** `g12-ch9-area-between-curves-and-volume`, Chapter 9, §§9.8–9.9 (24 exam records over 5 years).
- **Why animation wins:** The single most frequent Chapter 9 exam error is writing $\pi\int(R - r)^2\,dx$ instead of $\pi\int(R^2 - r^2)\,dx$. Sweeping a single vertical strip $360^\circ$ around the $x$-axis to carve a hollow washer physically demonstrates "outer disc minus inner hole."
- **Outcome:** Choose vertical vs horizontal strips cleanly, set exact intersection limits, and build washer integrals $\pi\int(R^2 - r^2)\,dx$ without collapsing the squares.
- **Storyboard:** (1) Shade the lens between $y = x$ and $y = x^2$ on $[0,1]$. (2) Pull out one vertical strip at $x$ with outer radius $R = x$ and inner radius $r = x^2$. (3) Revolve that strip $360^\circ$ around the $x$-axis to form a glowing washer; contrast its cross-section $\pi(R^2 - r^2)$ against the incorrect small disc $\pi(R - r)^2$. (4) Stack washers across $[0,1]$ to form the full hollow bowl. (5) Evaluate $V = \pi\int_0^1 (x^2 - x^4)\,dx = \frac{2\pi}{15}$.
- **SymPy-verified equation checks:** $\pi\int_0^1 (x^2 - x^4)\,dx = \pi\left(\frac{1}{3} - \frac{1}{5}\right) = \frac{2\pi}{15}$ (whereas incorrect $\pi\int_0^1 (x - x^2)^2\,dx = \frac{\pi}{30}$, off by a factor of 4!).
- **Narration & captions:** ~2 min 30 s. Emphasize outer-minus-inner disc subtraction; full English WebVTT captions + transcript.

### 5. Rouché–Capelli rank geometry & 3-plane linear systems (9/10)
- **Concept:** `lab-7` / `workshop/7`, Chapter 1, §§1.4–1.5 (25 exam records over 5 years; recurring 5-mark exam topic).
- **Why animation wins:** Students memorize the three rank cases ($\rho(A) = \rho([A\mid B]) = 3$, $= 2$, or $\rho(A) < \rho([A\mid B])$) as abstract algebra without seeing *why* a single changed right-hand side constant shifts a plane out of a shared intersection line into a hollow triangular prism (no solution).
- **Outcome:** Connect row-echelon zero rows $[0\ 0\ 0 \mid b]$ directly to 3D plane geometry and count free parameters $n - \rho(A)$.
- **Storyboard:** (1) Display two intersecting planes $x + y + z = 3$ and $x - y + z = 1$ meeting along a glowing line. (2) Bring in third plane $2x + 2z = 4$ containing that exact line ($\rho(A) = \rho([A\mid B]) = 2$, $3 - 2 = 1$ free parameter). (3) Slide the constant smoothly from $4 \to 5$, detaching the third plane parallel to the line to form an empty prism ($\rho(A) = 2 < \rho([A\mid B]) = 3$, row $[0\ 0\ 0 \mid 1]$, inconsistent). (4) Tilt the third plane slightly to pierce the line at one unique point ($\rho = 3$, unique solution).
- **SymPy-verified equation checks:** $A = \begin{bmatrix}1&1&1\\1&-1&1\\2&0&2\end{bmatrix}$ has $\operatorname{rank}(A) = 2$; $[A\mid(3,1,4)^T]$ has rank 2 (consistent, 1 free parameter); $[A\mid(3,1,5)^T]$ has rank 3 (inconsistent).
- **Narration & captions:** ~2 min 30 s. Synchronize echelon row highlights with 3D plane motion; English WebVTT captions + transcript.

### 6. De Moivre’s theorem & $n$-th roots spinning on the unit circle (8/10)
- **Concept:** `complex-lab-8`, Chapter 2, §2.8 (26 exam records over 5 years — #3 highest-frequency chapter).
- **Why animation wins:** Continuously winding a complex vector's angle $n$ times around the Argand origin visually unifies $(r\operatorname{cis}\theta)^n = r^n\operatorname{cis}(n\theta)$ with why the $n$-th roots of unity divide $2\pi$ into a symmetric regular $n$-gon whose vector sum cancels to $0$.
- **Outcome:** Convert $a + ib$ to polar form before applying powers/roots, compute all $n$ distinct angles $\frac{\theta + 2\pi k}{n}$, and verify regular-polygon symmetry.
- **Storyboard:** (1) Plot $z = 1 + i = \sqrt{2}\operatorname{cis}\frac{\pi}{4}$. (2) Animate multiplication by $z$ step-by-step ($z \to z^2 \to z^3 \to z^4$), showing modulus scaling by $\sqrt{2}$ and angle advancing by $\frac{\pi}{4}$ each step to land at $-4 = 4\operatorname{cis}\pi$. (3) Reverse the process on the unit circle for $z^6 = 1$: unwind $2\pi k$ by dividing by 6 to place all 6 vertices spaced by $\frac{\pi}{3}$. (4) Translate the 6 vectors head-to-tail into a closed regular hexagon returning to $0$.
- **SymPy-verified equation checks:** $(1+i)^4 = -4$; $\Delta\theta = \frac{2\pi}{6} = \frac{\pi}{3}$; $\sum_{k=0}^{5} e^{i\pi k/3} = 0$.
- **Narration & captions:** ~2 min 15 s. English WebVTT captions + transcript noting principal argument wrap in $(-\pi, \pi]$.

### 7. Conic eccentricity transition & reflective focus rays (8/10)
- **Concept:** `g12-ch5-ellipse-hyperbola-parameters` (paired with `g12-ch5-focus-and-directrix`), Chapter 5, §§5.2–5.7 (24 exam records over 5 years).
- **Why animation wins:** Students treat circles, ellipses, parabolas, and hyperbolas as four unrelated algebraic formulas. Continuously morphing $e$ from $0 \to 0.8 \to 1 \to 1.67$ while launching light/sound rays from the focus reveals both the unified ratio $PF/PM = e$ and why parabolic dishes, whispering galleries, and hyperbolic towers work (§5.7).
- **Outcome:** Predict conic type from $e$, recall the focal sign change ($c^2 = a^2 - b^2$ vs $c^2 = a^2 + b^2$), and translate real-life reflective word problems into standard vertex/focus coordinates.
- **Storyboard:** (1) Fix focus $F$ and directrix $D$; smoothly dial $e$ from $0.8$ (ellipse $x^2/25 + y^2/9 = 1$, foci $(\pm 4,0)$) through $e = 1$ (parabola $y^2 = 12x$, focus $(3,0)$) to $e = 5/3$ (hyperbola $x^2/9 - y^2/16 = 1$, foci $(\pm 5,0)$). (2) Fire animated rays from $F$ inside the ellipse to bounce into the second focus $F'$. (3) Open the curve to the parabola so rays reflect parallel to the axis (headlight/satellite dish).
- **SymPy-verified equation checks:** Ellipse $a=5, b=3 \implies c = \sqrt{25-9} = 4, e = \frac{4}{5} < 1$; parabola $4a=12 \implies F=(3,0)$; hyperbola $a=3, b=4 \implies c = \sqrt{9+16} = 5, e = \frac{5}{3} > 1$.
- **Narration & captions:** ~2 min 15 s. English WebVTT captions + transcript naming each conic equation and focal invariant.

---

## Concepts evaluated below 8/10 (not recommended for video production)

| Concept | Ch. | Score | Rationale for deferring video production |
| --- | --- | --- | --- |
| `g12-ch4-principal-inverse-branches` | 4 | 7/10 | Partly overlaps existing ready English video `triggle-c12-ex4-1-q1-ii-gemini-en` (`sin x = −1`); interactive branch & reciprocal labs already handle domain folding clearly. |
| `g12-ch10-first-order-ode-methods` | 10 | 7/10 | Slope-field and Newton-cooling interactive scenes already provide direct 2D manipulation of equilibrium trajectories and ambient limits. |
| `g12-ch11-bernoulli-and-binomial` | 11 | 7/10 | Interactive Binomial PMF + seeded observed-frequency scene already visualizes trials, mean, and variance cleanly. |
| `g12-ch3-polynomial-roots` | 3 | 7/10 | Interactive multiplicity touch-vs-cross scene already conveys even/odd root geometry directly. |
| `g12-ch12-truth-tables-and-equivalence` | 12 | 6/10 | Discrete Boolean toggles and truth-table row inspection are better learned interactively than via linear video. |
