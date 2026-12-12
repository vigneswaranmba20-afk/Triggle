'use strict';
// Independently authored answer key content: June 2025 Supplementary Examination (paper 8712).
// Every answer was recomputed with SymPy (see verify.py). Inline maths uses $...$ (KaTeX).
// Step: { m: marks, en, ta, tex } -- `tex` is optional display maths shared by both languages.
const T = String.raw;
const s = (m, en, ta, tex) => ({ m, en, ta, tex });

// ---------------------------------------------------------------- Part I
// opt: correct option index (a-d); val: option value (TeX); en/ta: one-line reasoning.
const mcq = (n, opt, val, en, ta, note) => ({ n, part: 1, marks: 1, opt, val, en, ta, note });
const part1 = [
  mcq(1, 'd', '1', T`$A(\operatorname{adj}A)=|A|\,I$ and $|A|=\cos^2\theta+\sin^2\theta=1$, so $k=1$.`,
    T`$A(\operatorname{adj}A)=|A|\,I$; $|A|=\cos^2\theta+\sin^2\theta=1$ ஆகையால் $k=1$.`),
  mcq(2, 'a', 'z', T`$|z|=1\Rightarrow \bar z=\dfrac1z$, so $1+\bar z=\dfrac{z+1}{z}$ and $\dfrac{1+z}{1+\bar z}=z$.`,
    T`$|z|=1\Rightarrow \bar z=\dfrac1z$; எனவே $1+\bar z=\dfrac{z+1}{z}$, $\dfrac{1+z}{1+\bar z}=z$.`),
  mcq(3, 'd', T`|k|\ge 6`, T`$x^3-kx^2+9x=x(x^2-kx+9)$. The quadratic has real zeros iff $k^2-36\ge 0$, i.e. $|k|\ge 6$.`,
    T`$x^3-kx^2+9x=x(x^2-kx+9)$. இருபடிக்கு மெய்மூலங்கள் இருக்க $k^2-36\ge 0$, அதாவது $|k|\ge 6$.`),
  mcq(4, 'b', T`\dfrac{\pi}{3}`, T`$\cos^{-1}x+\cos^{-1}y=\pi-(\sin^{-1}x+\sin^{-1}y)=\pi-\dfrac{2\pi}{3}=\dfrac{\pi}{3}$.`,
    T`$\cos^{-1}x+\cos^{-1}y=\pi-(\sin^{-1}x+\sin^{-1}y)=\pi-\dfrac{2\pi}{3}=\dfrac{\pi}{3}$.`),
  mcq(5, 'c', T`\sqrt{10}`, T`Equal coefficients of $x^2,y^2$ give $b=3$; the circle is $x^2+y^2+4x-6y+3=0$, so $r=\sqrt{4+9-3}=\sqrt{10}$.`,
    T`$x^2,y^2$ கெழுக்கள் சமம் $\Rightarrow b=3$; வட்டம் $x^2+y^2+4x-6y+3=0$; $r=\sqrt{4+9-3}=\sqrt{10}$.`),
  mcq(6, 'b', T`|\operatorname{adj}A|=A^{\,n-1}`,
    T`For non-singular $A$: $|\operatorname{adj}A|=|A|^{n-1}$ (with modulus), while (a), (c), (d) are standard true results. Option (b) as printed has no modulus on the right, so it is the incorrect statement.`,
    T`பூச்சியமற்ற $A$ க்கு $|\operatorname{adj}A|=|A|^{n-1}$ (மட்டு குறியுடன்); (அ), (இ), (ஈ) சரியான முடிவுகள். (ஆ) இல் வலப்புறம் மட்டு குறி இல்லாததால் அதுவே சரியற்றது.`,
    { en: 'Valuation note: option (b) is read exactly as printed (no modulus on the right-hand side).', ta: 'மதிப்பீட்டுக் குறிப்பு: (ஆ) அச்சிட்டபடியே (வலப்புறம் மட்டு குறியின்றி) கொள்ளப்பட்டது.' }),
  mcq(7, 'a', T`\operatorname{cis}\!\left(\dfrac{-2\pi}{5}\right)`, T`$\dfrac{28\pi}{5}=6\pi-\dfrac{2\pi}{5}$, and cis has period $2\pi$.`,
    T`$\dfrac{28\pi}{5}=6\pi-\dfrac{2\pi}{5}$; cis சார்பின் ஆவர்த்தனம் $2\pi$.`),
  mcq(8, 'a', T`\dfrac{\pi}{6}`, T`$[\vec a,\vec b,\vec a\times\vec b]=(\vec a\times\vec b)\cdot(\vec a\times\vec b)=\sin^2\theta=\dfrac14\Rightarrow\sin\theta=\dfrac12$, so $\theta=\dfrac{\pi}{6}$.`,
    T`$[\vec a,\vec b,\vec a\times\vec b]=|\vec a\times\vec b|^2=\sin^2\theta=\dfrac14\Rightarrow\sin\theta=\dfrac12$; $\theta=\dfrac{\pi}{6}$.`),
  mcq(9, 'd', T`-17\hat i-21\hat j-97\hat k`, T`Required vector $=(\vec a\cdot\vec c)\vec b-(\vec a\cdot\vec b)\vec c=22\vec b-13\vec c=-17\hat i-21\hat j-97\hat k$ (it is $\perp\vec a$: $-34-63+97=0$).`,
    T`தேவையான வெக்டர் $=(\vec a\cdot\vec c)\vec b-(\vec a\cdot\vec b)\vec c=22\vec b-13\vec c=-17\hat i-21\hat j-97\hat k$ ($\vec a$ க்குச் செங்குத்து: $-34-63+97=0$).`),
  mcq(10, 'd', T`y=\pm 3`, T`$\dfrac{dy}{dx}=\dfrac{y}{2y-x}$; vertical tangent when $2y-x=0$, so $x=2y$. Then $y^2-2y^2+9=0\Rightarrow y=\pm3$.`,
    T`$\dfrac{dy}{dx}=\dfrac{y}{2y-x}$; தொடுகோடு நிலைக்குத்து $\Rightarrow 2y-x=0$, $x=2y$. $y^2-2y^2+9=0\Rightarrow y=\pm3$.`),
  mcq(11, 'c', '3', T`$f'(c)=\dfrac{f(9)-f(1)}{8}=\dfrac{\frac19-1}{8}=-\dfrac19$ and $f'(c)=-\dfrac1{c^2}$, so $c^2=9$, $c=3\in(1,9)$.`,
    T`$f'(c)=\dfrac{f(9)-f(1)}{8}=-\dfrac19$; $f'(c)=-\dfrac1{c^2}$ $\Rightarrow c^2=9$, $c=3\in(1,9)$.`),
  mcq(12, 'c', T`yx^{\,y-1}`, T`Treating $y$ as constant, $\dfrac{\partial}{\partial x}(x^y)=y\,x^{y-1}$.`,
    T`$y$ ஐ மாறிலியாகக் கொள்ள, $\dfrac{\partial}{\partial x}(x^y)=y\,x^{y-1}$.`),
  mcq(13, 'c', T`\dfrac52`, T`$\displaystyle\int_{-1}^{2}|x|\,dx=\int_{-1}^{0}(-x)\,dx+\int_0^2x\,dx=\dfrac12+2=\dfrac52$.`,
    T`$\displaystyle\int_{-1}^{2}|x|\,dx=\int_{-1}^{0}(-x)\,dx+\int_0^2x\,dx=\dfrac12+2=\dfrac52$.`),
  mcq(14, 'a', T`\dfrac12`, T`Differentiating: $f(x)=1-x f(x)\Rightarrow f(x)=\dfrac1{1+x}$, so $f(1)=\dfrac12$.`,
    T`வகைப்படுத்த: $f(x)=1-x f(x)\Rightarrow f(x)=\dfrac1{1+x}$; எனவே $f(1)=\dfrac12$.`),
  mcq(15, 'b', T`y=c\,e^{-\int p\,dx}`, T`Separating variables: $\dfrac{dy}{y}=-p\,dx\Rightarrow \ln y=-\int p\,dx+\text{const}$.`,
    T`மாறிகளைப் பிரிக்க: $\dfrac{dy}{y}=-p\,dx\Rightarrow \ln y=-\int p\,dx+\text{const}$.`),
  mcq(16, 'd', T`\dfrac13`, T`Let $P(X=1)=p$, $P(X=0)=q=1-p$ (Bernoulli): $E(X)=p$, $\operatorname{Var}(X)=pq$. $p=3pq\Rightarrow q=\dfrac13$.`,
    T`$P(X=1)=p$, $P(X=0)=q=1-p$ (பெர்னோலி): $E(X)=p$, $\operatorname{Var}(X)=pq$. $p=3pq\Rightarrow q=\dfrac13$.`),
  mcq(17, 'd', '0.96', T`$p=0.4$, $\operatorname{Var}(X)=pq=0.4\times0.6=0.24$; $\operatorname{Var}(2X-3)=4\operatorname{Var}(X)=0.96$.`,
    T`$p=0.4$, $\operatorname{Var}(X)=pq=0.24$; $\operatorname{Var}(2X-3)=4\operatorname{Var}(X)=0.96$.`),
  mcq(18, 'd', T`(\neg p\wedge\neg q)\to(\neg p\vee\neg q)`, T`Inverse of $P\to Q$ is $\neg P\to\neg Q$. With $P=p\vee q$, $Q=p\wedge q$: $\neg(p\vee q)\to\neg(p\wedge q)\equiv(\neg p\wedge\neg q)\to(\neg p\vee\neg q)$ (De Morgan).`,
    T`$P\to Q$ இன் எதிர்மறை $\neg P\to\neg Q$. $P=p\vee q$, $Q=p\wedge q$: $\neg(p\vee q)\to\neg(p\wedge q)\equiv(\neg p\wedge\neg q)\to(\neg p\vee\neg q)$ (டி மார்கன்).`),
  mcq(19, 'b', T`dx`, T`$f(x)=x\Rightarrow df=f'(x)\,dx=dx$.`, T`$f(x)=x\Rightarrow df=f'(x)\,dx=dx$.`),
  mcq(20, 'b', '2,\\ 2', T`Squaring: $9\left(\dfrac{d^2y}{dx^2}\right)^2=\left[4+\left(\dfrac{dy}{dx}\right)^2\right]^3$. Highest derivative $y''$ ⇒ order 2; its power is 2 ⇒ degree 2.`,
    T`இருபுறமும் வர்க்கிக்க: $9\left(\dfrac{d^2y}{dx^2}\right)^2=\left[4+\left(\dfrac{dy}{dx}\right)^2\right]^3$. உயர்வரிசை வகைக்கெழு $y''$ ⇒ வரிசை 2; அதன் படி 2 ⇒ படி 2.`),
];

// ---------------------------------------------------------------- Part II (2 marks each)
const part2 = [
  { n: 21, part: 2, marks: 2, qen: 'Prove that $\\begin{bmatrix}\\cos\\theta&-\\sin\\theta\\\\ \\sin\\theta&\\cos\\theta\\end{bmatrix}$ is orthogonal.', qta: T`$\begin{bmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{bmatrix}$ ஒரு செங்குத்து அணி எனக் காட்டுக.`,
    steps: [
      s(1, 'Let $A$ be the matrix; $A^{T}$ is its transpose.', '$A$ என்பது கொடுக்கப்பட்ட அணி; $A^{T}$ அதன் நிரை நிரல் மாற்று அணி.',
        T`A^{T}=\begin{bmatrix}\cos\theta&\sin\theta\\ -\sin\theta&\cos\theta\end{bmatrix}`),
      s(1, 'Then $AA^{T}=I$ (similarly $A^{T}A=I$), so $A$ is orthogonal.', 'எனவே $AA^{T}=I$ (அவ்வாறே $A^{T}A=I$); ஆகவே $A$ செங்குத்து அணி.',
        T`AA^{T}=\begin{bmatrix}\cos^2\theta+\sin^2\theta&\cos\theta\sin\theta-\sin\theta\cos\theta\\ \sin\theta\cos\theta-\cos\theta\sin\theta&\sin^2\theta+\cos^2\theta\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}=I`)] },
  { n: 22, part: 2, marks: 2, qen: 'Simplify: $i^{1947}+i^{1950}$', qta: T`சுருக்குக: $i^{1947}+i^{1950}$`,
    steps: [
      s(1, 'Since $i^4=1$: $1947=4(486)+3$ and $1950=4(487)+2$.', '$i^4=1$; $1947=4(486)+3$, $1950=4(487)+2$.', T`i^{1947}=i^{3}=-i,\qquad i^{1950}=i^{2}=-1`),
      s(1, 'Hence the sum is', 'எனவே கூட்டுத்தொகை', T`i^{1947}+i^{1950}=-i-1=-1-i`)] },
  { n: 23, part: 2, marks: 2, qen: 'Solve: $x^4-5x^2+6=0$', qta: T`தீர்க்க: $x^4-5x^2+6=0$`,
    steps: [
      s(1, 'Factorise (a quadratic in $x^2$).', '($x^2$ இல் இருபடி) காரணிப்படுத்துக.', T`(x^2-2)(x^2-3)=0`),
      s(1, 'Roots', 'மூலங்கள்', T`x=\pm\sqrt2,\ \pm\sqrt3`)] },
  { n: 24, part: 2, marks: 2, qen: 'Find the value of $\\cos^{-1}\\!\\left[\\cos\\left(\\dfrac{7\\pi}{6}\\right)\\right]$', qta: T`$\cos^{-1}\!\left[\cos\left(\dfrac{7\pi}{6}\right)\right]$ இன் மதிப்பு காண்க.`,
    steps: [
      s(1, '$\\dfrac{7\\pi}{6}\\notin[0,\\pi]$, so reduce first.', '$\\dfrac{7\\pi}{6}\\notin[0,\\pi]$; எனவே முதலில் குறுக்குக.', T`\cos\frac{7\pi}{6}=\cos\!\left(\pi+\frac{\pi}{6}\right)=-\cos\frac{\pi}{6}=-\frac{\sqrt3}{2}=\cos\frac{5\pi}{6}`),
      s(1, 'Since $\\dfrac{5\\pi}{6}\\in[0,\\pi]$ (principal range):', '$\\dfrac{5\\pi}{6}\\in[0,\\pi]$ (முதன்மை வீச்சு) ஆதலால்:', T`\cos^{-1}\!\left[\cos\frac{7\pi}{6}\right]=\frac{5\pi}{6}`)] },
  { n: 25, part: 2, marks: 2, qen: 'Find centre and radius of the circle $x^2+y^2-x+2y-3=0$.', qta: T`$x^2+y^2-x+2y-3=0$ என்ற வட்டத்தின் மையம் மற்றும் ஆரத்தைக் காண்க.`,
    steps: [
      s(1, 'Compare with $x^2+y^2+2gx+2fy+c=0$: $g=-\\tfrac12,\\ f=1,\\ c=-3$. Centre $(-g,-f)$:', '$x^2+y^2+2gx+2fy+c=0$ உடன் ஒப்பிட: $g=-\\tfrac12,\\ f=1,\\ c=-3$. மையம் $(-g,-f)$:', T`\left(\tfrac12,\,-1\right)`),
      s(1, 'Radius', 'ஆரம்', T`r=\sqrt{g^2+f^2-c}=\sqrt{\tfrac14+1+3}=\frac{\sqrt{17}}{2}`)] },
  { n: 26, part: 2, marks: 2, qen: 'Evaluate: $\\displaystyle\\lim_{x\\to\\infty}\\left(\\dfrac{x^2+17x+29}{x^4}\\right)$', qta: T`மதிப்பிடுக: $\displaystyle\lim_{x\to\infty}\left(\dfrac{x^2+17x+29}{x^4}\right)$`,
    steps: [
      s(1, 'Divide numerator and denominator by $x^4$.', 'தொகுதி, பகுதியை $x^4$ ஆல் வகுக்க.', T`\lim_{x\to\infty}\left(\frac{1}{x^2}+\frac{17}{x^3}+\frac{29}{x^4}\right)`),
      s(1, 'Each term tends to $0$.', 'ஒவ்வொரு உறுப்பும் $0$ ஐ நெருங்கும்.', T`=0+0+0=0`)] },
  { n: 27, part: 2, marks: 2, qen: 'If $w(x,y,z)=x^2y+y^2z+z^2x$, $x,y,z\\in\\mathbb R$, find the differential $dw$.', qta: T`$w(x,y,z)=x^2y+y^2z+z^2x$, $x,y,z\in\mathbb R$ எனில் வகையீடு $dw$ காண்க.`,
    steps: [
      s(1, 'Partial derivatives', 'பகுதி வகைக்கெழுக்கள்', T`w_x=2xy+z^2,\quad w_y=x^2+2yz,\quad w_z=y^2+2zx`),
      s(1, 'Differential', 'வகையீடு', T`dw=(2xy+z^2)\,dx+(x^2+2yz)\,dy+(y^2+2zx)\,dz`)] },
  { n: 28, part: 2, marks: 2, qen: 'Form the differential equation by eliminating the arbitrary constants $A$ and $B$ from $y=A\\cos x+B\\sin x$.', qta: T`$y=A\cos x+B\sin x$ எனும் சமன்பாட்டிலிருந்து $A,B$ எனும் மாறிலிகளை நீக்கி வகைக்கெழுச் சமன்பாடு உருவாக்குக.`,
    steps: [
      s(1, 'Differentiate twice.', 'இருமுறை வகைப்படுத்துக.', T`y'=-A\sin x+B\cos x,\qquad y''=-A\cos x-B\sin x=-y`),
      s(1, 'Hence the differential equation is', 'வகைக்கெழுச் சமன்பாடு', T`\frac{d^2y}{dx^2}+y=0`)] },
  { n: 29, part: 2, marks: 2, qen: 'Three fair coins are tossed simultaneously. Find the probability mass function for the number of heads occurred.', qta: T`மூன்று சீரான நாணயங்கள் ஒரே நேரத்தில் சுண்டப்படுகின்றன. கிடைக்கும் தலைகளின் எண்ணிக்கைக்கான நிகழ்தகவு நிறை சார்பினைக் காண்க.`,
    steps: [
      s(1, '$S$ has 8 equally likely outcomes; $X$ = number of heads takes values $0,1,2,3$.', '$S$ இல் 8 சம வாய்ப்பு விளைவுகள்; தலைகளின் எண்ணிக்கை $X=0,1,2,3$.', T`n(X=0)=1,\ n(X=1)=3,\ n(X=2)=3,\ n(X=3)=1`),
      s(1, 'Probability mass function $f(x)=P(X=x)=\\dbinom3x\\dfrac18$:', 'நிகழ்தகவு நிறை சார்பு $f(x)=P(X=x)=\\dbinom3x\\dfrac18$:',
        T`\begin{array}{c|cccc} x&0&1&2&3\\\hline f(x)&\frac18&\frac38&\frac38&\frac18\end{array}`)] },
  { n: 30, part: 2, marks: 2, compulsory: true, qen: 'If $\\displaystyle\\int_0^a\\dfrac{dx}{9+x^2}=\\dfrac{\\pi}{12}$ then find $a$.', qta: T`$\displaystyle\int_0^a\dfrac{dx}{9+x^2}=\dfrac{\pi}{12}$ எனில் $a$ -ன் மதிப்பைக் காண்க.`,
    steps: [
      s(1, 'Integrate.', 'தொகையிடுக.', T`\int_0^a\frac{dx}{9+x^2}=\frac13\Big[\tan^{-1}\frac x3\Big]_0^a=\frac13\tan^{-1}\frac a3`),
      s(1, 'Equate to $\\pi/12$.', '$\\pi/12$ உடன் சமப்படுத்துக.', T`\tan^{-1}\frac a3=\frac{\pi}{4}\ \Rightarrow\ \frac a3=1\ \Rightarrow\ a=3`)] },
];

// ---------------------------------------------------------------- Part III (3 marks each)
const part3 = [
  { n: 31, part: 3, marks: 3, qen: 'Solve by matrix inversion: $2x-y=8,\\ 3x+2y=-2$.', qta: T`நேர்மாறு அணி காணல் முறையில் தீர்க்க: $2x-y=8,\ 3x+2y=-2$.`,
    steps: [
      s(1, 'Write $AX=B$.', '$AX=B$ என எழுதுக.', T`\begin{bmatrix}2&-1\\3&2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}8\\-2\end{bmatrix},\qquad |A|=4+3=7\neq0`),
      s(1, 'Inverse of $A$.', '$A$ இன் நேர்மாறு.', T`A^{-1}=\frac17\begin{bmatrix}2&1\\-3&2\end{bmatrix}`),
      s(1, '$X=A^{-1}B$:', '$X=A^{-1}B$:', T`\begin{bmatrix}x\\y\end{bmatrix}=\frac17\begin{bmatrix}16-2\\-24-4\end{bmatrix}=\begin{bmatrix}2\\-4\end{bmatrix}\ \Rightarrow\ x=2,\ y=-4`)] },
  { n: 32, part: 3, marks: 3, qen: 'If $z=x+iy$ is a complex number such that $\\left|\\dfrac{z-4i}{z+4i}\\right|=1$, show that the locus of $z$ is the real axis.', qta: T`$z=x+iy$ ஒரு கலப்பெண்; $\left|\dfrac{z-4i}{z+4i}\right|=1$ எனில் $z$ -ன் நியமப்பாதை மெய் அச்சு எனக் காட்டுக.`,
    steps: [
      s(1, 'Condition gives $|z-4i|=|z+4i|$.', 'நிபந்தனையிலிருந்து $|z-4i|=|z+4i|$.', T`|x+i(y-4)|=|x+i(y+4)|`),
      s(1, 'Square both sides.', 'இருபுறமும் வர்க்கிக்க.', T`x^2+(y-4)^2=x^2+(y+4)^2`),
      s(1, 'Simplify: the locus is the real axis.', 'சுருக்க: நியமப்பாதை மெய் அச்சு.', T`-8y=8y\ \Rightarrow\ y=0`)] },
  { n: 33, part: 3, marks: 3, qen: 'Solve the equation $\\sin^2x-5\\sin x+4=0$.', qta: T`$\sin^2x-5\sin x+4=0$ என்ற சமன்பாட்டைத் தீர்க்க.`,
    steps: [
      s(1, 'Factorise.', 'காரணிப்படுத்துக.', T`(\sin x-1)(\sin x-4)=0`),
      s(1, '$\\sin x=4$ is impossible since $|\\sin x|\\le1$.', '$|\\sin x|\\le1$ ஆதலால் $\\sin x=4$ சாத்தியமில்லை.', T`\sin x=1`),
      s(1, 'General solution.', 'பொதுத் தீர்வு.', T`x=\frac{\pi}{2}+2n\pi,\quad n\in\mathbb Z`)] },
  { n: 34, part: 3, marks: 3, qen: 'Prove that $2\\tan^{-1}\\left(\\dfrac12\\right)+\\tan^{-1}\\left(\\dfrac17\\right)=\\tan^{-1}\\left(\\dfrac{31}{17}\\right)$.', qta: T`நிரூபிக்க: $2\tan^{-1}\left(\dfrac12\right)+\tan^{-1}\left(\dfrac17\right)=\tan^{-1}\left(\dfrac{31}{17}\right)$.`,
    steps: [
      s(1, 'Use $2\\tan^{-1}u=\\tan^{-1}\\dfrac{2u}{1-u^2}$ for $|u|<1$.', '$|u|<1$ க்கு $2\\tan^{-1}u=\\tan^{-1}\\dfrac{2u}{1-u^2}$.', T`2\tan^{-1}\frac12=\tan^{-1}\frac{1}{1-\frac14}=\tan^{-1}\frac43`),
      s(1, 'Add using $\\tan^{-1}u+\\tan^{-1}v=\\tan^{-1}\\dfrac{u+v}{1-uv}$ (valid as $uv=\\tfrac4{21}<1$).', '$\\tan^{-1}u+\\tan^{-1}v=\\tan^{-1}\\dfrac{u+v}{1-uv}$ ($uv=\\tfrac4{21}<1$).', T`\tan^{-1}\frac43+\tan^{-1}\frac17=\tan^{-1}\!\left(\frac{\frac43+\frac17}{1-\frac4{21}}\right)`),
      s(1, 'Simplify.', 'சுருக்குக.', T`=\tan^{-1}\!\left(\frac{31/21}{17/21}\right)=\tan^{-1}\frac{31}{17}\qquad\blacksquare`)] },
  { n: 35, part: 3, marks: 3, qen: 'Find the absolute maximum and absolute minimum of $f(x)=2x^3-3x^2-12x+5$ on $[-2,4]$.', qta: T`$f(x)=2x^3-3x^2-12x+5$ என்ற சார்பிற்கு $[-2,4]$ இடைவெளியில் மீப்பெரு, மீச்சிறு மதிப்புகளைக் காண்க.`,
    steps: [
      s(1, 'Critical points: $f\'(x)=0$ (both lie in $[-2,4]$).', 'மாறுநிலைப் புள்ளிகள்: $f\'(x)=0$ (இரண்டும் $[-2,4]$ இல் உள்ளன).', T`f'(x)=6x^2-6x-12=6(x-2)(x+1)=0\ \Rightarrow\ x=-1,\ 2`),
      s(1, 'Values at critical points and end points.', 'மாறுநிலைப் புள்ளிகள், முனைப்புள்ளிகளில் மதிப்புகள்.', T`f(-2)=1,\quad f(-1)=12,\quad f(2)=-15,\quad f(4)=37`),
      s(1, 'Absolute maximum $=37$ (at $x=4$); absolute minimum $=-15$ (at $x=2$).', 'மீப்பெரு மதிப்பு $=37$ ($x=4$ இல்); மீச்சிறு மதிப்பு $=-15$ ($x=2$ இல்).', '')] },
  { n: 36, part: 3, marks: 3, qen: 'Show that the points $(2,3,4)$, $(-1,4,5)$ and $(8,1,2)$ are collinear.', qta: T`$(2,3,4)$, $(-1,4,5)$, $(8,1,2)$ ஆகிய புள்ளிகள் ஒரு கோடமைப் புள்ளிகள் எனக் காட்டுக.`,
    steps: [
      s(1, 'Let $A(2,3,4)$, $B(-1,4,5)$, $C(8,1,2)$.', '$A(2,3,4)$, $B(-1,4,5)$, $C(8,1,2)$ என்க.', T`\overrightarrow{AB}=-3\hat i+\hat j+\hat k`),
      s(1, '', '', T`\overrightarrow{BC}=9\hat i-3\hat j-3\hat k`),
      s(1, '$\\overrightarrow{BC}=-3\\overrightarrow{AB}$: parallel vectors with common point $B$, so $A,B,C$ are collinear.', '$\\overrightarrow{BC}=-3\\overrightarrow{AB}$: பொதுப்புள்ளி $B$ கொண்ட இணை வெக்டர்கள்; எனவே $A,B,C$ ஒரு கோடமைப் புள்ளிகள்.', '')] },
  { n: 37, part: 3, marks: 3, qen: 'If the radius of a sphere with radius 10 cm has to decrease by 0.1 cm, approximately how much will its volume decrease?', qta: T`10 செ.மீ ஆரம் உள்ள கோளத்தின் ஆரம் 0.1 செ.மீ குறைகிறது எனில் அதன் கன அளவில் தோராயமாக எவ்வளவு குறையும்?`,
    steps: [
      s(1, 'Volume of sphere.', 'கோளத்தின் கனஅளவு.', T`V=\frac43\pi r^3`),
      s(1, 'Differential.', 'வகையீடு.', T`dV=4\pi r^2\,dr`),
      s(1, 'With $r=10,\\ dr=-0.1$: the volume decreases by about $40\\pi\\approx125.7\\ \\text{cm}^3$.', '$r=10,\\ dr=-0.1$: கனஅளவு தோராயமாக $40\\pi\\approx125.7\\ \\text{செ.மீ}^3$ குறையும்.', T`dV=4\pi(100)(-0.1)=-40\pi\approx-125.66`)] },
  { n: 38, part: 3, marks: 3, qen: 'Evaluate: $\\displaystyle\\int_2^3\\dfrac{\\sqrt x}{\\sqrt{5-x}+\\sqrt x}\\,dx$', qta: T`மதிப்பிடுக: $\displaystyle\int_2^3\dfrac{\sqrt x}{\sqrt{5-x}+\sqrt x}\,dx$`,
    steps: [
      s(1, 'Let $I$ be the integral; use $\\int_a^b f(x)dx=\\int_a^b f(a+b-x)dx$ with $a+b=5$.', 'தொகையை $I$ என்க; $\\int_a^b f(x)dx=\\int_a^b f(a+b-x)dx$, இங்கு $a+b=5$.', T`I=\int_2^3\frac{\sqrt x}{\sqrt{5-x}+\sqrt x}dx=\int_2^3\frac{\sqrt{5-x}}{\sqrt{x}+\sqrt{5-x}}dx`),
      s(1, 'Add the two forms.', 'இரு வடிவங்களையும் கூட்டுக.', T`2I=\int_2^3\frac{\sqrt x+\sqrt{5-x}}{\sqrt x+\sqrt{5-x}}dx=\int_2^3 dx=1`),
      s(1, 'Hence', 'எனவே', T`I=\frac12`)] },
  { n: 39, part: 3, marks: 3, qen: 'Two balls are chosen randomly from an urn containing 6 white and 4 black balls. We win \u20b930 for each black ball selected and lose \u20b920 for each white ball selected. If $X$ denotes the winning amount, find the values of $X$ and the number of points in its inverse images.', qta: T`6 வெள்ளை மற்றும் 4 கருப்புப் பந்துகள் கொண்ட ஒரு ஜாடியிலிருந்து இரு பந்துகள் சமவாய்ப்பு முறையில் தேர்ந்தெடுக்கப்படுகின்றன. ஒவ்வொரு கருப்பு பந்திற்கும் ₹30 வெல்வதாகவும் ஒவ்வொரு வெள்ளை பந்திற்கும் ₹20 தோற்பதாகவும் கொள்க. வெல்லும் தொகை $X$ எனில், $X$ -ன் மதிப்புகளையும் அதன் நேர்மாறு பிம்பங்களில் புள்ளிகளின் எண்ணிக்கையையும் காண்க.`,
    steps: [
      s(1, 'Sample space: $n(S)=\\binom{10}{2}=45$. Possible outcomes: 2 white (WW), 1 white + 1 black (WB), 2 black (BB).', 'கூறுவெளி: $n(S)=\\binom{10}{2}=45$. விளைவுகள்: 2 வெள்ளை (WW), 1 வெள்ளை 1 கருப்பு (WB), 2 கருப்பு (BB).',
        T`X(WW)=-40,\qquad X(WB)=30-20=10,\qquad X(BB)=60`),
      s(1, 'Number of points in each inverse image.', 'ஒவ்வொரு நேர்மாறு பிம்பத்திலும் உள்ள புள்ளிகள்.', T`n\big(X^{-1}(-40)\big)=\tbinom62=15,\quad n\big(X^{-1}(10)\big)=6\times4=24,\quad n\big(X^{-1}(60)\big)=\tbinom42=6`),
      s(1, 'Check.', 'சரிபார்த்தல்.', T`15+24+6=45=n(S)\qquad X\in\{-40,\ 10,\ 60\}`)] },
  { n: 40, part: 3, marks: 3, compulsory: true, qen: 'On $\\mathbb Z^+$, define $*$ by $a*b=a^b+ab$, $\\forall a,b\\in\\mathbb Z^+$. Is $*$ a binary operation on $\\mathbb Z^+$? If so, find $a$ when $a*2=8$.', qta: T`$\mathbb Z^+$ -ன் மீது $*$ என்ற செயலி $a*b=a^b+ab,\ \forall a,b\in\mathbb Z^+$ என வரையறுக்கப்பட்டுள்ளது. $*$ ஆனது $\mathbb Z^+$ -ன் மீது ஒரு ஈருறுப்புச் செயலியா? அவ்வாறெனில் $a*2=8$ எனும்போது $a$ -ன் மதிப்பு காண்க.`,
    steps: [
      s(1, 'For $a,b\\in\\mathbb Z^+$, $a^b$ and $ab$ are positive integers, so $a*b\\in\\mathbb Z^+$: $*$ is a binary operation on $\\mathbb Z^+$.', '$a,b\\in\\mathbb Z^+$ எனில் $a^b$, $ab$ இரண்டும் நேர்மறை முழுக்கள்; $a*b\\in\\mathbb Z^+$. எனவே $*$ ஒரு ஈருறுப்புச் செயலி.', ''),
      s(1, 'Put $b=2$.', '$b=2$ எனப் பிரதியிட.', T`a*2=a^2+2a=8\ \Rightarrow\ a^2+2a-8=0`),
      s(1, 'Factorise; reject the negative root.', 'காரணிப்படுத்துக; எதிர்ம மூலத்தை நீக்குக.', T`(a+4)(a-2)=0\ \Rightarrow\ a=2\quad(a=-4\notin\mathbb Z^+)`)] },
];

module.exports = { part1, part2, part3, s, T };
