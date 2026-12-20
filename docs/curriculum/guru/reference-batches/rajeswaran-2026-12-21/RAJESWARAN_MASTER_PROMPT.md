# PROJECT GURU / SAMACHEERMATHS
## Codex implementation assignment — Rajeswaran’s workings
### Class 12 · Chapter 2: Complex Numbers · Exercises 2.6–2.7 and associated examples

**Academic source:** Rajeswaran’s teaching instructions and supplied workings.  
**Assignment:** Implement the specified solution-method changes, verify them, and deploy through the project’s existing authorised workflow. Do not stop at a proposed plan or a review document.  
**Batch:** This conversation’s corrections only: **10 exercise-question targets + 9 worked-example targets = 19 parent-level targets**. This is not a count of all historical PROJECT GURU corrections or of independently verified website defects.

## 1. Source status and attribution

Preserve Rajeswaran’s mathematical approach, teaching sequence, terminology and grouping. Do not replace a valid prescribed method with a shorter method merely because you prefer it.

The teacher’s typed instructions are available in the conversation. Earlier assistant-written transcriptions of photographed solutions are also available. **The 15 original JPG files were not accessible when this handoff was compiled and have not been visually reverified for this compilation.** Their exact original filenames and conversation associations are listed in `SOURCE_INDEX.md`. They are not included in this bundle. Complete statements of Examples 2.18–2.21 and 2.23–2.27 were not supplied in the accessible conversation text.

Consequently:

- Treat the equations in Section 5 as **working transcriptions from the earlier conversation**, not newly verified transcriptions of the photographs. Cross-check question wording, coefficients, signs, assumptions and subdivision labels against available original photographs, the matching textbook edition, or authoritative question material already in the repository before changing content.
- The teacher’s explicit, latest instruction determines the intended method. Authoritative question material determines the question statement. Independent mathematical verification determines validity. An earlier assistant answer is not an authority when it conflicts with any of these.
- The validation notes below are mathematical safeguards added during compilation. Do not attribute them to the teacher as statements he explicitly made. In particular, do not repeat earlier claims that the photographs contained particular mistakes unless you inspect and establish those mistakes yourself.
- Inspect the current implementation before recording an “existing solution” or an existing defect. Neither has been established by this handoff.
- If a source remains unavailable, complete independently verifiable work, identify the exact blocked target, and do not invent question text, assumptions or example-to-method mappings. Do not claim full completion while a target remains unresolved.

Keep attribution to Rajeswaran in implementation records and the change summary. Do not add a new public-facing author banner or alter existing credits without a separate requirement.

## 2. Scope and correction register

Use the following stable IDs. Subdivisions and alternative methods remain children of the original question; they must not become extra questions.

| ID | Target | Required change |
|---|---|---|
| R-26-Q02 | Exercise 2.6, Question 2 | Conjugate method; calculate only the required imaginary part. |
| R-26-Q03 | Exercise 2.6, Question 3(i)–(iv) | Explicit substitution and direct Cartesian conversion. |
| R-26-Q04 | Exercise 2.6, Question 4(i)–(iii) | Identify circles directly from \(|z-z_0|=r\). |
| R-26-Q05 | Exercise 2.6, Question 5 | Explicit Cartesian-conversion sequence; (i) is transcribed, other subdivisions require retrieval. |
| R-26-E218 | Example 2.18 | Apply the relevant Exercise 2.6 teaching method after inspecting the actual example. |
| R-26-E219 | Example 2.19 | Same applicability requirement. |
| R-26-E220 | Example 2.20 | Same applicability requirement. |
| R-26-E221 | Example 2.21 | Same applicability requirement. |
| R-27-Q01-IV | Exercise 2.7, Question 1(iv) | Reciprocal as conjugate, negative-angle conversion, then polar multiplication. |
| R-27-Q02-II | Exercise 2.7, Question 2(ii) | Negative-angle conversion, then the polar division formula. |
| R-27-Q03 | Exercise 2.7, Question 3(i)–(ii) | Modulus-of-product proof and argument-of-product proof, with correct branch conditions. |
| R-27-Q04 | Exercise 2.7, Question 4 | Retain both the trigonometric and exponential methods under one question. |
| R-27-Q05 | Exercise 2.7, Question 5(i)–(ii) | One combined proof using the cubic identity and De Moivre’s theorem. |
| R-27-Q06 | Exercise 2.7, Question 6 | Substitute, conjugate, separate real/imaginary parts, apply the argument condition. |
| R-27-E223 | Example 2.23 | Apply the relevant Exercise 2.7 teaching method after inspecting the actual example. |
| R-27-E224 | Example 2.24 | Same applicability requirement. |
| R-27-E225 | Example 2.25 | Same applicability requirement. |
| R-27-E226 | Example 2.26 | Same applicability requirement. |
| R-27-E227 | Example 2.27 | Same applicability requirement. |

**Deduplication:** The teacher’s spoken reference to “Exercise 2.1, sixth sum” was resolved in the conversation as **Exercise 2.7, Question 6**. Treat the repeated instruction as confirmation of the same correction, not a second target.

**Scope exclusions:** Do not add Example 2.22, new corrections to other subdivisions of Exercise 2.7 Questions 1 or 2, Exercise 2.8, the Chapter 1 MCQ task, or other historical tasks to this batch. Preserve existing corrections elsewhere. Do not restore the removed public-exam section, collect examination papers, redesign the entire site, or make unrelated infrastructure changes.

For every target, maintain: class; chapter; exercise/example; question/subdivision; actual current source path and existing solution; identified difference; proposed correction; mathematical justification; teacher-instruction status; source-verification status; implementation status; test evidence; deployment evidence. The supplied manifest starts with current-source fields unset. Populate them from inspection rather than inference.

**Approval distinction:** The teacher has requested these methods. That is not evidence that he reviewed the final implementation, unseen worked-example adaptations, every added explanation, or a deployment. Record those states separately.

## 3. Common teaching and presentation rules

1. Retain the prescribed sequence and essential intermediate equations. Avoid both missing logical steps and unnecessary computation. Where needed, explicitly introduce \(z=x+iy\), with real \(x,y\), before substitution.
2. State the relevant formula before applying it. Explain unfamiliar notation in Detailed Mode. Use **LHS** and **RHS**, not “L” and “R” as abbreviations for equation sides. Do not globally replace legitimate mathematical variables named \(L\) or \(R\).
3. When only an imaginary part is required, do not expand an irrelevant real part. For a centre/radius question, use the standard complex circle form directly; convert to Cartesian form only when that is what the question asks.
4. Preserve parent-question numbering, child subdivisions, ordering and existing routes/IDs. Alternative methods are solution choices, not extra questions.
5. Apply the approved method in **English and Tamil**, using established mathematical terminology. Both languages must have the same equations, assumptions, intermediate logic, methods and results.
6. Preserve **Exam Mode** and **Detailed Mode**. Exam Mode should be concise but retain the teacher’s essential transitions; Detailed Mode explains why those transitions work. Both modes must be mathematically equivalent. Where an applicable official marking key already exists, respect its necessary scoring steps without claiming key verification that has not occurred or initiating an unrelated paper-collection task.
7. Use existing UI and mathematics-rendering components. Fit long expressions into readable aligned lines; prevent page-wide overflow on mobile. Keep multiplication factors, brackets, signs and equality chains unambiguous. Do not shrink the mathematics until it becomes unreadable.
8. Keep both methods for Exercise 2.7 Question 4 accessible in both languages and modes. Use an existing alternative-method pattern where available; avoid a new global UI architecture.

## 4. Discovery and implementation workflow

Inspect the repository instructions, branch state, content schema, question/example lookup, language architecture, mode architecture, mathematical renderer, tests and deployment configuration. Search by both canonical identifier and mathematical expression: labels may differ internally. Do not assume file paths, framework or hosting provider.

Locate all 19 targets and identify the real content source of truth. Check for generated copies, locale duplicates, prebuilt indexes, search/practice references and caches that actually depend on the changed content. Update source data and regenerate derivatives using existing tooling; do not patch generated files in isolation or edit unrelated copies indiscriminately.

Capture the actual before-state and confirm canonical question wording before applying each change. Keep changes focused and reversible. Preserve unrelated work in the working tree. Do not change question counts, routes, answer-option identifiers, public APIs or schema unnecessarily.

Implement solutions using the existing components and conventions. Avoid new heavyweight dependencies for this content task. Do not run a large, unrelated refactor. Do not treat a mathematically correct shorter proof as permission to replace the teacher’s selected method.

## 5. Question-specific implementation specification

Except for the explicitly dictated solution of Exercise 2.7 Question 1(iv), the detailed expressions below come from earlier assistant transcriptions of the photographs. **Cross-check their fidelity before using them as replacement content.** The mathematical safeguards address those expressions as transcribed.

### R-26-Q02 — Exercise 2.6, Question 2

Working condition:

\[
\operatorname{Im}\left(\frac{2z+1}{iz+1}\right)=0.
\]

Begin with \(z=x+iy\), then show:

\[
\frac{2z+1}{iz+1}
=\frac{2(x+iy)+1}{i(x+iy)+1}
=\frac{(2x+1)+2iy}{(1-y)+ix}.
\]

Multiply numerator and denominator by \((1-y)-ix\). Show the conjugate factor and denominator \((1-y)^2+x^2\). Extract only the imaginary coefficient:

\[
\operatorname{Im}\left(\frac{2z+1}{iz+1}\right)
=\frac{2y(1-y)-x(2x+1)}{(1-y)^2+x^2}=0.
\]

Then:

\[
2y-2y^2-2x^2-x=0
\quad\Longrightarrow\quad
\boxed{2x^2+2y^2+x-2y=0}.
\]

Keep the expansion and sign reversal visible. Do not expand the real numerator unnecessarily. **Domain:** \(z\ne i\). The requested implication is valid, but the resulting Cartesian equation alone includes the point excluded by the original denominator.

### R-26-Q03 — Exercise 2.6, Question 3(i)–(iv)

Retain all four subdivisions under Question 3.

**(i)** Working statement: \([\operatorname{Re}(iz)]^2=3\).

\[
iz=i(x+iy)=-y+ix,
\qquad \operatorname{Re}(iz)=-y,
\qquad (-y)^2=3.
\]

Therefore \(\boxed{y^2=3}\). If the two lines are stated explicitly, use \(y=\pm\sqrt3\), not just the positive root.

**(ii)** Working statement: \(\operatorname{Im}[(1-i)z+1]=0\).

\[
(1-i)(x+iy)+1=(x+y+1)+i(y-x).
\]

Identify the imaginary part, obtain \(y-x=0\), and conclude \(\boxed{x-y=0}\).

**(iii)** Working statement: \(|z+i|=|z-i|\).

\[
|x+iy+i|=|x+iy-i|
\]
\[
|x+i(y+1)|=|x+i(y-1)|
\]
\[
\sqrt{x^2+(y+1)^2}=\sqrt{x^2+(y-1)^2}.
\]

State “Squaring on both sides”; expand and cancel to get \(4y=0\), hence \(\boxed{y=0}\). Do not jump straight to the geometric answer.

**(iv)** Working statement: \(\bar z=z^{-1}\), with \(z\ne0\).

\[
\bar z=\frac1z
\Longrightarrow z\bar z=1
\Longrightarrow |z|^2=1
\Longrightarrow \boxed{x^2+y^2=1}.
\]

Explain \(z\bar z=|z|^2\) in Detailed Mode. The final unit circle already excludes zero.

### R-26-Q04 — Exercise 2.6, Question 4(i)–(iii)

State \(|z-z_0|=r\), where \(z_0=a+ib\) represents centre \((a,b)\), and \(r>0\) is the radius. Use direct comparison, not a Cartesian expansion.

**(i)**
\[
|z-2-i|=3\Longrightarrow |z-(2+i)|=3.
\]
Centre \(\boxed{(2,1)}\); radius \(\boxed3\).

**(ii)**
\[
|2z+2-4i|=2
\Longrightarrow |2|\,|z+1-2i|=2
\Longrightarrow 2|z+1-2i|=2
\]
\[
\Longrightarrow |z-(-1+2i)|=1.
\]
Centre \(\boxed{(-1,2)}\); radius \(\boxed1\).

**(iii)**
\[
|3z-6+12i|=8
\Longrightarrow |3|\,|z-2+4i|=8
\Longrightarrow 3|z-2+4i|=8
\]
\[
\Longrightarrow |z-(2-4i)|=\frac83.
\]
Centre \(\boxed{(2,-4)}\); radius \(\boxed{8/3}\). Preserve the sign in \(2-4i\).

### R-26-Q05 — Exercise 2.6, Question 5

The teacher requires the same explicit Cartesian-conversion sequence for the relevant subdivisions. Only (i) has a working transcription in this conversation. Retrieve the remaining actual subdivisions; do not invent their statements or assume how many there are.

**(i)** Start by writing the original condition, not an unexplained transformed modulus:

\[
|z-4|=16,
\qquad z=x+iy.
\]
\[
|x+iy-4|=16
\Longrightarrow |(x-4)+iy|=16
\Longrightarrow \sqrt{(x-4)^2+y^2}=16.
\]

State “Squaring on both sides”:

\[
(x-4)^2+y^2=16^2=256.
\]
\[
x^2-8x+16+y^2-256=0
\Longrightarrow \boxed{x^2+y^2-8x-240=0}.
\]

Do not replace \(16^2\) by \(16\), or change the final constant to \(+240\). Adapt the same sequence to the other verified subdivisions without forcing this particular equation onto them.

### R-27-Q01-IV — Exercise 2.7, Question 1(iv)

This method was explicitly dictated by the teacher. Preserve the full route even though direct polar division is shorter.

After obtaining
\[
i-1=\sqrt2\left(\cos\frac{3\pi}{4}+i\sin\frac{3\pi}{4}\right),
\]
**write the original question again**, then substitute:

\[
\frac{i-1}{\cos\frac\pi3+i\sin\frac\pi3}
=
\frac{\sqrt2\left(\cos\frac{3\pi}{4}+i\sin\frac{3\pi}{4}\right)}
{\cos\frac\pi3+i\sin\frac\pi3}.
\]

The denominator has modulus one, so its reciprocal is its conjugate. Show:

\[
=\sqrt2\left(\cos\frac{3\pi}{4}+i\sin\frac{3\pi}{4}\right)
\left(\cos\frac\pi3-i\sin\frac\pi3\right)
\]
\[
=\sqrt2\left(\cos\frac{3\pi}{4}+i\sin\frac{3\pi}{4}\right)
\left(\cos\left(-\frac\pi3\right)+i\sin\left(-\frac\pi3\right)\right).
\]

Use \(\cos(-\theta)=\cos\theta\), \(\sin(-\theta)=-\sin\theta\), then the polar multiplication formula:

\[
=\sqrt2\left[\cos\left(\frac{3\pi}{4}-\frac\pi3\right)
+i\sin\left(\frac{3\pi}{4}-\frac\pi3\right)\right]
=\boxed{\sqrt2\left(\cos\frac{5\pi}{12}+i\sin\frac{5\pi}{12}\right)}.
\]

Keep the arithmetic \(3\pi/4-\pi/3=(9\pi-4\pi)/12=5\pi/12\) visible where useful. The denominator angle is **\(\pi/3\)**; the teacher explicitly corrected an initial spoken \(\pi/4\).

### R-27-Q02-II — Exercise 2.7, Question 2(ii)

Here use the **division formula**, not the method prescribed for Question 1(iv):

\[
\frac{r_1(\cos\theta_1+i\sin\theta_1)}{r_2(\cos\theta_2+i\sin\theta_2)}
=\frac{r_1}{r_2}\bigl[\cos(\theta_1-\theta_2)+i\sin(\theta_1-\theta_2)\bigr],
\quad r_2>0.
\]

Working expression:
\[
\frac{\cos\frac\pi6-i\sin\frac\pi6}
{2\left(\cos\frac\pi3+i\sin\frac\pi3\right)}.
\]

Rewrite the numerator with angle \(-\pi/6\), then show:

\[
\frac12\left[\cos\left(-\frac\pi6-\frac\pi3\right)
+i\sin\left(-\frac\pi6-\frac\pi3\right)\right]
\]
\[
=\frac12\left[\cos\left(-\frac\pi2\right)+i\sin\left(-\frac\pi2\right)\right]
=\frac12(0-i)=\boxed{-\frac i2}.
\]

Do not introduce unnecessary rationalisation or rectangular expansion.

### R-27-Q03 — Exercise 2.7, Question 3(i)–(ii)

Working premise:
\[
(x_1+iy_1)(x_2+iy_2)\cdots(x_n+iy_n)=a+ib.
\]

**(i): Modulus.** Take modulus on both sides; state and apply \(|z_1z_2|=|z_1||z_2|\). Show the product of individual square roots, combine them if following the source sequence, and square both sides:

\[
\sqrt{x_1^2+y_1^2}\cdots\sqrt{x_n^2+y_n^2}=\sqrt{a^2+b^2}
\]
\[
\Longrightarrow
\boxed{(x_1^2+y_1^2)\cdots(x_n^2+y_n^2)=a^2+b^2}.
\]

The expanded product may precede compact product notation. Do not expand the original complex product algebraically.

**(ii): Arguments.** Retain the teacher’s argument-of-a-product approach. Inspect the exact theorem statement and assumptions before finalising the inverse-tangent conclusion.

For nonzero factors and product, actual arguments obey
\[
\arg(z_1)+\cdots+\arg(z_n)\equiv\arg(a+ib)\pmod{2\pi}.
\]

**Critical validation:** \(\arg(x+iy)\) is not always the principal value of \(\tan^{-1}(y/x)\). The quadrant matters, and \(y/x\) is undefined at \(x=0\). Where every \(x_r\ne0\) and \(a\ne0\), the general principal-inverse-tangent statement is

\[
\sum_{r=1}^{n}\tan^{-1}\left(\frac{y_r}{x_r}\right)
=\tan^{-1}\left(\frac ba\right)+k\pi,\qquad k\in\mathbb Z,
\]
not an unconditional \(+2k\pi\) formula. A particular branch or an exact equality needs justified restrictions.

Do not copy the earlier assistant’s unrestricted inverse-tangent wording. Do not silently insert a restriction into the original question to make a proof work. Preserve the verified textbook statement and give the mathematically correct branch qualification or explicitly report the discrepancy. Keep the classroom proof direct and put extended branch explanation in Detailed Mode where appropriate; necessary qualifications must not disappear from Exam Mode.

### R-27-Q04 — Exercise 2.7, Question 4

Working premise and result:
\[
\frac{1+z}{1-z}=\cos2\theta+i\sin2\theta,
\qquad \boxed{z=i\tan\theta}.
\]

**Keep both methods under this one question.**

**Method 1 — Trigonometric identities.** Add 1 on both sides:

\[
1+\frac{1+z}{1-z}=1+\cos2\theta+i\sin2\theta
\]
\[
\frac2{1-z}=2\cos^2\theta+2i\sin\theta\cos\theta
=2\cos\theta(\cos\theta+i\sin\theta).
\]

Divide by 2, rearrange, and use the reciprocal of the unit-modulus factor:

\[
\frac1{1-z}=\cos\theta(\cos\theta+i\sin\theta)
\]
\[
\frac1{\cos\theta+i\sin\theta}=\cos\theta(1-z)
\]
\[
\cos\theta-i\sin\theta=\cos\theta-z\cos\theta.
\]

Cancel the common real terms and obtain
\[
z\cos\theta=i\sin\theta
\Longrightarrow \boxed{z=i\tan\theta}.
\]

**Method 2 — Exponential form.** State Euler’s formula and show:

\[
1+z=(1-z)e^{2i\theta}
\Longrightarrow z(1+e^{2i\theta})=e^{2i\theta}-1
\]
\[
z=\frac{e^{2i\theta}-1}{1+e^{2i\theta}}
=\frac{e^{i\theta}-e^{-i\theta}}{e^{-i\theta}+e^{i\theta}}
=\frac{2i\sin\theta}{2\cos\theta}
=\boxed{i\tan\theta}.
\]

Show that the middle step divides numerator and denominator by \(e^{i\theta}\). For real \(\theta\), the original equation requires \(z\ne1\) and cannot hold with \(\cos\theta=0\); division by \(\cos\theta\) is therefore justified. Do not treat this as two separate practice questions.

### R-27-Q05 — Exercise 2.7, Question 5(i)–(ii)

Working conditions:
\[
\cos\alpha+\cos\beta+\cos\gamma=0,
\qquad \sin\alpha+\sin\beta+\sin\gamma=0.
\]

Use **one continuous derivation for both results**. State De Moivre’s theorem and the identity

\[
x^3+y^3+z^3-3xyz
=(x+y+z)(x^2+y^2+z^2-xy-yz-zx).
\]

Set
\[
x=\cos\alpha+i\sin\alpha,\quad
y=\cos\beta+i\sin\beta,\quad
z=\cos\gamma+i\sin\gamma.
\]

Show that the two conditions give \(x+y+z=0\), hence \(x^3+y^3+z^3=3xyz\). Substitute the three polar forms explicitly. Apply De Moivre on the LHS and polar multiplication on the RHS:

\[
(\cos3\alpha+i\sin3\alpha)+(\cos3\beta+i\sin3\beta)
+(\cos3\gamma+i\sin3\gamma)
\]
\[
=3\bigl[\cos(\alpha+\beta+\gamma)+i\sin(\alpha+\beta+\gamma)\bigr].
\]

Equate real parts for (i) and imaginary parts for (ii):

\[
\boxed{\cos3\alpha+\cos3\beta+\cos3\gamma
=3\cos(\alpha+\beta+\gamma)}
\]
\[
\boxed{\sin3\alpha+\sin3\beta+\sin3\gamma
=3\sin(\alpha+\beta+\gamma)}.
\]

The factor 3 belongs to both RHS expressions. Do not split this into two unrelated proofs or substitute a trigonometric-expansion proof for the teacher’s chosen identity-based method.

### R-27-Q06 — Exercise 2.7, Question 6

Working condition:
\[
\arg\left(\frac{z-i}{z+2}\right)=\frac\pi4,\qquad z=x+iy.
\]

Show the substitution and conjugate explicitly:
\[
\frac{z-i}{z+2}
=\frac{(x+iy)-i}{(x+iy)+2}
=\frac{x+i(y-1)}{(x+2)+iy}
\]
\[
=\frac{[x+i(y-1)][(x+2)-iy]}{(x+2)^2+y^2}
\]
\[
=\frac{x(x+2)+y(y-1)}{(x+2)^2+y^2}
+i\frac{(y-1)(x+2)-xy}{(x+2)^2+y^2}.
\]

The **quotient**, not necessarily \(z\), has argument \(\pi/4\) and is in the first quadrant. Therefore use the ratio of its imaginary and real parts:

\[
\tan^{-1}\left(\frac{(y-1)(x+2)-xy}{x(x+2)+y(y-1)}\right)=\frac\pi4
\]
\[
\Longrightarrow
\frac{(y-1)(x+2)-xy}{x(x+2)+y(y-1)}=\tan\frac\pi4=1.
\]

Show cross multiplication and expansion:
\[
(y-1)(x+2)-xy=x(x+2)+y(y-1)
\]
\[
2y-x-2=x^2+2x+y^2-y
\Longrightarrow \boxed{x^2+y^2+3x-3y+2=0}.
\]

**Domain and implication:** \(z\ne-2\), and \(z\ne i\) because the argument of zero is undefined. This derives a necessary Cartesian equation. Do not claim that every point of the circle satisfies the original argument condition. If giving a complete locus, also retain \(2y-x-2>0\), which selects the correct arc; equivalently both real and imaginary parts of the quotient must be positive. If the question asks only to prove the equation, keep the main proof focused and state the relevant caveat briefly.

## 6. Worked examples — all nine are mandatory targets

Apply Exercise 2.6’s relevant teaching approach to **Examples 2.18, 2.19, 2.20 and 2.21**. Apply Exercise 2.7’s relevant teaching approach to **Examples 2.23, 2.24, 2.25, 2.26 and 2.27**.

Do not guess which numbered example is a circle, polar product, identity, or argument question. For each example:

1. Retrieve and read its actual question and every subdivision; record the source path or textbook location.
2. Identify the matching prescribed method from the verified question type and explain that mapping in the implementation record.
3. Preserve its own numbers, notation, assumptions and requested answer form. Adapt the method, not a different question’s answer.
4. Apply it consistently to English/Tamil and Exam/Detailed views. Preserve alternative methods where they are applicable and teacher-requested; do not force both methods from Question 4 onto unrelated examples.
5. Verify the individual solution. A blanket “all examples updated” statement is insufficient without nine individual records.

These examples are included in the assignment but were not individually reviewed in the accessible source material. Mark their adaptations as implementer-verified, not as separately approved by Rajeswaran unless that approval is actually present.

## 7. Verification and acceptance gates

**Source and coverage:** Account for all 19 IDs. Confirm the actual remaining subdivisions of Exercise 2.6 Question 5 and all nine example statements. Record unresolved source discrepancies honestly. Preserve grouping, labels, question counts and earlier unrelated corrections.

**Mathematics:** Verify each algebraic transition, domain exclusion, quadrant choice, factor, sign, centre and radius. The companion `mathematical_checks.py` tests the transcribed equations and selected branch counterexamples using only the Python standard library. Run it, but do not treat numerical regression tests as a substitute for a mathematical proof, source fidelity, application tests or validation of the nine unseen examples.

Specifically check: \(z\ne i\) in R-26-Q02; both roots when solving \(y^2=3\); centre \((2,-4)\) and radius \(8/3\); constant \(-240\); angle \(5\pi/12\); answer \(-i/2\); inverse-tangent branch restrictions; the two methods for R-27-Q04; factor 3 in both R-27-Q05 results; and the proper-arc qualification in R-27-Q06.

**Application:** Run the repository’s applicable lint, typecheck, unit/content tests and production build. Add focused regression checks following existing test conventions. Check mathematical rendering, equation escaping, language/mode switching, child-subdivision order, alternative-method access and stale generated content. Report pre-existing failures separately from new ones; do not report unrun commands as passing.

**Mobile:** Inspect affected pages at representative narrow widths, including 360, 390 and 430 pixels where supported. Check both languages and modes, with particular attention to long aligned proofs and both methods of Question 4. Inspect rendered output rather than relying only on source review. Use existing browser-test tools for screenshots where available. If browser access is unavailable, mark visual verification as not performed.

**Deployment:** Follow the repository’s existing authorised commit/release/deployment workflow. Do not invent credentials, bypass protections, expose secrets, discard unrelated edits, or change DNS, billing, permissions or production configuration unnecessarily. Verify the deployed revision, affected routes, representative rendered solutions, both languages/modes and alternative methods. Record the prior revision or the existing rollback mechanism.

If deployment is unavailable because of access or environment limitations, complete safe implementation and verification, then report the exact blocker and remaining operation. Do not claim a live update based only on a local build or a successful deploy command without checking the served version.

Do not ask the teacher to choose a PDF or another review format instead of implementing. Do not require him to reapprove already specified methods. Continue independently wherever sources and authority are sufficient; surface genuine blockers without guessing.

## 8. Final handoff from Codex

Provide a concise implementation report containing:

- All 19 target IDs with individual status, plus the verified example-to-method mappings and any blocked subdivisions.
- Files changed, the actual before/after method differences, and a clear statement that question grouping/counts were preserved.
- Tests/builds run and their real results; mathematical, source and visual checks distinguished from one another.
- English/Tamil and Exam/Detailed coverage, including both methods for Exercise 2.7 Question 4.
- Commit/release identifier, deployment environment and live locations when actually deployed; live smoke-test evidence and rollback reference.
- Remaining source uncertainties, pre-existing defects or access blockers. Never label unresolved targets “complete”.

**Definition of done:** The 19 targets are accounted for; source-dependent statements are verified rather than invented; Rajeswaran’s selected methods are implemented in the existing product with correct mathematics, consistent language/mode coverage and mobile readability; tests pass or genuine blockers are specifically disclosed; deployment and live verification occur where authorised and available. A prompt, correction list, PDF, or untested content patch alone is not completion of the Codex assignment.
