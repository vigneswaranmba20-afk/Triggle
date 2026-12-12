'use strict';
const { s, T } = require('./content.cjs');

// ---- diagram: Q42(b) region bounded by y^2=4x, x+y=3 and the y-axis
function svgQ42b() {
  const X = x => 40 + x * 70, Y = y => 190 - y * 52; // scale: 70px / unit x, 52px / unit y
  let parab = '';
  for (let i = 0; i <= 60; i++) { const x = (1.0 * i) / 60; parab += `${i ? 'L' : 'M'}${X(x).toFixed(1)},${Y(2 * Math.sqrt(x)).toFixed(1)} `; }
  let ext = '';
  for (let i = 0; i <= 40; i++) { const x = 1 + (0.9 * i) / 40; ext += `${i ? 'L' : 'M'}${X(x).toFixed(1)},${Y(2 * Math.sqrt(x)).toFixed(1)} `; }
  const region = `M${X(0)},${Y(0)} ${parab.replace(/^M[^ ]+ /, '')}L${X(0)},${Y(3)} Z`;
  return `<svg viewBox="0 0 300 220" role="img" aria-label="Region bounded by the parabola y squared equals 4x, the line x plus y equals 3 and the y axis" xmlns="http://www.w3.org/2000/svg">
<path d="${region}" fill="#cfe3ff" stroke="none"/>
<line x1="30" y1="190" x2="285" y2="190" stroke="#222" stroke-width="1.2"/><line x1="40" y1="200" x2="40" y2="15" stroke="#222" stroke-width="1.2"/>
<path d="${parab}" fill="none" stroke="#b3261e" stroke-width="2"/><path d="${ext}" fill="none" stroke="#b3261e" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="${X(0)}" y1="${Y(3)}" x2="${X(3)}" y2="${Y(0)}" stroke="#0b5cad" stroke-width="2"/>
<circle cx="${X(1)}" cy="${Y(2)}" r="3.5" fill="#111"/>
<text x="${X(1) + 6}" y="${Y(2) - 6}" font-size="11" font-family="serif">(1, 2)</text>
<text x="46" y="${Y(3) + 4}" font-size="11" font-family="serif">(0, 3)</text>
<text x="${X(3) - 4}" y="206" font-size="11" font-family="serif">(3, 0)</text>
<text x="${X(2.1)}" y="${Y(2.9)}" font-size="11" font-family="serif" fill="#b3261e">y² = 4x</text>
<text x="${X(2)}" y="${Y(1.45)}" font-size="11" font-family="serif" fill="#0b5cad">x + y = 3</text>
<text x="25" y="204" font-size="11" font-family="serif">O</text><text x="278" y="204" font-size="11" font-family="serif">x</text><text x="46" y="22" font-size="11" font-family="serif">y</text>
</svg>`;
}

// ---- diagram: Q45(b) semi-elliptical archway and the truck
function svgQ45b() {
  const X = x => 150 + x * 20, Y = y => 150 - y * 33.3;
  let arch = '';
  for (let i = 0; i <= 120; i++) { const x = -6 + (12 * i) / 120; arch += `${i ? 'L' : 'M'}${X(x).toFixed(1)},${Y(3 * Math.sqrt(Math.max(0, 1 - (x * x) / 36))).toFixed(1)} `; }
  return `<svg viewBox="0 0 300 180" role="img" aria-label="Semi-elliptical archway, 12 metres wide and 3 metres high, with a truck 3 metres wide and 2.7 metres high at its centre" xmlns="http://www.w3.org/2000/svg">
<line x1="${X(-6.8)}" y1="${Y(0)}" x2="${X(6.8)}" y2="${Y(0)}" stroke="#222" stroke-width="1.2"/>
<path d="${arch}" fill="none" stroke="#222" stroke-width="2"/>
<rect x="${X(-1.5)}" y="${Y(2.7)}" width="${3 * 20}" height="${2.7 * 33.3}" fill="#cfe3ff" stroke="#0b5cad" stroke-width="1.6"/>
<line x1="${X(1.5)}" y1="${Y(0)}" x2="${X(1.5)}" y2="${Y(2.905)}" stroke="#b3261e" stroke-dasharray="3 3"/>
<circle cx="${X(1.5)}" cy="${Y(2.905)}" r="3" fill="#b3261e"/>
<text x="${X(1.5) + 6}" y="${Y(2.905) - 3}" font-size="10" font-family="serif" fill="#b3261e">(1.5, 2.905)</text>
<text x="${X(-1.3)}" y="${Y(1.2)}" font-size="10" font-family="serif">truck</text>
<text x="${X(-1.3)}" y="${Y(0.7)}" font-size="9" font-family="serif">3 m × 2.7 m</text>
<text x="${X(-6)}" y="${Y(0) + 14}" font-size="10" font-family="serif">(−6, 0)</text><text x="${X(5.2)}" y="${Y(0) + 14}" font-size="10" font-family="serif">(6, 0)</text><text x="${X(0) - 18}" y="${Y(3) - 6}" font-size="10" font-family="serif">(0, 3)</text>
</svg>`;
}

// ---- truth table, Q46(b)
function truthTable() {
  const rows = [];
  for (const p of [1, 0]) for (const q of [1, 0]) for (const r of [1, 0]) {
    const nq = 1 - q, nqr = nq | r, imp = p ? nqr : 1, np = 1 - p, rhs = np | nqr;
    rows.push([p, q, r, nq, nqr, imp, np, rhs]);
  }
  if (!rows.every(r => r[5] === r[7])) throw new Error('Truth table columns differ');
  const F = v => (v ? 'T' : 'F');
  return T`\begin{array}{|c|c|c|c|c|c|c|c|}\hline p&q&r&\neg q&\neg q\vee r&p\to(\neg q\vee r)&\neg p&\neg p\vee(\neg q\vee r)\\\hline ` +
    rows.map(r => r.map(F).join('&')).join('\\\\\\hline ') + T`\\\hline\end{array}`;
}

const part4 = [
  { n: 41, part: 4, marks: 5, choice: [
    { label: 'a', qen: 'Solve by Gaussian elimination: $4x+3y+6z=25,\\ x+5y+7z=13,\\ 2x+9y+z=1$.', qta: T`காஸியன் நீக்கல் முறையில் தீர்க்க: $4x+3y+6z=25,\ x+5y+7z=13,\ 2x+9y+z=1$.`,
      steps: [
        s(1, 'Augmented matrix.', 'விரிவுபடுத்தப்பட்ட அணி.', T`\left[\begin{array}{ccc|c}4&3&6&25\\1&5&7&13\\2&9&1&1\end{array}\right]`),
        s(1, '$R_1\\leftrightarrow R_2$, then $R_2\\to R_2-4R_1$, $R_3\\to R_3-2R_1$.', '$R_1\\leftrightarrow R_2$; பின் $R_2\\to R_2-4R_1$, $R_3\\to R_3-2R_1$.', T`\sim\left[\begin{array}{ccc|c}1&5&7&13\\0&-17&-22&-27\\0&-1&-13&-25\end{array}\right]`),
        s(1, '$R_2\\leftrightarrow R_3$, then $R_3\\to R_3-17R_2$ (echelon form).', '$R_2\\leftrightarrow R_3$; பின் $R_3\\to R_3-17R_2$ (படிக்கட்டு வடிவம்).', T`\sim\left[\begin{array}{ccc|c}1&5&7&13\\0&-1&-13&-25\\0&0&199&398\end{array}\right]`),
        s(1, 'Back-substitution: from the last row,', 'பின்னோக்குப் பிரதியிடல்: கடைசி நிரையிலிருந்து', T`199z=398\ \Rightarrow\ z=2`),
        s(1, 'Then', 'பின்', T`-y-13(2)=-25\Rightarrow y=-1;\quad x+5(-1)+7(2)=13\Rightarrow x=4\qquad (x,y,z)=(4,-1,2)`)] },
    { label: 'b', qen: 'Prove that the ellipse $x^2+4y^2=8$ and the hyperbola $x^2-2y^2=4$ intersect orthogonally.', qta: T`$x^2+4y^2=8$ என்ற நீள்வட்டமும் $x^2-2y^2=4$ என்ற அதிபரவளையமும் செங்குத்தாக வெட்டிக் கொள்ளும் என நிறுவுக.`,
      steps: [
        s(1, 'Solve the two equations for the common points $(x_1,y_1)$ (subtract):', 'வெட்டும் புள்ளிகள் $(x_1,y_1)$ (கழிக்க):', T`6y^2=4\Rightarrow y_1^2=\frac23,\qquad x_1^2=4+2y_1^2=\frac{16}{3}`),
        s(1, 'Slope of the ellipse at $(x_1,y_1)$.', '$(x_1,y_1)$ இல் நீள்வட்டத்தின் சாய்வு.', T`2x+8y\,y'=0\ \Rightarrow\ m_1=-\frac{x_1}{4y_1}`),
        s(1, 'Slope of the hyperbola at $(x_1,y_1)$.', '$(x_1,y_1)$ இல் அதிபரவளையத்தின் சாய்வு.', T`2x-4y\,y'=0\ \Rightarrow\ m_2=\frac{x_1}{2y_1}`),
        s(1, 'Product of slopes.', 'சாய்வுகளின் பெருக்கல்.', T`m_1m_2=-\frac{x_1^2}{8y_1^2}=-\frac{16/3}{8\cdot 2/3}=-1`),
        s(1, 'Hence the tangents are perpendicular: the curves intersect orthogonally.', 'தொடுகோடுகள் செங்குத்து; எனவே வளைவரைகள் செங்குத்தாக வெட்டுகின்றன.', T`\blacksquare`)] },
  ] },
  { n: 42, part: 4, marks: 5, choice: [
    { label: 'a', qen: 'Show that $\\left(\\dfrac{19-7i}{9+i}\\right)^{12}+\\left(\\dfrac{20-5i}{7-6i}\\right)^{12}$ is real.', qta: T`$\left(\dfrac{19-7i}{9+i}\right)^{12}+\left(\dfrac{20-5i}{7-6i}\right)^{12}$ என்பது மெய் எண் என நிறுவுக.`,
      steps: [
        s(2, 'Rationalise the first fraction.', 'முதல் பின்னத்தைப் பகுத்தறிவாக்குக.', T`\frac{19-7i}{9+i}=\frac{(19-7i)(9-i)}{82}=\frac{164-82i}{82}=2-i`),
        s(2, 'Rationalise the second fraction.', 'இரண்டாம் பின்னத்தைப் பகுத்தறிவாக்குக.', T`\frac{20-5i}{7-6i}=\frac{(20-5i)(7+6i)}{85}=\frac{170+85i}{85}=2+i`),
        s(1, 'The two numbers are conjugates, so the sum is $z^{12}+\\bar z^{12}=2\\,\\mathrm{Re}(z^{12})$, a real number.', 'இரண்டும் இணைக் கலப்பெண்கள்; கூட்டுத்தொகை $z^{12}+\\bar z^{12}=2\\,\\mathrm{Re}(z^{12})$ மெய்யெண்.',
          T`(2+i)^2=3+4i,\ (2+i)^4=-7+24i,\ (2+i)^{12}=11753-10296i\ \Rightarrow\ z^{12}+\bar z^{12}=23506\in\mathbb R`)] },
    { label: 'b', qen: 'Find the area of the region in the first quadrant bounded by the parabola $y^2=4x$, the line $x+y=3$ and the $y$-axis.', qta: T`பரவளையம் $y^2=4x$, கோடு $x+y=3$ மற்றும் $y$-அச்சு ஆகியவற்றால் முதல் கால் வட்டப் பகுதியில் அடைபடும் அரங்கத்தின் பரப்பைக் காண்க.`,
      svg: svgQ42b(),
      steps: [
        s(1, 'Intersection of the parabola and line: $y^2=4(3-y)\\Rightarrow(y+6)(y-2)=0$; in the first quadrant $y=2$, $x=1$.', 'பரவளையம், கோடு வெட்டுமிடம்: $y^2=4(3-y)\\Rightarrow(y+6)(y-2)=0$; முதல் கால்வட்டத்தில் $y=2$, $x=1$.', ''),
        s(2, 'For $0\\le x\\le1$ the line $y=3-x$ lies above the parabola $y=2\\sqrt x$.', '$0\\le x\\le1$ இல் கோடு $y=3-x$ பரவளையம் $y=2\\sqrt x$ இற்கு மேலே உள்ளது.', T`A=\int_0^1\big[(3-x)-2\sqrt x\big]dx`),
        s(2, 'Evaluate (area in square units).', 'மதிப்பிடுக (பரப்பு சதுர அலகுகளில்).', T`A=\Big[3x-\frac{x^2}{2}-\frac43x^{3/2}\Big]_0^1=3-\frac12-\frac43=\frac76`)] },
  ] },
  { n: 43, part: 4, marks: 5, choice: [
    { label: 'a', qen: 'Prove by vector method that $\\sin(\\alpha+\\beta)=\\sin\\alpha\\cos\\beta+\\cos\\alpha\\sin\\beta$.', qta: T`$\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta$ என வெக்டர் முறையில் நிறுவுக.`,
      steps: [
        s(1, 'Take unit vectors in the $xy$-plane (with $\\alpha,\\beta>0$, $\\alpha+\\beta<\\pi$): $\\vec a$ at angle $-\\alpha$ and $\\vec b$ at angle $\\beta$ with the $x$-axis. The angle between them is $\\alpha+\\beta$.', '$xy$-தளத்தில் ($\\alpha,\\beta>0$, $\\alpha+\\beta<\\pi$) அலகு வெக்டர்கள்: $\\vec a$ $x$-அச்சுடன் $-\\alpha$ கோணத்திலும், $\\vec b$ $\\beta$ கோணத்திலும் உள்ளன. அவற்றுக்கிடைப்பட்ட கோணம் $\\alpha+\\beta$.', T`\vec a=\cos\alpha\,\hat i-\sin\alpha\,\hat j,\qquad \vec b=\cos\beta\,\hat i+\sin\beta\,\hat j`),
        s(2, 'Cross product.', 'வெக்டர் பெருக்கல்.', T`\vec a\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\\ \cos\alpha&-\sin\alpha&0\\ \cos\beta&\sin\beta&0\end{vmatrix}=(\cos\alpha\sin\beta+\sin\alpha\cos\beta)\,\hat k`),
        s(1, 'Magnitude: $|\\vec a\\times\\vec b|=|\\vec a||\\vec b|\\sin(\\alpha+\\beta)=\\sin(\\alpha+\\beta)$.', 'எண்மதிப்பு: $|\\vec a\\times\\vec b|=|\\vec a||\\vec b|\\sin(\\alpha+\\beta)=\\sin(\\alpha+\\beta)$.', T`|\vec a\times\vec b|=\sin(\alpha+\beta)`),
        s(1, 'Equate the two expressions.', 'இரு கோவைகளையும் சமப்படுத்துக.', T`\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta\qquad\blacksquare`)] },
    { label: 'b', qen: 'Solve $\\dfrac{dy}{dx}+\\dfrac{y}{x\\log x}=\\dfrac{\\sin2x}{\\log x}$.', qta: T`தீர்வு காண்க: $\dfrac{dy}{dx}+\dfrac{y}{x\log x}=\dfrac{\sin2x}{\log x}$.`,
      steps: [
        s(1, 'Linear equation $\\dfrac{dy}{dx}+Py=Q$ with', '$\\dfrac{dy}{dx}+Py=Q$ என்ற நேரியல் சமன்பாடு; இங்கு', T`P=\frac{1}{x\log x},\qquad Q=\frac{\sin 2x}{\log x}`),
        s(1, '$\\int P\\,dx$ (put $u=\\log x$).', '$\\int P\\,dx$ ($u=\\log x$ எனப் பிரதியிட).', T`\int\frac{dx}{x\log x}=\log(\log x)`),
        s(1, 'Integrating factor.', 'தொகையீட்டுக் காரணி.', T`\text{I.F.}=e^{\log(\log x)}=\log x`),
        s(1, 'Solution: $y\\cdot\\text{I.F.}=\\int Q\\cdot\\text{I.F.}\\,dx$.', 'தீர்வு: $y\\cdot\\text{I.F.}=\\int Q\\cdot\\text{I.F.}\\,dx$.', T`y\log x=\int\sin2x\,dx`),
        s(1, 'General solution.', 'பொதுத் தீர்வு.', T`y\log x=-\frac{\cos2x}{2}+c`)] },
  ] },
  { n: 44, part: 4, marks: 5, choice: [
    { label: 'a', qen: 'Find the non-parametric form of vector equation and Cartesian equation of the plane passing through $(1,-2,4)$, perpendicular to the plane $x+2y-3z=11$ and parallel to the line $\\dfrac{x+7}{3}=\\dfrac{y+3}{-1}=\\dfrac z1$.', qta: T`$(1,-2,4)$ என்ற புள்ளி வழிச் செல்லும் $x+2y-3z=11$ என்ற தளத்திற்குச் செங்குத்தாகவும் $\dfrac{x+7}{3}=\dfrac{y+3}{-1}=\dfrac z1$ என்ற கோட்டிற்கு இணையாகவும் அமையும் தளத்தின் துணையலகு அல்லாத வெக்டர் சமன்பாடு மற்றும் கார்டீசியன் சமன்பாட்டைக் காண்க.`,
      steps: [
        s(1, 'Normal of the given plane $\\vec n_1=\\hat i+2\\hat j-3\\hat k$; direction of the line $\\vec b=3\\hat i-\\hat j+\\hat k$. The required plane contains the direction $\\vec n_1$ and $\\vec b$, so its normal is $\\vec n_1\\times\\vec b$.', 'கொடுத்த தளத்தின் செங்குத்து $\\vec n_1=\\hat i+2\\hat j-3\\hat k$; கோட்டின் திசை $\\vec b=3\\hat i-\\hat j+\\hat k$. தேவையான தளத்தின் செங்குத்து $\\vec n_1\\times\\vec b$.', ''),
        s(2, 'Compute the normal.', 'செங்குத்தைக் காண்க.', T`\vec n_1\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\\1&2&-3\\3&-1&1\end{vmatrix}=-\hat i-10\hat j-7\hat k\ \parallel\ \hat i+10\hat j+7\hat k`),
        s(1, 'Vector equation (non-parametric form) $\\vec r\\cdot\\vec n=\\vec a\\cdot\\vec n$ with $\\vec a=\\hat i-2\\hat j+4\\hat k$:', 'வெக்டர் சமன்பாடு (துணையலகு அல்லாத வடிவம்) $\\vec r\\cdot\\vec n=\\vec a\\cdot\\vec n$:', T`\vec r\cdot(\hat i+10\hat j+7\hat k)=1-20+28=9`),
        s(1, 'Cartesian equation.', 'கார்டீசியன் சமன்பாடு.', T`x+10y+7z=9`)] },
    { label: 'b', qen: 'A garden is to be laid out in a rectangular area and protected by wire fence. What is the largest possible area of the fenced garden with 40 metres of wire?', qta: T`ஒரு தோட்டம் செவ்வக வடிவில் அமைக்கப்பட்டு கம்பிவேலி மூலம் பாதுகாக்கப்பட வேண்டும். 40 மீட்டர் வேலிக் கம்பி மூலம் பாதுகாக்கப்படும் தோட்டத்தின் பெரும பரப்பினைக் காண்க.`,
      steps: [
        s(1, 'Let the length be $x$ and breadth $y$ metres; perimeter $2(x+y)=40$.', 'நீளம் $x$, அகலம் $y$ மீட்டர்; சுற்றளவு $2(x+y)=40$.', T`y=20-x`),
        s(1, 'Area as a function of $x$.', '$x$ இல் பரப்பு.', T`A(x)=x(20-x)=20x-x^2`),
        s(1, 'Critical point.', 'மாறுநிலைப் புள்ளி.', T`A'(x)=20-2x=0\ \Rightarrow\ x=10`),
        s(1, 'Second derivative test: $A^{\\prime\\prime}<0$, so the area is maximum at $x=10$.', 'இரண்டாம் வகைக்கெழுச் சோதனை: $A^{\\prime\\prime}<0$; எனவே $x=10$ இல் பரப்பு பெருமம்.', T`A''(x)=-2<0`),
        s(1, 'Largest area (a square $10\\times10$).', 'பெரும பரப்பு (சதுரம் $10\\times10$).', T`A_{\max}=10\times10=100\ \text{m}^2`)] },
  ] },
  { n: 45, part: 4, marks: 5, choice: [
    { label: 'a', qen: 'Solve the equation $x^4-10x^3+26x^2-10x+1=0$.', qta: T`$x^4-10x^3+26x^2-10x+1=0$ என்ற சமன்பாட்டைத் தீர்க்க.`,
      steps: [
        s(1, 'Reciprocal equation of even degree: divide by $x^2$.', 'இரட்டைப்படை படி பரிமாற்றுச் சமன்பாடு: $x^2$ ஆல் வகுக்க.', T`\left(x^2+\frac1{x^2}\right)-10\left(x+\frac1x\right)+26=0`),
        s(2, 'Put $y=x+\\dfrac1x$, so $x^2+\\dfrac1{x^2}=y^2-2$.', '$y=x+\\dfrac1x$ எனில் $x^2+\\dfrac1{x^2}=y^2-2$.', T`y^2-10y+24=0\ \Rightarrow\ (y-4)(y-6)=0\ \Rightarrow\ y=4,\ 6`),
        s(1, '$x+\\dfrac1x=4$:', '$x+\\dfrac1x=4$:', T`x^2-4x+1=0\ \Rightarrow\ x=2\pm\sqrt3`),
        s(1, '$x+\\dfrac1x=6$:', '$x+\\dfrac1x=6$:', T`x^2-6x+1=0\ \Rightarrow\ x=3\pm2\sqrt2`)] },
    { label: 'b', qen: 'A semi-elliptical archway over a one-way road has a height of 3 m and a width of 12 m. The truck has a width of 3 m and a height of 2.7 m. Will the truck clear the opening of the archway?', qta: T`ஒருவழிப்பாதையில் உள்ள அரை நீள்வட்ட வளைவின் உயரம் 3 மீ மற்றும் அகலம் 12 மீ. ஒரு சரக்கு வாகனத்தின் அகலம் 3 மீ மற்றும் உயரம் 2.7 மீ எனில் இந்த வாகனம் வளைவின் வழி செல்ல முடியுமா?`,
      svg: svgQ45b(),
      steps: [
        s(1, 'Take the centre of the base as origin: semi-major axis $a=6$, semi-minor axis $b=3$.', 'அடிப்பகுதியின் மையத்தை ஆதியாகக் கொள்க: $a=6$, $b=3$.', T`\frac{x^2}{36}+\frac{y^2}{9}=1,\quad y\ge0`),
        s(1, 'The truck (width 3 m, taken centred on the road) occupies $|x|\\le1.5$. The archway is lowest above the truck at $x=1.5$.', 'வாகனம் (அகலம் 3 மீ, சாலையின் மையத்தில்) $|x|\\le1.5$ இல் உள்ளது. $x=1.5$ இல் வளைவின் உயரம் குறைவு.', T`x=1.5`),
        s(2, 'Height of the arch there.', 'அங்கு வளைவின் உயரம்.', T`y^2=9\left(1-\frac{2.25}{36}\right)=\frac{135}{16}\ \Rightarrow\ y=\frac{3\sqrt{15}}{4}\approx2.905\ \text{m}`),
        s(1, 'Since $2.905>2.7$, the truck clears the archway.', '$2.905>2.7$ ஆதலால் வாகனம் வளைவின் வழியே செல்ல முடியும்.', T`2.905\ \text{m}>2.7\ \text{m}`)] },
  ] },
  { n: 46, part: 4, marks: 5, choice: [
    { label: 'a', qen: 'Suppose a person deposits \u20b910,000 in a bank account at the rate of 5% per annum compounded continuously. How much money will be in his bank account 18 months later?', qta: T`வருடத்திற்கு 5% தொடர் கூட்டு வீதத்தில் ஒருவர் ₹10,000 -த்தை வங்கிக் கணக்கில் முதலீடு செய்கிறார். 18 மாதங்களுக்குப் பின்னர் அவர் வங்கிக் கணக்கில் எவ்வளவு தொகை இருக்கும்?`,
      steps: [
        s(1, 'Continuous compounding: $A=Pe^{rt}$.', 'தொடர் கூட்டு வட்டி: $A=Pe^{rt}$.', T`A=Pe^{rt}`),
        s(1, 'Data: $P=10000$, $r=0.05$, $t=18/12=1.5$ years.', 'தரவு: $P=10000$, $r=0.05$, $t=18/12=1.5$ ஆண்டுகள்.', T`rt=0.05\times1.5=0.075`),
        s(1, 'Substitute.', 'பிரதியிட.', T`A=10000\,e^{0.075}`),
        s(1, '$e^{0.075}\\approx1.0779$.', '$e^{0.075}\\approx1.0779$.', T`A\approx10000\times1.0779`),
        s(1, 'Amount \u2248 \u20b910,779 (\u20b910,778.84 with the calculator value of $e^{0.075}$).', 'தொகை \u2248 \u20b910,779 (கணிப்பான் மதிப்பில் \u20b910,778.84).', T`A\approx 10779`)] },
    { label: 'b', qen: 'Prove that $p\\to(\\neg q\\vee r)\\equiv\\neg p\\vee(\\neg q\\vee r)$ using truth table.', qta: T`$p\to(\neg q\vee r)\equiv\neg p\vee(\neg q\vee r)$ என்பதை மெய்மை அட்டவணையைப் பயன்படுத்தி நிறுவுக.`,
      steps: [
        s(1, 'List all $2^3=8$ truth values of $p,q,r$ and compute $\\neg q$ and $\\neg q\\vee r$.', '$p,q,r$ இன் $2^3=8$ மெய்மை மதிப்புகளை எழுதி $\\neg q$, $\\neg q\\vee r$ காண்க.', ''),
        s(1, 'Compute $p\\to(\\neg q\\vee r)$ (false only when $p$ is T and $\\neg q\\vee r$ is F).', '$p\\to(\\neg q\\vee r)$ காண்க ($p$ உண்மை, $\\neg q\\vee r$ பொய் எனில் மட்டுமே பொய்).', ''),
        s(1, 'Compute $\\neg p$.', '$\\neg p$ காண்க.', ''),
        s(1, 'Compute $\\neg p\\vee(\\neg q\\vee r)$.', '$\\neg p\\vee(\\neg q\\vee r)$ காண்க.', truthTable()),
        s(1, 'The 6th and 8th columns are identical in every row, hence the two statements are equivalent.', '6, 8 ஆம் நெடுவரிசைகள் எல்லா வரிசைகளிலும் ஒரே மதிப்புடையவை; எனவே இரு கூற்றுகளும் சமானமானவை.', T`p\to(\neg q\vee r)\equiv\neg p\vee(\neg q\vee r)\qquad\blacksquare`)] },
  ] },
  { n: 47, part: 4, marks: 5, choice: [
    { label: 'a', qen: 'A random variable $X$ has the probability mass function $f(1)=k$, $f(2)=2k$, $f(3)=3k$, $f(4)=2k$, $f(5)=k^2$, $f(6)=2k^2$, $f(7)=7k^2+k$. Find (i) $k$ (ii) $P(X<4)$ (iii) $P(2<X<6)$ (iv) the minimum $x$ with $P(X\\le x)>\\dfrac12$.', qta: T`ஒரு சமவாய்ப்பு மாறி $X$ இன் நிகழ்தகவு நிறைச் சார்பு $f(1)=k$, $f(2)=2k$, $f(3)=3k$, $f(4)=2k$, $f(5)=k^2$, $f(6)=2k^2$, $f(7)=7k^2+k$. காண்க: (i) $k$ (ii) $P(X<4)$ (iii) $P(2<X<6)$ (iv) $P(X\le x)>\dfrac12$ ஆக அமையும் $x$ -ன் குறைந்தபட்ச மதிப்பு.`,
      steps: [
        s(1, '(i) $\\sum f(x)=1$; $k=-1$ is rejected since $f(x)\\ge0$.', '(i) $\\sum f(x)=1$; $f(x)\\ge0$ ஆதலால் $k=-1$ ஏற்கப்படாது.', T`9k+10k^2=1\Rightarrow(10k-1)(k+1)=0\Rightarrow k=\frac1{10}`),
        s(1, 'Probability table.', 'நிகழ்தகவு அட்டவணை.', T`\begin{array}{c|ccccccc}x&1&2&3&4&5&6&7\\\hline f(x)&0.1&0.2&0.3&0.2&0.01&0.02&0.17\end{array}`),
        s(1, '(ii)', '(ii)', T`P(X<4)=f(1)+f(2)+f(3)=0.1+0.2+0.3=0.6=\frac35`),
        s(1, '(iii)', '(iii)', T`P(2<X<6)=f(3)+f(4)+f(5)=0.3+0.2+0.01=0.51`),
        s(1, '(iv) Cumulative probabilities $F(1)=0.1,\\ F(2)=0.3,\\ F(3)=0.6>\\tfrac12$.', '(iv) திரள் நிகழ்தகவுகள் $F(1)=0.1,\\ F(2)=0.3,\\ F(3)=0.6>\\tfrac12$.', T`x_{\min}=3`)] },
    { label: 'b', qen: 'Find the centre, vertices and foci of the ellipse $13x^2+49y^2+182x-98y+49=0$.', qta: T`$13x^2+49y^2+182x-98y+49=0$ என்ற நீள்வட்டத்தின் மையம், முனைகள் மற்றும் குவியங்களைக் காண்க.`,
      steps: [
        s(2, 'Complete the squares.', 'வர்க்கப் பூர்த்தி செய்க.', T`13(x^2+14x)+49(y^2-2y)=-49\ \Rightarrow\ 13(x+7)^2+49(y-1)^2=637`),
        s(1, 'Standard form (divide by 637).', 'நிலையான வடிவம் (637 ஆல் வகுக்க).', T`\frac{(x+7)^2}{49}+\frac{(y-1)^2}{13}=1,\quad a^2=49,\ b^2=13,\ c^2=a^2-b^2=36`),
        s(1, 'Centre $C$ and vertices $V$ (major axis parallel to the $x$-axis, $a=7$).', 'மையம் $C$, முனைகள் $V$ (பெரிய அச்சு $x$-அச்சுக்கு இணை, $a=7$).', T`C=(-7,1);\quad V=(-7\pm7,\,1)=(0,1),\ (-14,1)`),
        s(1, 'Foci $F=(h\\pm c,k)$ with $c=6$.', 'குவியங்கள் $F=(h\\pm c,k)$, $c=6$.', T`F=(-7\pm6,\,1)=(-1,1),\ (-13,1)`)] },
  ] },
];

module.exports = { part4 };
