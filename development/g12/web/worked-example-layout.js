/* Alternate TeX layouts for wide worked-example displays. The source expression remains in MathML.
   Keep each matrix entry on one line: wrap between whole matrices, never inside a cell. */
const workedExampleLayoutRoutes = new Set(["g12-ch1-example-1.1", "g12-ch1-example-1.10", "g12-ch1-example-1.11", "g12-ch1-example-1.12", "g12-ch1-example-1.13", "g12-ch1-example-1.14", "g12-ch1-example-1.15", "g12-ch1-example-1.16", "g12-ch1-example-1.17", "g12-ch1-example-1.18", "g12-ch1-example-1.19", "g12-ch1-example-1.2", "g12-ch1-example-1.20", "g12-ch1-example-1.21", "g12-ch1-example-1.22", "g12-ch1-example-1.23", "g12-ch1-example-1.24", "g12-ch1-example-1.25", "g12-ch1-example-1.26", "g12-ch1-example-1.27", "g12-ch1-example-1.28", "g12-ch1-example-1.29", "g12-ch1-example-1.3", "g12-ch1-example-1.30", "g12-ch1-example-1.31", "g12-ch1-example-1.32", "g12-ch1-example-1.33", "g12-ch1-example-1.34", "g12-ch1-example-1.35", "g12-ch1-example-1.36", "g12-ch1-example-1.37", "g12-ch1-example-1.38", "g12-ch1-example-1.39", "g12-ch1-example-1.4", "g12-ch1-example-1.40", "g12-ch1-example-1.5", "g12-ch1-example-1.6", "g12-ch1-example-1.7", "g12-ch1-example-1.8", "g12-ch1-example-1.9", "g12-ch10-example-10.1", "g12-ch10-example-10.10", "g12-ch10-example-10.11", "g12-ch10-example-10.12", "g12-ch10-example-10.13", "g12-ch10-example-10.14", "g12-ch10-example-10.15", "g12-ch10-example-10.16", "g12-ch10-example-10.17", "g12-ch10-example-10.18", "g12-ch10-example-10.19", "g12-ch10-example-10.2", "g12-ch10-example-10.20", "g12-ch10-example-10.21", "g12-ch10-example-10.22", "g12-ch10-example-10.23", "g12-ch10-example-10.24", "g12-ch10-example-10.25", "g12-ch10-example-10.26", "g12-ch10-example-10.27", "g12-ch10-example-10.28", "g12-ch10-example-10.29", "g12-ch10-example-10.3", "g12-ch10-example-10.30", "g12-ch10-example-10.4", "g12-ch10-example-10.5", "g12-ch10-example-10.6", "g12-ch10-example-10.7", "g12-ch10-example-10.8", "g12-ch10-example-10.9", "g12-ch11-example-11.1", "g12-ch11-example-11.10", "g12-ch11-example-11.11", "g12-ch11-example-11.12", "g12-ch11-example-11.13", "g12-ch11-example-11.14", "g12-ch11-example-11.15", "g12-ch11-example-11.16", "g12-ch11-example-11.17", "g12-ch11-example-11.18", "g12-ch11-example-11.19", "g12-ch11-example-11.2", "g12-ch11-example-11.21", "g12-ch11-example-11.3", "g12-ch11-example-11.4", "g12-ch11-example-11.5", "g12-ch11-example-11.6", "g12-ch11-example-11.7", "g12-ch11-example-11.8", "g12-ch11-example-11.9", "g12-ch12-example-12.1", "g12-ch12-example-12.10", "g12-ch12-example-12.12", "g12-ch12-example-12.13", "g12-ch12-example-12.14", "g12-ch12-example-12.15", "g12-ch12-example-12.16", "g12-ch12-example-12.17", "g12-ch12-example-12.18", "g12-ch12-example-12.19", "g12-ch12-example-12.2", "g12-ch12-example-12.3", "g12-ch12-example-12.4", "g12-ch12-example-12.5", "g12-ch12-example-12.6", "g12-ch12-example-12.7", "g12-ch12-example-12.8", "g12-ch12-example-12.9", "g12-ch2-example-2.1", "g12-ch2-example-2.10", "g12-ch2-example-2.11", "g12-ch2-example-2.12", "g12-ch2-example-2.13", "g12-ch2-example-2.14", "g12-ch2-example-2.15", "g12-ch2-example-2.16", "g12-ch2-example-2.17", "g12-ch2-example-2.18", "g12-ch2-example-2.19", "g12-ch2-example-2.2", "g12-ch2-example-2.20", "g12-ch2-example-2.21", "g12-ch2-example-2.22", "g12-ch2-example-2.23", "g12-ch2-example-2.24", "g12-ch2-example-2.25", "g12-ch2-example-2.26", "g12-ch2-example-2.27", "g12-ch2-example-2.28", "g12-ch2-example-2.29", "g12-ch2-example-2.3", "g12-ch2-example-2.30", "g12-ch2-example-2.31", "g12-ch2-example-2.32", "g12-ch2-example-2.33", "g12-ch2-example-2.34", "g12-ch2-example-2.35", "g12-ch2-example-2.36", "g12-ch2-example-2.4", "g12-ch2-example-2.5", "g12-ch2-example-2.6", "g12-ch2-example-2.7", "g12-ch2-example-2.8", "g12-ch2-example-2.9", "g12-ch3-example-3.1", "g12-ch3-example-3.10", "g12-ch3-example-3.11", "g12-ch3-example-3.12", "g12-ch3-example-3.13", "g12-ch3-example-3.14", "g12-ch3-example-3.15", "g12-ch3-example-3.16", "g12-ch3-example-3.17", "g12-ch3-example-3.18", "g12-ch3-example-3.19", "g12-ch3-example-3.2", "g12-ch3-example-3.20", "g12-ch3-example-3.21", "g12-ch3-example-3.22", "g12-ch3-example-3.23", "g12-ch3-example-3.24", "g12-ch3-example-3.25", "g12-ch3-example-3.26", "g12-ch3-example-3.27", "g12-ch3-example-3.28", "g12-ch3-example-3.29", "g12-ch3-example-3.3", "g12-ch3-example-3.30", "g12-ch3-example-3.31", "g12-ch3-example-3.4", "g12-ch3-example-3.5", "g12-ch3-example-3.6", "g12-ch3-example-3.7", "g12-ch3-example-3.8", "g12-ch3-example-3.9", "g12-ch4-example-4.1", "g12-ch4-example-4.10", "g12-ch4-example-4.11", "g12-ch4-example-4.12", "g12-ch4-example-4.13", "g12-ch4-example-4.14", "g12-ch4-example-4.15", "g12-ch4-example-4.16", "g12-ch4-example-4.17", "g12-ch4-example-4.18", "g12-ch4-example-4.19", "g12-ch4-example-4.2", "g12-ch4-example-4.20", "g12-ch4-example-4.21", "g12-ch4-example-4.22", "g12-ch4-example-4.23", "g12-ch4-example-4.24", "g12-ch4-example-4.25", "g12-ch4-example-4.26", "g12-ch4-example-4.27", "g12-ch4-example-4.28", "g12-ch4-example-4.29", "g12-ch4-example-4.3", "g12-ch4-example-4.4", "g12-ch4-example-4.5", "g12-ch4-example-4.6", "g12-ch4-example-4.7", "g12-ch4-example-4.8", "g12-ch4-example-4.9", "g12-ch5-example-5.1", "g12-ch5-example-5.10", "g12-ch5-example-5.11", "g12-ch5-example-5.12", "g12-ch5-example-5.13", "g12-ch5-example-5.14", "g12-ch5-example-5.15", "g12-ch5-example-5.16", "g12-ch5-example-5.17", "g12-ch5-example-5.18", "g12-ch5-example-5.19", "g12-ch5-example-5.2", "g12-ch5-example-5.20", "g12-ch5-example-5.21", "g12-ch5-example-5.22", "g12-ch5-example-5.23", "g12-ch5-example-5.24", "g12-ch5-example-5.25", "g12-ch5-example-5.26", "g12-ch5-example-5.27", "g12-ch5-example-5.28", "g12-ch5-example-5.29", "g12-ch5-example-5.3", "g12-ch5-example-5.30", "g12-ch5-example-5.31", "g12-ch5-example-5.32", "g12-ch5-example-5.33", "g12-ch5-example-5.34", "g12-ch5-example-5.35", "g12-ch5-example-5.36", "g12-ch5-example-5.37", "g12-ch5-example-5.38", "g12-ch5-example-5.39", "g12-ch5-example-5.4", "g12-ch5-example-5.40", "g12-ch5-example-5.41", "g12-ch5-example-5.5", "g12-ch5-example-5.6", "g12-ch5-example-5.7", "g12-ch5-example-5.8", "g12-ch5-example-5.9"]);
const workedExampleLayouts = new Map([
  [
    "A^2 = \\begin{bmatrix} 22 & 27 \\\\ 18 & 31 \\end{bmatrix}, \\quad \\begin{bmatrix} 22+4x+y & 27+3x \\\\ 18+2x & 31+5x+y \\end{bmatrix} = \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}",
    "\\begin{gathered}A^2 = \\begin{bmatrix} 22 & 27 \\\\ 18 & 31 \\end{bmatrix}, \\quad\\\\\\begin{bmatrix} 22+4x+y & 27+3x \\\\ 18+2x & 31+5x+y \\end{bmatrix}\\\\= \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\begin{bmatrix} 3 & 1 & 4 \\\\ 2 & 0 & -1 \\\\ 5 & 2 & 1 \\end{bmatrix} &\\xrightarrow{R_1 \\to \\frac{1}{3}R_1} \\begin{bmatrix} 1 & \\frac{1}{3} & \\frac{4}{3} \\\\ 2 & 0 & -1 \\\\ 5 & 2 & 1 \\end{bmatrix} \\xrightarrow{\\substack{R_2 \\to R_2 - 2R_1 \\\\ R_3 \\to R_3 - 5R_1}} \\begin{bmatrix} 1 & \\frac{1}{3} & \\frac{4}{3} \\\\ 0 & -\\frac{2}{3} & -\\frac{11}{3} \\\\ 0 & \\frac{1}{3} & -\\frac{17}{3} \\end{bmatrix} \\\\ &\\xrightarrow{R_2 \\to -\\frac{3}{2}R_2} \\begin{bmatrix} 1 & \\frac{1}{3} & \\frac{4}{3} \\\\ 0 & 1 & \\frac{11}{2} \\\\ 0 & \\frac{1}{3} & -\\frac{17}{3} \\end{bmatrix} \\xrightarrow{\\substack{R_1 \\to R_1 - \\frac{1}{3}R_2 \\\\ R_3 \\to R_3 - \\frac{1}{3}R_2}} \\begin{bmatrix} 1 & 0 & -\\frac{1}{2} \\\\ 0 & 1 & \\frac{11}{2} \\\\ 0 & 0 & -\\frac{15}{2} \\end{bmatrix} \\\\ &\\xrightarrow{R_3 \\to -\\frac{2}{15}R_3} \\begin{bmatrix} 1 & 0 & -\\frac{1}{2} \\\\ 0 & 1 & \\frac{11}{2} \\\\ 0 & 0 & 1 \\end{bmatrix} \\xrightarrow{\\substack{R_1 \\to R_1 + \\frac{1}{2}R_3 \\\\ R_2 \\to R_2 - \\frac{11}{2}R_3}} \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} \\end{aligned}",
    "\\begin{gathered}\\begin{bmatrix} 3 & 1 & 4 \\\\ 2 & 0 & -1 \\\\ 5 & 2 & 1 \\end{bmatrix}\\\\\\xrightarrow{R_1 \\to \\frac{1}{3}R_1} \\begin{bmatrix} 1 & \\frac{1}{3} & \\frac{4}{3} \\\\ 2 & 0 & -1 \\\\ 5 & 2 & 1 \\end{bmatrix}\\\\\\xrightarrow{\\substack{R_2 \\to R_2 - 2R_1 \\\\ R_3 \\to R_3 - 5R_1}} \\begin{bmatrix} 1 & \\frac{1}{3} & \\frac{4}{3} \\\\ 0 & -\\frac{2}{3} & -\\frac{11}{3} \\\\ 0 & \\frac{1}{3} & -\\frac{17}{3} \\end{bmatrix}\\\\\\xrightarrow{R_2 \\to -\\frac{3}{2}R_2} \\begin{bmatrix} 1 & \\frac{1}{3} & \\frac{4}{3} \\\\ 0 & 1 & \\frac{11}{2} \\\\ 0 & \\frac{1}{3} & -\\frac{17}{3} \\end{bmatrix}\\\\\\xrightarrow{\\substack{R_1 \\to R_1 - \\frac{1}{3}R_2 \\\\ R_3 \\to R_3 - \\frac{1}{3}R_2}} \\begin{bmatrix} 1 & 0 & -\\frac{1}{2} \\\\ 0 & 1 & \\frac{11}{2} \\\\ 0 & 0 & -\\frac{15}{2} \\end{bmatrix}\\\\\\xrightarrow{R_3 \\to -\\frac{2}{15}R_3} \\begin{bmatrix} 1 & 0 & -\\frac{1}{2} \\\\ 0 & 1 & \\frac{11}{2} \\\\ 0 & 0 & 1 \\end{bmatrix}\\\\\\xrightarrow{\\substack{R_1 \\to R_1 + \\frac{1}{2}R_3 \\\\ R_2 \\to R_2 - \\frac{11}{2}R_3}} \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\Delta &= \\begin{vmatrix} 100 & 10 & 1 \\\\ 400 & 20 & 1 \\\\ 1600 & 40 & 1 \\end{vmatrix} = -6000, \\quad \\Delta_1 = \\begin{vmatrix} 8 & 10 & 1 \\\\ 16 & 20 & 1 \\\\ 22 & 40 & 1 \\end{vmatrix} = 100 \\\\ \\Delta_2 &= \\begin{vmatrix} 100 & 8 & 1 \\\\ 400 & 16 & 1 \\\\ 1600 & 22 & 1 \\end{vmatrix} = -7800, \\quad \\Delta_3 = \\begin{vmatrix} 100 & 10 & 8 \\\\ 400 & 20 & 16 \\\\ 1600 & 40 & 22 \\end{vmatrix} = 20000 \\end{aligned}",
    "\\begin{gathered}\\Delta = \\begin{vmatrix} 100 & 10 & 1 \\\\ 400 & 20 & 1 \\\\ 1600 & 40 & 1 \\end{vmatrix} = -6000,\\\\\\quad \\Delta_1 = \\begin{vmatrix} 8 & 10 & 1 \\\\ 16 & 20 & 1 \\\\ 22 & 40 & 1 \\end{vmatrix} = 100\\\\\\Delta_2 = \\begin{vmatrix} 100 & 8 & 1 \\\\ 400 & 16 & 1 \\\\ 1600 & 22 & 1 \\end{vmatrix} = -7800,\\\\\\quad \\Delta_3 = \\begin{vmatrix} 100 & 10 & 8 \\\\ 400 & 20 & 16 \\\\ 1600 & 40 & 22 \\end{vmatrix}\\\\= 20000\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{(i) } & \\frac{|2+i|}{|-1+2i|} = \\frac{\\sqrt{5}}{\\sqrt{5}} = 1 \\\\ \\text{(ii) } & |\\overline{1+i}|\\,|2+3i|\\,|4i-3| = \\sqrt{2}\\cdot\\sqrt{13}\\cdot 5 = 5\\sqrt{26} \\\\ \\text{(iii) } & \\frac{|i|\\,|2+i|^3}{|1+i|^2} = \\frac{1\\cdot (\\sqrt{5})^3}{(\\sqrt{2})^2} = \\frac{5\\sqrt{5}}{2} \\end{aligned}",
    "\\begin{gathered}\\text{(i) }  \\frac{|2+i|}{|-1+2i|} = \\frac{\\sqrt{5}}{\\sqrt{5}} = 1\\\\\\text{(ii) }  |\\overline{1+i}|\\,|2+3i|\\,|4i-3|\\\\= \\sqrt{2}\\cdot\\sqrt{13}\\cdot 5 = 5\\sqrt{26}\\\\\\text{(iii) }  \\frac{|i|\\,|2+i|^3}{|1+i|^2} = \\frac{1\\cdot (\\sqrt{5})^3}{(\\sqrt{2})^2}\\\\= \\frac{5\\sqrt{5}}{2}\\end{gathered}"
  ],
  [
    "z^2 = \\frac{1}{z} \\implies z^3 = 1 \\text{ (பூச்சியமற்ற மூன்று தீர்வுகள்: } 1, \\omega, \\omega^2\\text{)}",
    "\\begin{gathered}z^2 = \\frac{1}{z} \\implies z^3 = 1\\\\ \\text{ (பூச்சியமற்ற மூன்று தீர்வுகள்: }\\\\ 1, \\omega, \\omega^2\\text{)}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{(i) } & \\sqrt{x^2+y^2} = \\sqrt{x^2+(y-1)^2} \\implies x^2+y^2 = x^2+y^2-2y+1 \\implies 2y - 1 = 0 \\\\ \\text{(ii) } & |(2x-3) + i(2y-1)|^2 = 9 \\implies (2x-3)^2 + (2y-1)^2 = 9 \\implies 4x^2 + 4y^2 - 12x - 4y + 1 = 0 \\end{aligned}",
    "\\begin{gathered}\\text{(i) }  \\sqrt{x^2+y^2}\\\\= \\sqrt{x^2+(y-1)^2} \\implies x^2\\\\+y^2 = x^2+y^2-2y+1\\\\\\implies 2y - 1 = 0\\\\\\text{(ii) }  |(2x-3) + i(2y-1)|^2 = 9\\\\\\implies (2x-3)^2 + (2y-1)^2\\\\= 9 \\implies 4x^2 + 4y^2 - 12x\\\\- 4y + 1 = 0\\end{gathered}"
  ],
  [
    "\\begin{aligned} z^n + \\frac{1}{z^n} &= (\\cos n\\theta + i\\sin n\\theta) + (\\cos n\\theta - i\\sin n\\theta) = 2\\cos n\\theta \\\\ z^n - \\frac{1}{z^n} &= (\\cos n\\theta + i\\sin n\\theta) - (\\cos n\\theta - i\\sin n\\theta) = 2i\\sin n\\theta \\end{aligned}",
    "\\begin{gathered}z^n + \\frac{1}{z^n} = (\\cos n\\theta + i\\sin n\\theta)\\\\+ (\\cos n\\theta - i\\sin n\\theta) = 2\\cos n\\theta\\\\z^n - \\frac{1}{z^n} = (\\cos n\\theta + i\\sin n\\theta)\\\\- (\\cos n\\theta - i\\sin n\\theta)\\\\= 2i\\sin n\\theta\\end{gathered}"
  ],
  [
    "\\begin{aligned} k=0: &\\; z = 1 \\\\ k=1: &\\; z = \\cos\\frac{2\\pi}{3} + i\\sin\\frac{2\\pi}{3} = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2} = \\omega \\\\ k=2: &\\; z = \\cos\\frac{4\\pi}{3} + i\\sin\\frac{4\\pi}{3} = -\\frac{1}{2} - i\\frac{\\sqrt{3}}{2} = \\omega^2 \\end{aligned}",
    "\\begin{gathered}k=0: \\; z = 1\\\\k=1: \\; z = \\cos\\frac{2\\pi}{3} + i\\sin\\frac{2\\pi}{3}\\\\= -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2} = \\omega\\\\k=2: \\; z = \\cos\\frac{4\\pi}{3} + i\\sin\\frac{4\\pi}{3}\\\\= -\\frac{1}{2} - i\\frac{\\sqrt{3}}{2} = \\omega^2\\end{gathered}"
  ],
  [
    "\\begin{aligned} k=0: &\\; 2\\left(\\cos\\left(-\\frac{\\pi}{6}\\right)+i\\sin\\left(-\\frac{\\pi}{6}\\right)\\right) = \\sqrt{3} - i \\\\ k=1: &\\; 2\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right) = 2i \\\\ k=2: &\\; 2\\left(\\cos\\frac{7\\pi}{6}+i\\sin\\frac{7\\pi}{6}\\right) = -\\sqrt{3} - i \\end{aligned}",
    "\\begin{gathered}k=0: \\;\\\\2\\left(\\cos\\left(-\\frac{\\pi}{6}\\right)+i\\sin\\left(-\\frac{\\pi}{6}\\right)\\right)\\\\= \\sqrt{3} - i\\\\k=1: \\; 2\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)\\\\= 2i\\\\k=2: \\; 2\\left(\\cos\\frac{7\\pi}{6}+i\\sin\\frac{7\\pi}{6}\\right)\\\\= -\\sqrt{3} - i\\end{gathered}"
  ],
  [
    "\\begin{aligned} k=0: &\\; 2^{1/3}\\left(\\cos\\frac{\\pi}{18} + i\\sin\\frac{\\pi}{18}\\right) \\\\ k=1: &\\; 2^{1/3}\\left(\\cos\\frac{13\\pi}{18} + i\\sin\\frac{13\\pi}{18}\\right) \\\\ k=2: &\\; 2^{1/3}\\left(\\cos\\frac{25\\pi}{18} + i\\sin\\frac{25\\pi}{18}\\right) = 2^{1/3}\\left(-\\cos\\frac{7\\pi}{18} - i\\sin\\frac{7\\pi}{18}\\right) \\end{aligned}",
    "\\begin{gathered}k=0: \\;\\\\2^{1/3}\\left(\\cos\\frac{\\pi}{18} + i\\sin\\frac{\\pi}{18}\\right)\\\\k=1: \\;\\\\2^{1/3}\\left(\\cos\\frac{13\\pi}{18} + i\\sin\\frac{13\\pi}{18}\\right)\\\\k=2: \\;\\\\2^{1/3}\\left(\\cos\\frac{25\\pi}{18} + i\\sin\\frac{25\\pi}{18}\\right)\\\\= 2^{1/3}\\left(-\\cos\\frac{7\\pi}{18} - i\\sin\\frac{7\\pi}{18}\\right)\\end{gathered}"
  ],
  [
    "\\begin{aligned} z_2 &= z_1 e^{i\\frac{2\\pi}{3}} = (1+i\\sqrt{3})\\left(-\\frac{1}{2}+i\\frac{\\sqrt{3}}{2}\\right) = -2 \\\\ z_3 &= z_2 e^{i\\frac{2\\pi}{3}} = -2\\left(-\\frac{1}{2}+i\\frac{\\sqrt{3}}{2}\\right) = 1 - i\\sqrt{3} \\end{aligned}",
    "\\begin{gathered}z_2 = z_1 e^{i\\frac{2\\pi}{3}} = (1\\\\+i\\sqrt{3})\\left(-\\frac{1}{2}+i\\frac{\\sqrt{3}}{2}\\right) = -2\\\\z_3 = z_2 e^{i\\frac{2\\pi}{3}} =\\\\-2\\left(-\\frac{1}{2}+i\\frac{\\sqrt{3}}{2}\\right) = 1 - i\\sqrt{3}\\end{gathered}"
  ],
  [
    "\\begin{aligned} S &= (\\alpha+2)+(\\beta+2) = -\\frac{43}{17} + 4 = \\frac{25}{17} \\\\ P &= (\\alpha+2)(\\beta+2) = \\alpha\\beta + 2(\\alpha+\\beta) + 4 = -\\frac{73}{17} + 2\\left(-\\frac{43}{17}\\right) + 4 = -\\frac{91}{17} \\end{aligned}",
    "\\begin{gathered}S = (\\alpha+2)+(\\beta+2) = -\\frac{43}{17}\\\\+ 4 = \\frac{25}{17}\\\\P = (\\alpha+2)(\\beta+2) = \\alpha\\beta\\\\+ 2(\\alpha+\\beta) + 4 = -\\frac{73}{17}\\\\+ 2\\left(-\\frac{43}{17}\\right) + 4 = -\\frac{91}{17}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\alpha^2 + \\beta^2 &= (\\alpha+\\beta)^2 - 2\\alpha\\beta = \\frac{49}{4} - 13 = -\\frac{3}{4} \\\\ \\alpha^2\\beta^2 &= (\\alpha\\beta)^2 = \\frac{169}{4} \\end{aligned}",
    "\\begin{gathered}\\alpha^2 + \\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta\\\\= \\frac{49}{4} - 13 = -\\frac{3}{4}\\\\\\alpha^2\\beta^2 = (\\alpha\\beta)^2 = \\frac{169}{4}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\Sigma_1' &= \\alpha^2+\\beta^2+\\gamma^2 = \\Sigma_1^2 - 2\\Sigma_2 = a^2 - 2b \\\\ \\Sigma_2' &= \\alpha^2\\beta^2+\\beta^2\\gamma^2+\\gamma^2\\alpha^2 = \\Sigma_2^2 - 2\\Sigma_3\\Sigma_1 = b^2 - 2ca \\\\ \\Sigma_3' &= \\alpha^2\\beta^2\\gamma^2 = c^2 \\end{aligned}",
    "\\begin{gathered}\\Sigma_1' = \\alpha^2+\\beta^2+\\gamma^2 = \\Sigma_1^2\\\\- 2\\Sigma_2 = a^2 - 2b\\\\\\Sigma_2' = \\alpha^2\\beta^2+\\beta^2\\gamma^2+\\gamma^2\\alpha^2\\\\= \\Sigma_2^2 - 2\\Sigma_3\\Sigma_1 = b^2 - 2ca\\\\\\Sigma_3' = \\alpha^2\\beta^2\\gamma^2 = c^2\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{(i) } & \\sin^{-1}\\left(\\frac{1}{\\sqrt{2}}\\right) = \\frac{\\pi}{4} \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] \\\\ \\text{(ii) } & \\sin^{-1}\\left(\\sin\\left(-\\frac{\\pi}{3}\\right)\\right) = -\\frac{\\pi}{3} \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] \\\\ \\text{(iii) } & \\sin^{-1}\\left(\\sin\\frac{5\\pi}{6}\\right) = \\sin^{-1}\\left(\\sin\\left(\\pi-\\frac{\\pi}{6}\\right)\\right) = \\sin^{-1}\\left(\\sin\\frac{\\pi}{6}\\right) = \\frac{\\pi}{6} \\end{aligned}",
    "\\begin{gathered}\\text{(i) }  \\sin^{-1}\\left(\\frac{1}{\\sqrt{2}}\\right) = \\frac{\\pi}{4}\\\\\\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]\\\\\\text{(ii) }  \\sin^{-1}\\left(\\sin\\left(-\\frac{\\pi}{3}\\right)\\right) = -\\frac{\\pi}{3}\\\\\\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]\\\\\\text{(iii) }  \\sin^{-1}\\left(\\sin\\frac{5\\pi}{6}\\right)\\\\= \\sin^{-1}\\left(\\sin\\left(\\pi-\\frac{\\pi}{6}\\right)\\right)\\\\= \\sin^{-1}\\left(\\sin\\frac{\\pi}{6}\\right) = \\frac{\\pi}{6}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{(i) } & \\cos^{-1}\\left(-\\frac{1}{\\sqrt{2}}\\right) = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4} \\in [0, \\pi] \\\\ \\text{(ii) } & \\cos^{-1}\\left(\\cos\\left(-\\frac{\\pi}{3}\\right)\\right) = \\cos^{-1}\\left(\\cos\\frac{\\pi}{3}\\right) = \\frac{\\pi}{3} \\in [0, \\pi] \\\\ \\text{(iii) } & \\cos^{-1}\\left(\\cos\\frac{7\\pi}{6}\\right) = \\cos^{-1}\\left(\\cos\\left(2\\pi - \\frac{5\\pi}{6}\\right)\\right) = \\cos^{-1}\\left(\\cos\\frac{5\\pi}{6}\\right) = \\frac{5\\pi}{6} \\end{aligned}",
    "\\begin{gathered}\\text{(i) }  \\cos^{-1}\\left(-\\frac{1}{\\sqrt{2}}\\right) = \\pi - \\frac{\\pi}{4}\\\\= \\frac{3\\pi}{4} \\in [0, \\pi]\\\\\\text{(ii) }  \\cos^{-1}\\left(\\cos\\left(-\\frac{\\pi}{3}\\right)\\right)\\\\= \\cos^{-1}\\left(\\cos\\frac{\\pi}{3}\\right) = \\frac{\\pi}{3} \\in [0, \\pi]\\\\\\text{(iii) }  \\cos^{-1}\\left(\\cos\\frac{7\\pi}{6}\\right)\\\\= \\cos^{-1}\\left(\\cos\\left(2\\pi - \\frac{5\\pi}{6}\\right)\\right)\\\\= \\cos^{-1}\\left(\\cos\\frac{5\\pi}{6}\\right) = \\frac{5\\pi}{6}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{(i) } & \\tan^{-1}(-\\sqrt{3}) = -\\frac{\\pi}{3} \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right) \\\\ \\text{(ii) } & \\tan\\frac{3\\pi}{5} = \\tan\\left(\\frac{3\\pi}{5}-\\pi\\right) = \\tan\\left(-\\frac{2\\pi}{5}\\right) \\implies \\tan^{-1}\\left(\\tan\\frac{3\\pi}{5}\\right) = -\\frac{2\\pi}{5} \\\\ \\text{(iii) } & \\tan(\\tan^{-1}(2019)) = 2019 \\quad (\\text{ஏனெனில் } 2019 \\in \\mathbb{R}) \\end{aligned}",
    "\\begin{gathered}\\text{(i) }  \\tan^{-1}(-\\sqrt{3}) = -\\frac{\\pi}{3}\\\\\\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)\\\\\\text{(ii) }  \\tan\\frac{3\\pi}{5} = \\tan\\left(\\frac{3\\pi}{5}-\\pi\\right)\\\\= \\tan\\left(-\\frac{2\\pi}{5}\\right)\\\\\\implies \\tan^{-1}\\left(\\tan\\frac{3\\pi}{5}\\right) = -\\frac{2\\pi}{5}\\\\\\text{(iii) }  \\tan(\\tan^{-1}(2019)) = 2019\\\\\\quad (\\text{ஏனெனில் } 2019 \\in \\mathbb{R})\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{(i) } & \\cos\\frac{13\\pi}{3} = \\cos\\left(4\\pi+\\frac{\\pi}{3}\\right) = \\cos\\frac{\\pi}{3} \\implies \\cos^{-1}\\left(\\cos\\frac{13\\pi}{3}\\right) = \\frac{\\pi}{3} \\in [0,\\pi] \\\\ \\text{(ii) } & \\tan\\frac{3\\pi}{4} = \\tan\\left(\\pi-\\frac{\\pi}{4}\\right) = \\tan\\left(-\\frac{\\pi}{4}\\right) \\implies \\tan^{-1}\\left(\\tan\\frac{3\\pi}{4}\\right) = -\\frac{\\pi}{4} \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right) \\\\ \\text{(iii) } & \\sec\\frac{5\\pi}{3} = \\sec\\left(2\\pi-\\frac{\\pi}{3}\\right) = \\sec\\frac{\\pi}{3} \\implies \\sec^{-1}\\left(\\sec\\frac{5\\pi}{3}\\right) = \\frac{\\pi}{3} \\in [0,\\pi]\\setminus\\left\\{\\frac{\\pi}{2}\\right\\} \\\\ \\text{(iv) } & \\sin 10 = \\sin(3\\pi + (10-3\\pi)) = -\\sin(10-3\\pi) = \\sin(3\\pi-10) \\implies \\sin^{-1}[\\sin 10] = 3\\pi - 10 \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] \\end{aligned}",
    "\\begin{gathered}\\text{(i) }  \\cos\\frac{13\\pi}{3} = \\cos\\left(4\\pi+\\frac{\\pi}{3}\\right)\\\\= \\cos\\frac{\\pi}{3}\\\\\\implies \\cos^{-1}\\left(\\cos\\frac{13\\pi}{3}\\right) = \\frac{\\pi}{3}\\\\\\in [0,\\pi]\\\\\\text{(ii) }  \\tan\\frac{3\\pi}{4} = \\tan\\left(\\pi-\\frac{\\pi}{4}\\right)\\\\= \\tan\\left(-\\frac{\\pi}{4}\\right)\\\\\\implies \\tan^{-1}\\left(\\tan\\frac{3\\pi}{4}\\right) = -\\frac{\\pi}{4}\\\\\\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)\\\\\\text{(iii) }  \\sec\\frac{5\\pi}{3} = \\sec\\left(2\\pi-\\frac{\\pi}{3}\\right)\\\\= \\sec\\frac{\\pi}{3} \\implies \\sec^{-1}\\left(\\sec\\frac{5\\pi}{3}\\right)\\\\= \\frac{\\pi}{3} \\in [0,\\pi]\\setminus\\left\\{\\frac{\\pi}{2}\\right\\}\\\\\\text{(iv) }  \\sin 10 = \\sin(3\\pi + (10\\\\-3\\pi)) = -\\sin(10-3\\pi)\\\\= \\sin(3\\pi-10)\\\\\\implies \\sin^{-1}[\\sin 10] = 3\\pi - 10\\\\\\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]\\end{gathered}"
  ],
  [
    "\\begin{aligned} 3x^2 + 3y^2 + 6x - 9y + 6 &= 0 \\\\ x^2 + y^2 + 2x - 3y + 2 &= 0 \\\\ \\text{மையம் } = (-g, -f) = \\left(-1, \\dfrac{3}{2}\\right),\\qquad r &= \\sqrt{1 + \\dfrac{9}{4} - 2} = \\dfrac{\\sqrt{5}}{2} \\end{aligned}",
    "\\begin{gathered}3x^2 + 3y^2 + 6x - 9y + 6 = 0\\\\x^2 + y^2 + 2x - 3y + 2 = 0\\\\\\text{மையம் } = (-g, -f)\\\\= \\left(-1, \\dfrac{3}{2}\\right),\\qquad r\\\\= \\sqrt{1 + \\dfrac{9}{4} - 2} = \\dfrac{\\sqrt{5}}{2}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{தொடுகோடு: } & x(-3) + y(4) = 25 \\implies 3x - 4y + 25 = 0 \\\\ \\text{செங்குத்துக்கோடு: } & x(4) - y(-3) = 0 \\implies 4x + 3y = 0 \\end{aligned}",
    "\\begin{gathered}\\text{தொடுகோடு: }  x(-3) + y(4)\\\\= 25 \\implies 3x - 4y + 25 = 0\\\\\\text{செங்குத்துக்கோடு: }  x(4)\\\\- y(-3) = 0 \\implies 4x + 3y = 0\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{முதல் திறப்பு: } & (x - 12)^2 + y^2 = 10^2 \\implies x^2 + y^2 - 24x + 44 = 0,\\; y > 0 \\\\ \\text{இரண்டாம் திறப்பு: } & (x - 34)^2 + y^2 = 10^2 \\implies x^2 + y^2 - 68x + 1056 = 0,\\; y > 0 \\end{aligned}",
    "\\begin{gathered}\\text{முதல் திறப்பு: }  (x - 12)^2\\\\+ y^2 = 10^2 \\implies x^2 + y^2 - 24x\\\\+ 44 = 0,\\; y > 0\\\\\\text{இரண்டாம் திறப்பு: }  (x\\\\- 34)^2 + y^2 = 10^2 \\implies x^2\\\\+ y^2 - 68x + 1056 = 0,\\; y > 0\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{முனை} &= (2, -1) \\\\ \\text{குவியம்} &= (h, k + a) = \\left(2, -1 + \\dfrac{5}{4}\\right) = \\left(2, \\dfrac{1}{4}\\right) \\\\ \\text{இயக்குவரை: } y &= k - a = -1 - \\dfrac{5}{4} = -\\dfrac{9}{4} \\implies 4y + 9 = 0 \\\\ \\text{செவ்வியக்கலம்} &= 4a = 5 \\end{aligned}",
    "\\begin{gathered}\\text{முனை} = (2, -1)\\\\\\text{குவியம்} = (h, k + a)\\\\= \\left(2, -1 + \\dfrac{5}{4}\\right) = \\left(2, \\dfrac{1}{4}\\right)\\\\\\text{இயக்குவரை: } y = k - a =\\\\-1 - \\dfrac{5}{4} = -\\dfrac{9}{4} \\implies 4y + 9\\\\= 0\\\\\\text{செவ்வியக்கலம்} = 4a = 5\\end{gathered}"
  ],
  [
    "\\text{முனை }(2,-1),\\quad \\text{குவியம் }\\left(2,\\dfrac{1}{4}\\right),\\quad \\text{இயக்குவரை } y = -\\dfrac{9}{4},\\quad \\text{செவ்வியக்கலம்} = 5",
    "\\begin{gathered}\\text{முனை }(2,-1),\\quad\\\\\\text{குவியம் }\\left(2,\\dfrac{1}{4}\\right),\\quad\\\\\\text{இயக்குவரை } y = -\\dfrac{9}{4},\\quad\\\\\\text{செவ்வியக்கலம்} = 5\\end{gathered}"
  ],
  [
    "\\begin{aligned} 3\\left(x - \\dfrac{1}{3}\\right)^2 + 4(y - 3)^2 &= \\dfrac{100}{3} \\implies \\dfrac{\\left(x - \\frac{1}{3}\\right)^2}{\\frac{100}{9}} + \\dfrac{(y - 3)^2}{\\frac{25}{3}} = 1 \\\\ a = \\dfrac{10}{3},\\; b = \\dfrac{5}{\\sqrt{3}} &\\implies 2a = \\dfrac{20}{3},\\quad 2b = \\dfrac{10}{\\sqrt{3}} \\end{aligned}",
    "\\begin{gathered}3\\left(x - \\dfrac{1}{3}\\right)^2 + 4(y - 3)^2\\\\= \\dfrac{100}{3} \\implies \\dfrac{\\left(x - \\frac{1}{3}\\right)^2}{\\frac{100}{9}}\\\\+ \\dfrac{(y - 3)^2}{\\frac{25}{3}} = 1\\\\a = \\dfrac{10}{3},\\; b = \\dfrac{5}{\\sqrt{3}} \\implies 2a\\\\= \\dfrac{20}{3},\\quad 2b = \\dfrac{10}{\\sqrt{3}}\\end{gathered}"
  ],
  [
    "\\begin{aligned} 4(x^2 + 10x + 25) + 36(y^2 - 8y + 16) &= -532 + 100 + 576 = 144 \\\\ \\dfrac{(x + 5)^2}{36} + \\dfrac{(y - 4)^2}{4} &= 1 \\end{aligned}",
    "\\begin{gathered}4(x^2 + 10x + 25) + 36(y^2 - 8y\\\\+ 16) = -532 + 100 + 576\\\\= 144\\\\\\dfrac{(x + 5)^2}{36} + \\dfrac{(y - 4)^2}{4} = 1\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{முனைகள்: } & (-5 \\pm 6, 4) = (1, 4),\\; (-11, 4) \\\\ \\text{குவியங்கள்: } & (-5 \\pm 4\\sqrt{2}, 4) \\\\ \\text{பேரச்சு} &= 2a = 12,\\qquad \\text{சிற்றச்சு} = 2b = 4 \\end{aligned}",
    "\\begin{gathered}\\text{முனைகள்: }  (-5 \\pm 6, 4)\\\\= (1, 4),\\; (-11, 4)\\\\\\text{குவியங்கள்: }  (-5 \\pm 4\\sqrt{2}, 4)\\\\\\text{பேரச்சு} = 2a = 12,\\qquad\\\\\\text{சிற்றச்சு} = 2b = 4\\end{gathered}"
  ],
  [
    "\\text{முனைகள்: }(1,4),(-11,4);\\quad \\text{குவியங்கள்: }(-5\\pm 4\\sqrt{2},4);\\quad 2a=12,\\; 2b=4",
    "\\begin{gathered}\\text{முனைகள்: }(1,4),(-11,4);\\\\\\quad \\text{குவியங்கள்: }(-5\\pm 4\\sqrt{2},\\\\4);\\quad 2a=12,\\; 2b=4\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{மையம்} &= (-3, 1) \\\\ \\text{முனைகள்} &= (-3, 1 \\pm 4) = (-3, 5),\\; (-3, -3) \\\\ \\text{குவியங்கள்} &= (-3, 1 \\pm 2\\sqrt{3}) \\\\ \\text{செவ்வியக்கலம்} &= \\dfrac{2b^2}{a} = \\dfrac{2(4)}{4} = 2 \\end{aligned}",
    "\\begin{gathered}\\text{மையம்} = (-3, 1)\\\\\\text{முனைகள்} = (-3, 1 \\pm 4)\\\\= (-3, 5),\\; (-3, -3)\\\\\\text{குவியங்கள்} = (-3,\\\\1 \\pm 2\\sqrt{3})\\\\\\text{செவ்வியக்கலம்} = \\dfrac{2b^2}{a}\\\\= \\dfrac{2(4)}{4} = 2\\end{gathered}"
  ],
  [
    "\\text{மையம் }(-3,1);\\quad \\text{முனைகள் }(-3,5),(-3,-3);\\quad \\text{குவியங்கள் }(-3,1\\pm 2\\sqrt{3});\\quad \\text{செவ்வியக்கலம்}=2",
    "\\begin{gathered}\\text{மையம் }(-3,1);\\quad\\\\\\text{முனைகள் }(-3,5),(-3,\\\\-3);\\quad \\text{குவியங்கள் }(-3,\\\\1\\pm 2\\sqrt{3});\\quad\\\\\\text{செவ்வியக்கலம்}=2\\end{gathered}"
  ],
  [
    "\\text{முனைகள்: } (\\pm 4, 0),\\qquad \\text{குவியங்கள்: } (\\pm 5, 0)",
    "\\begin{gathered}\\text{முனைகள்: } (\\pm 4, 0),\\qquad\\\\\\text{குவியங்கள்: } (\\pm 5, 0)\\end{gathered}"
  ],
  [
    "\\text{முனைகள்: }(-4, 0),\\; (4, 0);\\qquad \\text{குவியங்கள்: }(-5, 0),\\; (5, 0)",
    "\\begin{gathered}\\text{முனைகள்: }(-4, 0),\\; (4, 0);\\\\\\qquad \\text{குவியங்கள்: }(-5, 0),\\;\\\\(5, 0)\\end{gathered}"
  ],
  [
    "\\begin{aligned} 11(x^2 - 4x) - 25(y^2 - 2y) &= 256 \\\\ 11(x - 2)^2 - 25(y - 1)^2 &= 256 + 44 - 25 = 275 \\\\ \\dfrac{(x - 2)^2}{25} - \\dfrac{(y - 1)^2}{11} &= 1 \\end{aligned}",
    "\\begin{gathered}11(x^2 - 4x) - 25(y^2 - 2y)\\\\= 256\\\\11(x - 2)^2 - 25(y - 1)^2 = 256\\\\+ 44 - 25 = 275\\\\\\dfrac{(x - 2)^2}{25} - \\dfrac{(y - 1)^2}{11} = 1\\end{gathered}"
  ],
  [
    "\\text{மையம் }(2,1);\\quad \\text{குவியங்கள் }(8,1),(-4,1);\\quad e = \\dfrac{6}{5}",
    "\\begin{gathered}\\text{மையம் }(2,1);\\quad\\\\\\text{குவியங்கள் }(8,1),(-4,1);\\\\\\quad e = \\dfrac{6}{5}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{(1) } & 4x^2 + 16y^2 - 64 = 0 \\quad (A=4, C=16,\\; A \\neq C,\\; AC > 0) \\implies \\text{நீள்வட்டம்} \\\\ \\text{(2) } & x^2 + y^2 + 4x + y - 4 = 0 \\quad (A = C = 1,\\; r^2 > 0) \\implies \\text{வட்டம்} \\\\ \\text{(3) } & x^2 - x - 2y - 3 = 0 \\quad (A=1, C=0) \\implies \\text{பரவளையம்} \\\\ \\text{(4) } & 4x^2 - 9y^2 - 16x + 18y - 29 = 0 \\quad (AC = -36 < 0) \\implies \\text{அதிபரவளையம்} \\end{aligned}",
    "\\begin{gathered}\\text{(1) }  4x^2 + 16y^2 - 64 = 0 \\quad (A\\\\=4, C=16,\\; A \\neq C,\\; AC\\\\> 0) \\implies \\text{நீள்வட்டம்}\\\\\\text{(2) }  x^2 + y^2 + 4x + y - 4 = 0\\\\\\quad (A = C = 1,\\; r^2 > 0)\\\\\\implies \\text{வட்டம்}\\\\\\text{(3) }  x^2 - x - 2y - 3 = 0 \\quad (A\\\\=1, C=0)\\\\\\implies \\text{பரவளையம்}\\\\\\text{(4) }  4x^2 - 9y^2 - 16x + 18y\\\\- 29 = 0 \\quad (AC = -36 < 0)\\\\\\implies \\text{அதிபரவளையம்}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{தொடுகோடு: } & X X_1 = -2(Y + Y_1) \\implies 4(x + 3) = -2(y - 1 - 4) \\\\ & 2x + 6 = -y + 5 \\implies 2x + y + 1 = 0 \\end{aligned}",
    "\\begin{gathered}\\text{தொடுகோடு: }  X X_1 = -2(Y\\\\+ Y_1) \\implies 4(x + 3) = -2(y\\\\- 1 - 4)\\\\2x + 6 = -y + 5 \\implies 2x + y\\\\+ 1 = 0\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{தொடுகோடு: } & \\dfrac{x\\cos\\frac{\\pi}{4}}{4\\sqrt{2}} + \\dfrac{y\\sin\\frac{\\pi}{4}}{2\\sqrt{2}} = 1 \\implies \\dfrac{x}{8} + \\dfrac{y}{4} = 1 \\implies x + 2y - 8 = 0 \\\\ \\text{செங்குத்துக்கோடு: } & \\dfrac{4\\sqrt{2}\\,x}{\\cos\\frac{\\pi}{4}} - \\dfrac{2\\sqrt{2}\\,y}{\\sin\\frac{\\pi}{4}} = 32 - 8 \\implies 8x - 4y = 24 \\implies 2x - y - 6 = 0 \\end{aligned}",
    "\\begin{gathered}\\text{தொடுகோடு: }  \\dfrac{x\\cos\\frac{\\pi}{4}}{4\\sqrt{2}}\\\\+ \\dfrac{y\\sin\\frac{\\pi}{4}}{2\\sqrt{2}} = 1 \\implies \\dfrac{x}{8} + \\dfrac{y}{4} = 1\\\\\\implies x + 2y - 8 = 0\\\\\\text{செங்குத்துக்கோடு: }  \\dfrac{4\\sqrt{2}\\,x}{\\cos\\frac{\\pi}{4}}\\\\- \\dfrac{2\\sqrt{2}\\,y}{\\sin\\frac{\\pi}{4}} = 32 - 8 \\implies 8x\\\\- 4y = 24 \\implies 2x - y - 6\\\\= 0\\end{gathered}"
  ],
  [
    "\\begin{aligned} a + c &= 152 \\times 10^6 \\\\ a - c &= 94.5 \\times 10^6 \\\\ \\text{கழிக்கும்போது: } 2c &= (152 - 94.5) \\times 10^6 = 57.5 \\times 10^6\\text{ km} = 575 \\times 10^5\\text{ km} \\end{aligned}",
    "\\begin{gathered}a + c = 152 \\times 10^6\\\\a - c = 94.5 \\times 10^6\\\\\\text{கழிக்கும்போது: } 2c = (152\\\\- 94.5) \\times 10^6 = 57.5 \\times 10^6\\text{ km}\\\\= 575 \\times 10^5\\text{ km}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{(i) } P(X = 0) &= \\binom{8}{0}\\left(\\dfrac{1}{4}\\right)^0\\left(\\dfrac{3}{4}\\right)^8 = \\left(\\dfrac{3}{4}\\right)^8 \\\\ \\text{(ii) } P(X = 1) &= \\binom{8}{1}\\left(\\dfrac{1}{4}\\right)^1\\left(\\dfrac{3}{4}\\right)^7 = 2\\left(\\dfrac{3}{4}\\right)^7 \\\\ \\text{(iii) } P(X \\ge 1) &= 1 - P(X = 0) = 1 - \\left(\\dfrac{3}{4}\\right)^8 \\end{aligned}",
    "\\begin{gathered}\\text{(i) } P(X = 0)\\\\= \\binom{8}{0}\\left(\\dfrac{1}{4}\\right)^0\\left(\\dfrac{3}{4}\\right)^8 = \\left(\\dfrac{3}{4}\\right)^8\\\\\\text{(ii) } P(X = 1)\\\\= \\binom{8}{1}\\left(\\dfrac{1}{4}\\right)^1\\left(\\dfrac{3}{4}\\right)^7\\\\= 2\\left(\\dfrac{3}{4}\\right)^7\\\\\\text{(iii) } P(X \\ge 1) = 1 - P(X\\\\= 0) = 1 - \\left(\\dfrac{3}{4}\\right)^8\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\Delta < 0 &\\iff -1 < p < 2 \\quad \\text{(imaginary roots)} \\\\ \\Delta = 0 &\\iff p = -1 \\text{ or } p = 2 \\quad \\text{(real and equal roots)} \\\\ \\Delta > 0 &\\iff p < -1 \\text{ or } p > 2 \\quad \\text{(real and distinct roots)} \\end{aligned}",
    "\\begin{gathered}\\Delta < 0 \\iff -1 < p < 2 \\quad\\\\\\text{(imaginary roots)}\\\\\\Delta = 0 \\iff p = -1 \\text{ or } p = 2\\\\\\quad \\text{(real and equal roots)}\\\\\\Delta > 0 \\iff p < -1 \\text{ or } p > 2\\\\\\quad \\text{(real and distinct roots)}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{(i) } & \\tan^{-1}(-\\sqrt{3}) = -\\frac{\\pi}{3} \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right) \\\\ \\text{(ii) } & \\tan\\frac{3\\pi}{5} = \\tan\\left(\\frac{3\\pi}{5}-\\pi\\right) = \\tan\\left(-\\frac{2\\pi}{5}\\right) \\implies \\tan^{-1}\\left(\\tan\\frac{3\\pi}{5}\\right) = -\\frac{2\\pi}{5} \\\\ \\text{(iii) } & \\tan(\\tan^{-1}(2019)) = 2019 \\quad (\\text{since } 2019 \\in \\mathbb{R}) \\end{aligned}",
    "\\begin{gathered}\\text{(i) }  \\tan^{-1}(-\\sqrt{3}) = -\\frac{\\pi}{3}\\\\\\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)\\\\\\text{(ii) }  \\tan\\frac{3\\pi}{5} = \\tan\\left(\\frac{3\\pi}{5}-\\pi\\right)\\\\= \\tan\\left(-\\frac{2\\pi}{5}\\right)\\\\\\implies \\tan^{-1}\\left(\\tan\\frac{3\\pi}{5}\\right) = -\\frac{2\\pi}{5}\\\\\\text{(iii) }  \\tan(\\tan^{-1}(2019)) = 2019\\\\\\quad (\\text{since } 2019 \\in \\mathbb{R})\\end{gathered}"
  ],
  [
    "\\begin{aligned} 3x^2 + 3y^2 + 6x - 9y + 6 &= 0 \\\\ x^2 + y^2 + 2x - 3y + 2 &= 0 \\\\ \\text{Centre } = (-g, -f) = \\left(-1, \\dfrac{3}{2}\\right),\\qquad r &= \\sqrt{1 + \\dfrac{9}{4} - 2} = \\dfrac{\\sqrt{5}}{2} \\end{aligned}",
    "\\begin{gathered}3x^2 + 3y^2 + 6x - 9y + 6 = 0\\\\x^2 + y^2 + 2x - 3y + 2 = 0\\\\\\text{Centre } = (-g, -f)\\\\= \\left(-1, \\dfrac{3}{2}\\right),\\qquad r\\\\= \\sqrt{1 + \\dfrac{9}{4} - 2} = \\dfrac{\\sqrt{5}}{2}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{Tangent: } & x(-3) + y(4) = 25 \\implies 3x - 4y + 25 = 0 \\\\ \\text{Normal: } & x(4) - y(-3) = 0 \\implies 4x + 3y = 0 \\end{aligned}",
    "\\begin{gathered}\\text{Tangent: }  x(-3) + y(4) = 25\\\\\\implies 3x - 4y + 25 = 0\\\\\\text{Normal: }  x(4) - y(-3) = 0\\\\\\implies 4x + 3y = 0\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{Vent 1: } & (x - 12)^2 + y^2 = 10^2 \\implies x^2 + y^2 - 24x + 44 = 0,\\; y > 0 \\\\ \\text{Vent 2: } & (x - 34)^2 + y^2 = 10^2 \\implies x^2 + y^2 - 68x + 1056 = 0,\\; y > 0 \\end{aligned}",
    "\\begin{gathered}\\text{Vent 1: }  (x - 12)^2 + y^2 = 10^2\\\\\\implies x^2 + y^2 - 24x + 44 = 0,\\;\\\\y > 0\\\\\\text{Vent 2: }  (x - 34)^2 + y^2 = 10^2\\\\\\implies x^2 + y^2 - 68x + 1056\\\\= 0,\\; y > 0\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{Vertex} &= (2, -1) \\\\ \\text{Focus} &= (h, k + a) = \\left(2, -1 + \\dfrac{5}{4}\\right) = \\left(2, \\dfrac{1}{4}\\right) \\\\ \\text{Directrix: } y &= k - a = -1 - \\dfrac{5}{4} = -\\dfrac{9}{4} \\implies 4y + 9 = 0 \\\\ \\text{Latus rectum} &= 4a = 5 \\end{aligned}",
    "\\begin{gathered}\\text{Vertex} = (2, -1)\\\\\\text{Focus} = (h, k + a)\\\\= \\left(2, -1 + \\dfrac{5}{4}\\right) = \\left(2, \\dfrac{1}{4}\\right)\\\\\\text{Directrix: } y = k - a = -1\\\\- \\dfrac{5}{4} = -\\dfrac{9}{4} \\implies 4y + 9 = 0\\\\\\text{Latus rectum} = 4a = 5\\end{gathered}"
  ],
  [
    "\\text{Vertex }(2,-1),\\quad \\text{Focus }\\left(2,\\dfrac{1}{4}\\right),\\quad \\text{Directrix } y = -\\dfrac{9}{4},\\quad \\text{LR} = 5",
    "\\begin{gathered}\\text{Vertex }(2,-1),\\quad\\\\\\text{Focus }\\left(2,\\dfrac{1}{4}\\right),\\quad \\text{Directrix } y\\\\= -\\dfrac{9}{4},\\quad \\text{LR} = 5\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{Vertices: } & (-5 \\pm 6, 4) = (1, 4),\\; (-11, 4) \\\\ \\text{Foci: } & (-5 \\pm 4\\sqrt{2}, 4) \\\\ \\text{Major axis} &= 2a = 12,\\qquad \\text{Minor axis} = 2b = 4 \\end{aligned}",
    "\\begin{gathered}\\text{Vertices: }  (-5 \\pm 6, 4) = (1, 4),\\;\\\\(-11, 4)\\\\\\text{Foci: }  (-5 \\pm 4\\sqrt{2}, 4)\\\\\\text{Major axis} = 2a = 12,\\qquad\\\\\\text{Minor axis} = 2b = 4\\end{gathered}"
  ],
  [
    "\\text{Vertices: }(1,4),(-11,4);\\quad \\text{Foci: }(-5\\pm 4\\sqrt{2},4);\\quad 2a=12,\\; 2b=4",
    "\\begin{gathered}\\text{Vertices: }(1,4),(-11,4);\\quad\\\\\\text{Foci: }(-5\\pm 4\\sqrt{2},4);\\quad 2a\\\\=12,\\; 2b=4\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{Centre} &= (-3, 1) \\\\ \\text{Vertices} &= (-3, 1 \\pm 4) = (-3, 5),\\; (-3, -3) \\\\ \\text{Foci} &= (-3, 1 \\pm 2\\sqrt{3}) \\\\ \\text{Latus rectum} &= \\dfrac{2b^2}{a} = \\dfrac{2(4)}{4} = 2 \\end{aligned}",
    "\\begin{gathered}\\text{Centre} = (-3, 1)\\\\\\text{Vertices} = (-3, 1 \\pm 4) = (-3,\\\\5),\\; (-3, -3)\\\\\\text{Foci} = (-3, 1 \\pm 2\\sqrt{3})\\\\\\text{Latus rectum} = \\dfrac{2b^2}{a} = \\dfrac{2(4)}{4}\\\\= 2\\end{gathered}"
  ],
  [
    "\\text{Centre }(-3,1);\\quad \\text{Vertices }(-3,5),(-3,-3);\\quad \\text{Foci }(-3,1\\pm 2\\sqrt{3});\\quad \\text{LR}=2",
    "\\begin{gathered}\\text{Centre }(-3,1);\\quad \\text{Vertices }(\\\\-3,5),(-3,-3);\\quad \\text{Foci }(-3,\\\\1\\pm 2\\sqrt{3});\\quad \\text{LR}=2\\end{gathered}"
  ],
  [
    "\\text{Vertices: }(-4, 0),\\; (4, 0);\\qquad \\text{Foci: }(-5, 0),\\; (5, 0)",
    "\\begin{gathered}\\text{Vertices: }(-4, 0),\\; (4, 0);\\qquad\\\\\\text{Foci: }(-5, 0),\\; (5, 0)\\end{gathered}"
  ],
  [
    "\\text{Centre }(2,1);\\quad \\text{Foci }(8,1),(-4,1);\\quad e = \\dfrac{6}{5}",
    "\\begin{gathered}\\text{Centre }(2,1);\\quad \\text{Foci }(8,1),(\\\\-4,1);\\quad e = \\dfrac{6}{5}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{(1) } & 4x^2 + 16y^2 - 64 = 0 \\quad (A=4, C=16,\\; A \\neq C,\\; AC > 0) \\implies \\text{Ellipse} \\\\ \\text{(2) } & x^2 + y^2 + 4x + y - 4 = 0 \\quad (A = C = 1,\\; r^2 > 0) \\implies \\text{Circle} \\\\ \\text{(3) } & x^2 - x - 2y - 3 = 0 \\quad (A=1, C=0) \\implies \\text{Parabola} \\\\ \\text{(4) } & 4x^2 - 9y^2 - 16x + 18y - 29 = 0 \\quad (AC = -36 < 0) \\implies \\text{Hyperbola} \\end{aligned}",
    "\\begin{gathered}\\text{(1) }  4x^2 + 16y^2 - 64 = 0 \\quad (A\\\\=4, C=16,\\; A \\neq C,\\; AC\\\\> 0) \\implies \\text{Ellipse}\\\\\\text{(2) }  x^2 + y^2 + 4x + y - 4 = 0\\\\\\quad (A = C = 1,\\; r^2 > 0)\\\\\\implies \\text{Circle}\\\\\\text{(3) }  x^2 - x - 2y - 3 = 0 \\quad (A\\\\=1, C=0) \\implies \\text{Parabola}\\\\\\text{(4) }  4x^2 - 9y^2 - 16x + 18y\\\\- 29 = 0 \\quad (AC = -36 < 0)\\\\\\implies \\text{Hyperbola}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{Tangent: } & X X_1 = -2(Y + Y_1) \\implies 4(x + 3) = -2(y - 1 - 4) \\\\ & 2x + 6 = -y + 5 \\implies 2x + y + 1 = 0 \\end{aligned}",
    "\\begin{gathered}\\text{Tangent: }  X X_1 = -2(Y + Y_1)\\\\\\implies 4(x + 3) = -2(y - 1\\\\- 4)\\\\2x + 6 = -y + 5 \\implies 2x + y\\\\+ 1 = 0\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{Tangent: } & \\dfrac{x\\cos\\frac{\\pi}{4}}{4\\sqrt{2}} + \\dfrac{y\\sin\\frac{\\pi}{4}}{2\\sqrt{2}} = 1 \\implies \\dfrac{x}{8} + \\dfrac{y}{4} = 1 \\implies x + 2y - 8 = 0 \\\\ \\text{Normal: } & \\dfrac{4\\sqrt{2}\\,x}{\\cos\\frac{\\pi}{4}} - \\dfrac{2\\sqrt{2}\\,y}{\\sin\\frac{\\pi}{4}} = 32 - 8 \\implies 8x - 4y = 24 \\implies 2x - y - 6 = 0 \\end{aligned}",
    "\\begin{gathered}\\text{Tangent: }  \\dfrac{x\\cos\\frac{\\pi}{4}}{4\\sqrt{2}} + \\dfrac{y\\sin\\frac{\\pi}{4}}{2\\sqrt{2}}\\\\= 1 \\implies \\dfrac{x}{8} + \\dfrac{y}{4} = 1 \\implies x\\\\+ 2y - 8 = 0\\\\\\text{Normal: }  \\dfrac{4\\sqrt{2}\\,x}{\\cos\\frac{\\pi}{4}} - \\dfrac{2\\sqrt{2}\\,y}{\\sin\\frac{\\pi}{4}} = 32\\\\- 8 \\implies 8x - 4y = 24\\\\\\implies 2x - y - 6 = 0\\end{gathered}"
  ],
  [
    "\\begin{aligned} a + c &= 152 \\times 10^6 \\\\ a - c &= 94.5 \\times 10^6 \\\\ \\text{Subtracting: } 2c &= (152 - 94.5) \\times 10^6 = 57.5 \\times 10^6\\text{ km} = 575 \\times 10^5\\text{ km} \\end{aligned}",
    "\\begin{gathered}a + c = 152 \\times 10^6\\\\a - c = 94.5 \\times 10^6\\\\\\text{Subtracting: } 2c = (152\\\\- 94.5) \\times 10^6 = 57.5 \\times 10^6\\text{ km}\\\\= 575 \\times 10^5\\text{ km}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{(i) } &\\lambda = 7,\\; \\mu \\neq 9 \\implies \\rho(A) = 2 \\neq 3 = \\rho([A \\mid B]) \\text{ (தீர்வு இல்லை)} \\\\ \\text{(ii) } &\\lambda \\neq 7,\\; \\mu \\in \\mathbb{R} \\implies \\rho(A) = \\rho([A \\mid B]) = 3 \\text{ (ஒரே தீர்வு)} \\\\ \\text{(iii) } &\\lambda = 7,\\; \\mu = 9 \\implies \\rho(A) = \\rho([A \\mid B]) = 2 < 3 \\text{ (எண்ணற்ற தீர்வுகள்)} \\end{aligned}",
    "\\small \\begin{gathered}\\text{(i) } \\lambda = 7,\\; \\mu \\neq 9 \\implies \\rho(A) = 2\\\\\\neq 3 = \\rho([A \\mid B])\\\\\\text{ (தீர்வு இல்லை)}\\\\\\text{(ii) } \\lambda \\neq 7,\\; \\mu \\in \\mathbb{R} \\implies \\rho(A)\\\\= \\rho([A \\mid B]) = 3 \\text{ (ஒரே தீர்வு)}\\\\\\text{(iii) } \\lambda = 7,\\; \\mu = 9 \\implies \\rho(A)\\\\= \\rho([A \\mid B]) = 2 < 3\\\\\\text{ (எண்ணற்ற தீர்வுகள்)}\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{(i) முதல் காற்பகுதி: } & \\theta = \\alpha = \\frac{\\pi}{6} \\\\ \\text{(ii) இரண்டாம் காற்பகுதி: } & \\theta = \\pi - \\alpha = \\frac{5\\pi}{6} \\\\ \\text{(iii) மூன்றாம் காற்பகுதி: } & \\theta = \\alpha - \\pi = -\\frac{5\\pi}{6} \\\\ \\text{(iv) நான்காம் காற்பகுதி: } & \\theta = -\\alpha = -\\frac{\\pi}{6} \\end{aligned}",
    "\\small \\begin{gathered}\\text{(i) முதல் காற்பகுதி: }  \\theta = \\alpha\\\\= \\frac{\\pi}{6}\\\\\\text{(ii) இரண்டாம் காற்பகுதி: }  \\theta\\\\= \\pi - \\alpha = \\frac{5\\pi}{6}\\\\\\text{(iii) மூன்றாம் காற்பகுதி: }  \\theta\\\\= \\alpha - \\pi = -\\frac{5\\pi}{6}\\\\\\text{(iv) நான்காம் காற்பகுதி: }  \\theta =\\\\-\\alpha = -\\frac{\\pi}{6}\\end{gathered}"
  ],
  [
    "-1 - i = \\sqrt{2}\\left(\\cos\\left(-\\frac{3\\pi}{4}\\right) + i\\sin\\left(-\\frac{3\\pi}{4}\\right)\\right) = \\sqrt{2}\\left(\\cos\\left(\\frac{3\\pi}{4}+2k\\pi\\right) - i\\sin\\left(\\frac{3\\pi}{4}+2k\\pi\\right)\\right),\\; k \\in \\mathbb{Z}",
    "\\small \\begin{gathered}-1 - i = \\sqrt{2}(\\cos(-\\frac{3\\pi}{4}) + i\\sin(\\\\-\\frac{3\\pi}{4})) = \\sqrt{2}(\\cos(\\frac{3\\pi}{4}+2k\\pi)\\\\- i\\sin(\\frac{3\\pi}{4}+2k\\pi)),\\; k \\in \\mathbb{Z}\\end{gathered}"
  ],
  [
    "1 + i\\sqrt{3} = 2\\left(\\cos\\left(\\frac{\\pi}{3}+2k\\pi\\right) + i\\sin\\left(\\frac{\\pi}{3}+2k\\pi\\right)\\right),\\; k \\in \\mathbb{Z}",
    "\\small \\begin{gathered}1 + i\\sqrt{3} = 2(\\cos(\\frac{\\pi}{3}+2k\\pi)\\\\+ i\\sin(\\frac{\\pi}{3}+2k\\pi)),\\; k \\in \\mathbb{Z}\\end{gathered}"
  ],
  [
    "\\left(\\frac{3}{2}\\cdot 6\\right)\\left(\\cos\\left(\\frac{\\pi}{3}+\\frac{5\\pi}{6}\\right) + i\\sin\\left(\\frac{\\pi}{3}+\\frac{5\\pi}{6}\\right)\\right) = 9\\left(\\cos\\frac{7\\pi}{6} + i\\sin\\frac{7\\pi}{6}\\right)",
    "\\small \\begin{gathered}(\\frac{3}{2}\\cdot 6)(\\cos(\\frac{\\pi}{3}+\\frac{5\\pi}{6}) + i\\sin(\\frac{\\pi}{3}\\\\+\\frac{5\\pi}{6})) = 9(\\cos\\frac{7\\pi}{6} + i\\sin\\frac{7\\pi}{6})\\end{gathered}"
  ],
  [
    "\\frac{1}{2}\\left(\\cos\\left(\\frac{9\\pi}{4} - \\left(-\\frac{3\\pi}{2}\\right)\\right) + i\\sin\\left(\\frac{9\\pi}{4} - \\left(-\\frac{3\\pi}{2}\\right)\\right)\\right) = \\frac{1}{2}\\left(\\cos\\frac{15\\pi}{4} + i\\sin\\frac{15\\pi}{4}\\right)",
    "\\small \\begin{gathered}\\frac{1}{2}(\\cos(\\frac{9\\pi}{4} - (-\\frac{3\\pi}{2})) + i\\sin(\\frac{9\\pi}{4}\\\\- (-\\frac{3\\pi}{2}))) = \\frac{1}{2}(\\cos\\frac{15\\pi}{4}\\\\+ i\\sin\\frac{15\\pi}{4})\\end{gathered}"
  ],
  [
    "z = \\sqrt[3]{8}\\left(\\cos\\left(\\frac{-\\pi+4k\\pi}{6}\\right) + i\\sin\\left(\\frac{-\\pi+4k\\pi}{6}\\right)\\right),\\quad k = 0, 1, 2",
    "\\small \\begin{gathered}z = \\sqrt[3]{8}(\\cos(\\frac{-\\pi+4k\\pi}{6})\\\\+ i\\sin(\\frac{-\\pi+4k\\pi}{6})),\\quad k = 0, 1, 2\\end{gathered}"
  ],
  [
    "z = \\sqrt[3]{2}\\left(\\cos\\left(\\frac{\\frac{\\pi}{6}+2k\\pi}{3}\\right) + i\\sin\\left(\\frac{\\frac{\\pi}{6}+2k\\pi}{3}\\right)\\right) = 2^{1/3}\\left(\\cos\\left(\\frac{\\pi+12k\\pi}{18}\\right) + i\\sin\\left(\\frac{\\pi+12k\\pi}{18}\\right)\\right),\\; k=0,1,2",
    "\\small \\begin{gathered}z = \\sqrt[3]{2}(\\cos(\\frac{\\frac{\\pi}{6}+2k\\pi}{3})\\\\+ i\\sin(\\frac{\\frac{\\pi}{6}+2k\\pi}{3}))\\\\= 2^{1/3}(\\cos(\\frac{\\pi+12k\\pi}{18})\\\\+ i\\sin(\\frac{\\pi+12k\\pi}{18})),\\; k=0,1,2\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\Delta < 0 &\\iff -1 < p < 2 \\quad \\text{(கற்பனை மூலங்கள்)} \\\\ \\Delta = 0 &\\iff p = -1 \\text{ அல்லது } p = 2 \\quad \\text{(சமமான மெய் மூலங்கள்)} \\\\ \\Delta > 0 &\\iff p < -1 \\text{ அல்லது } p > 2 \\quad \\text{(வெவ்வேறு மெய் மூலங்கள்)} \\end{aligned}",
    "\\small \\begin{gathered}\\Delta < 0 \\iff -1 < p < 2 \\quad\\\\\\text{(கற்பனை மூலங்கள்)}\\\\\\Delta = 0 \\iff p = -1 \\text{ அல்லது } p\\\\= 2 \\quad\\\\\\text{(சமமான மெய் மூலங்கள்)}\\\\\\Delta > 0 \\iff p < -1 \\text{ அல்லது } p\\\\> 2 \\quad \\text{(வெவ்வேறு மெய் மூலங்கள்)}\\end{gathered}"
  ],
  [
    "\\text{(1) } y^2 = \\dfrac{40}{3}x,\\qquad \\text{(2) } \\dfrac{10}{3}\\text{ செ.மீ. (முனையிலிருந்து)}",
    "\\small \\begin{gathered}\\text{(1) } y^2 = \\dfrac{40}{3}x,\\qquad \\text{(2) } \\dfrac{10}{3}\\\\\\text{ செ.மீ. (முனையிலிருந்து)}\\end{gathered}"
  ],
  [
    "\\begin{aligned} E(X) &= 1\\left(\\dfrac{1}{25}\\right) + 2\\left(\\dfrac{2}{25}\\right) + 3\\left(\\dfrac{3}{25}\\right) + 4\\left(\\dfrac{4}{25}\\right) + 5\\left(\\dfrac{5}{25}\\right) + 6\\left(\\dfrac{10}{25}\\right) = \\dfrac{115}{25} = 4.6 \\\\ E(X^2) &= \\dfrac{1 + 8 + 27 + 64 + 125 + 360}{25} = \\dfrac{585}{25} = 23.4 \\\\ \\text{Var}(X) &= 23.4 - (4.6)^2 = 23.4 - 21.16 = 2.24 \\end{aligned}",
    "\\small \\begin{gathered}E(X) = 1(\\dfrac{1}{25}) + 2(\\dfrac{2}{25}) + 3(\\dfrac{3}{25})\\\\+ 4(\\dfrac{4}{25}) + 5(\\dfrac{5}{25}) + 6(\\dfrac{10}{25}) = \\dfrac{115}{25}\\\\= 4.6\\\\E(X^2)\\\\= \\dfrac{1 + 8 + 27 + 64 + 125 + 360}{25}\\\\= \\dfrac{585}{25} = 23.4\\\\\\text{Var}(X) = 23.4 - (4.6)^2 = 23.4\\\\- 21.16 = 2.24\\end{gathered}"
  ],
  [
    "\\begin{aligned} \\text{(i) } &\\lambda = 7,\\; \\mu \\neq 9 \\implies \\rho(A) = 2 \\neq 3 = \\rho([A \\mid B]) \\text{ (no solution)} \\\\ \\text{(ii) } &\\lambda \\neq 7,\\; \\mu \\in \\mathbb{R} \\implies \\rho(A) = \\rho([A \\mid B]) = 3 \\text{ (unique solution)} \\\\ \\text{(iii) } &\\lambda = 7,\\; \\mu = 9 \\implies \\rho(A) = \\rho([A \\mid B]) = 2 < 3 \\text{ (infinitely many solutions)} \\end{aligned}",
    "\\small \\begin{gathered}\\text{(i) } \\lambda = 7,\\; \\mu \\neq 9 \\implies \\rho(A) = 2\\\\\\neq 3 = \\rho([A \\mid B]) \\text{ (no solution)}\\\\\\text{(ii) } \\lambda \\neq 7,\\; \\mu \\in \\mathbb{R} \\implies \\rho(A)\\\\= \\rho([A \\mid B]) = 3\\\\\\text{ (unique solution)}\\\\\\text{(iii) } \\lambda = 7,\\; \\mu = 9 \\implies \\rho(A)\\\\= \\rho([A \\mid B]) = 2 < 3\\\\\\text{ (infinitely many solutions)}\\end{gathered}"
  ],
  [
    "\\operatorname{adj} A = \\begin{bmatrix} (21-16) & -(-18+8) & (24-14) \\\\ -(-18+8) & (24-4) & -(-32+12) \\\\ (24-14) & -(-32+12) & (56-36) \\end{bmatrix}^T = \\begin{bmatrix} 5 & 10 & 10 \\\\ 10 & 20 & 20 \\\\ 10 & 20 & 20 \\end{bmatrix}",
    "\\small\\begin{gathered}\\operatorname{adj} A =\\\\\\begin{bmatrix} (21-16) & -(-18+8) & (24-14) \\\\ -(-18+8) & (24-4) & -(-32+12) \\\\ (24-14) & -(-32+12) & (56-36) \\end{bmatrix}^T\\\\= \\begin{bmatrix} 5 & 10 & 10 \\\\ 10 & 20 & 20 \\\\ 10 & 20 & 20 \\end{bmatrix}\\end{gathered}"
  ],
  [
    "AA^T = \\begin{bmatrix} \\cos^2\\theta + \\sin^2\\theta & \\cos\\theta\\sin\\theta - \\sin\\theta\\cos\\theta \\\\ \\sin\\theta\\cos\\theta - \\cos\\theta\\sin\\theta & \\sin^2\\theta + \\cos^2\\theta \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I_2",
    "\\begin{gathered}AA^T =\\\\\\begin{bmatrix} \\cos^2\\theta + \\sin^2\\theta & \\cos\\theta\\sin\\theta - \\sin\\theta\\cos\\theta \\\\ \\sin\\theta\\cos\\theta - \\cos\\theta\\sin\\theta & \\sin^2\\theta + \\cos^2\\theta \\end{bmatrix}\\\\= \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}\\\\= I_2\\end{gathered}"
  ],
  [
    "\\begin{bmatrix} 45+a^2 & 6b+6+6a & 12-3c+3a \\\\ 6b+6+6a & b^2+40 & 2b-2c+18 \\\\ 12-3c+3a & 2b-2c+18 & c^2+13 \\end{bmatrix} = \\begin{bmatrix} 49 & 0 & 0 \\\\ 0 & 49 & 0 \\\\ 0 & 0 & 49 \\end{bmatrix}",
    "\\begin{gathered}\\begin{bmatrix} 45+a^2 & 6b+6+6a & 12-3c+3a \\\\ 6b+6+6a & b^2+40 & 2b-2c+18 \\\\ 12-3c+3a & 2b-2c+18 & c^2+13 \\end{bmatrix}\\\\= \\begin{bmatrix} 49 & 0 & 0 \\\\ 0 & 49 & 0 \\\\ 0 & 0 & 49 \\end{bmatrix}\\end{gathered}"
  ],
  [
    "\\begin{aligned} |z+3+4i| &\\le |z| + |3+4i| = 2 + 5 = 7 \\\\ |z+3+4i| &\\ge \\big||z| - |3+4i|\\big| = |2 - 5| = 3 \\end{aligned}",
    "\\begin{aligned} |z+3+4i| &\\le |z| + |3+4i| \\\\ &= 2 + 5 = 7 \\\\ |z+3+4i| &\\ge \\big||z| - |3+4i|\\big| \\\\ &= |2 - 5| = 3 \\end{aligned}"
  ],
  [
    "\\begin{aligned} AB^2 &= |(z+iz)-z|^2 = |-2+3i|^2 = 13 \\\\ BC^2 &= |iz-(z+iz)|^2 = |-3-2i|^2 = 13 \\\\ CA^2 &= |z-iz|^2 = |5-i|^2 = 26 \\end{aligned}",
    "\\begin{aligned} AB^2 &= |(z+iz)-z|^2 \\\\ &= |-2+3i|^2 = 13 \\\\ BC^2 &= |iz-(z+iz)|^2 \\\\ &= |-3-2i|^2 = 13 \\\\ CA^2 &= |z-iz|^2 \\\\ &= |5-i|^2 = 26 \\end{aligned}"
  ]
]);

// Gold: narrow layouts for large text. Original source stays in MathML.
const goldLayouts = new Map([
  ["\\begin{aligned}(x-\\alpha)(x-\\beta)&=x^2-(\\alpha+\\beta)x+\\alpha\\beta\\\\&=x^2+\\dfrac{43}{17}x-\\dfrac{73}{17}\\end{aligned}", "\\begin{gathered}(x-\\alpha)(x-\\beta)\\\\=x^2-(\\alpha+\\beta)x+\\alpha\\beta\\\\=x^2+\\dfrac{43}{17}x-\\dfrac{73}{17}\\end{gathered}"],
  ["\\begin{aligned}(x-\\alpha)(x-\\beta)&=x^2-(\\alpha+\\beta)x+\\alpha\\beta\\\\&=x^2-\\dfrac72x+\\dfrac{13}2\\end{aligned}", "\\begin{gathered}(x-\\alpha)(x-\\beta)\\\\=x^2-(\\alpha+\\beta)x+\\alpha\\beta\\\\=x^2-\\dfrac72x+\\dfrac{13}2\\end{gathered}"],
  ["\\begin{aligned}\\alpha^2+\\beta^2+\\gamma^2+\\delta^2&=\\Sigma_1^2-2\\Sigma_2\\\\&=\\left(-\\dfrac ba\\right)^2-2\\dfrac ca\\\\&=\\dfrac{b^2}{a^2}-\\dfrac{2ac}{a^2}\\\\&=\\dfrac{b^2-2ac}{a^2}\\end{aligned}", "\\begin{gathered}\\alpha^2+\\beta^2+\\gamma^2+\\delta^2\\\\=\\Sigma_1^2-2\\Sigma_2\\\\=\\left(-\\dfrac ba\\right)^2-2\\dfrac ca\\\\=\\dfrac{b^2}{a^2}-\\dfrac{2ac}{a^2}\\\\=\\dfrac{b^2-2ac}{a^2}\\end{gathered}"],
  ["\\begin{aligned}&(x-2+\\sqrt3i)(x-2-\\sqrt3i)\\\\&=(x-2)^2+3=x^2-4x+4+3\\end{aligned}", "\\begin{gathered}(x-2+\\sqrt3i)(x-2-\\sqrt3i)\\\\=(x-2)^2+3\\\\=x^2-4x+4+3\\end{gathered}"],
  ["\\begin{aligned}&(x-2+\\sqrt3)(x-2-\\sqrt3)\\\\&=(x-2)^2-3=x^2-4x+4-3\\end{aligned}", "\\begin{gathered}(x-2+\\sqrt3)(x-2-\\sqrt3)\\\\=(x-2)^2-3\\\\=x^2-4x+4-3\\end{gathered}"],
  ["\\begin{aligned}k=1:&\\quad x^2+6x+9=(x+3)^2\\\\k=4:&\\quad x^2+12x+36=(x+6)^2\\end{aligned}", "\\begin{gathered}k=1:\\, x^2+6x+9\\\\=(x+3)^2\\\\k=4:\\, x^2+12x+36\\\\=(x+6)^2\\end{gathered}"],
  ["\\begin{aligned}\\Delta&=(-2p)^2-4(p^2-q^2+2qr-r^2)\\\\&=4p^2-4p^2+4q^2-8qr+4r^2\\\\&=4(q-r)^2=[2(q-r)]^2\\end{aligned}", "\\begin{aligned}\\Delta&=(-2p)^2\\\\&\\quad-4(p^2-q^2+2qr-r^2)\\\\&=4p^2-4p^2+4q^2\\\\&\\quad-8qr+4r^2\\\\&=4(q-r)^2\\\\&=[2(q-r)]^2\\end{aligned}"],
  ["\\begin{aligned}0&=x^2+(mx+c)^2-r^2\\\\&=x^2+m^2x^2+2mcx+c^2-r^2\\\\&=(1+m^2)x^2+2mcx+c^2-r^2\\end{aligned}", "\\begin{gathered}0=x^2+(mx+c)^2-r^2\\\\=x^2+m^2x^2+2mcx\\\\+c^2-r^2\\\\=(1+m^2)x^2+2mcx\\\\+c^2-r^2\\end{gathered}"],
  ["\\begin{aligned}Q&=(x^2-4x+5)(x^2-6x+7)\\\\&=x^4-(6+4)x^3\\\\&\\quad+(7+24+5)x^2\\\\&\\quad-(28+30)x+35\\\\&=x^4-10x^3+36x^2-58x+35\\end{aligned}", "\\begin{gathered}Q\\\\=(x^2-4x+5)\\\\{}\\cdot(x^2-6x+7)\\\\=x^4-(6+4)x^3\\\\\\,+(7+24+5)x^2\\\\\\,-(28+30)x+35\\\\=x^4-10x^3+36x^2\\\\-58x+35\\end{gathered}"],
  ["\\begin{aligned}P-x^2Q&=-3x^5+26x^4-68x^3\\\\&\\quad+30x^2+127x-140\\end{aligned}", "\\begin{gathered}P-x^2Q\\\\=-3x^5+26x^4-68x^3\\\\\\,+30x^2+127x-140\\end{gathered}"],
  ["\\begin{aligned}P-x^2Q+3xQ&=-4x^4+40x^3-144x^2\\\\&\\quad+232x-140=-4Q\\end{aligned}", "\\begin{gathered}P-x^2Q+3xQ\\\\=-4x^4+40x^3-144x^2\\\\\\,+232x-140=-4Q\\end{gathered}"],
  ["\\begin{aligned}x^2-2x-35&=x(x-7)+5(x-7)\\\\&=(x-7)(x+5)\\end{aligned}", "\\begin{gathered}x^2-2x-35\\\\=x(x-7)+5(x-7)\\\\=(x-7)(x+5)\\end{gathered}"],
  ["\\begin{aligned}2x^2+9x-18&=2x(x+6)-3(x+6)\\\\&=(2x-3)(x+6)\\end{aligned}", "\\begin{gathered}2x^2+9x-18\\\\=2x(x+6)-3(x+6)\\\\=(2x-3)(x+6)\\end{gathered}"],
  ["\\begin{aligned}d=4:&\\quad (2-4,2,2+4)=(-2,2,6)\\\\d=-4:&\\quad (2+4,2,2-4)=(6,2,-2)\\end{aligned}", "\\begin{gathered}d=4:\\, (2-4,2,2+4)\\\\=(-2,2,6)\\\\d=-4:\\, (2+4,2,2-4)\\\\=(6,2,-2)\\end{gathered}"],
  ["\\begin{aligned}(x-2)(x-3)&=x^2-3x-2x+6\\\\(x-7)(x+2)&=x^2+2x-7x-14\\end{aligned}", "\\begin{gathered}(x-2)(x-3)\\\\=x^2-3x-2x+6\\\\(x-7)(x+2)\\\\=x^2+2x-7x-14\\end{gathered}"],
  ["1,\\; \\frac{7}{6},\\; \\frac{13 + \\sqrt{145}}{12},\\; \\frac{13 - \\sqrt{145}}{12}", "\\begin{gathered}1,\\; \\frac{7}{6},\\\\\\frac{13 + \\sqrt{145}}{12},\\; \\frac{13 - \\sqrt{145}}{12}\\end{gathered}"],
  ["\\begin{aligned}x^2-3x-10&=x(x-5)+2(x-5)\\\\&=(x+2)(x-5)\\end{aligned}", "\\begin{gathered}x^2-3x-10\\\\=x(x-5)+2(x-5)\\\\=(x+2)(x-5)\\end{gathered}"],
  ["\\begin{aligned}7x^2-50x+7&=7x(x-7)-(x-7)\\\\&=(7x-1)(x-7)\\end{aligned}", "\\begin{gathered}7x^2-50x+7\\\\=7x(x-7)-(x-7)\\\\=(7x-1)(x-7)\\end{gathered}"],
  ["\\begin{aligned}R-(-x)D&=-9x^4+18x^3-18x^2\\\\&\\quad-54x+135=-9D\\end{aligned}", "\\begin{gathered}R-(-x)D\\\\=-9x^4+18x^3-18x^2\\\\\\,-54x+135=-9D\\end{gathered}"],
  ["\\begin{aligned}&(2x-1)(x+3)(x-2)(2x+3)\\\\ &\\quad{}+20=0\\end{aligned}", "\\begin{gathered}(2x-1)(x+3)\\\\{}\\cdot(x-2)(2x+3)\\\\ \\,{}+20=0\\end{gathered}"],
  ["\\begin{aligned}&9x^9-4x^8+4x^7-3x^6\\\\ &\\quad{}+2x^5+x^3+7x^2+7x+2=0\\end{aligned}", "\\begin{gathered}9x^9-4x^8+4x^7-3x^6\\\\ \\,{}+2x^5+x^3\\\\+7x^2+7x+2=0\\end{gathered}"],
  ["\\boxed{x=k\\pi,\\quad k\\in\\mathbb Z,\\quad -10\\le k\\le10}", "\\begin{gathered}x=k\\pi,\\\\ k\\in\\mathbb Z,\\\\ -10\\le k\\le10\\end{gathered}"],
  ["{x=k\\pi,\\quad k\\in\\mathbb Z,\\quad -10\\le k\\le10}", "\\begin{gathered}x=k\\pi,\\\\ k\\in\\mathbb Z,\\\\ -10\\le k\\le10\\end{gathered}"],
  ["\\cos\\left(\\cos^{-1}\\left(\\dfrac45\\right)+\\sin^{-1}\\left(\\dfrac45\\right)\\right)", "\\begin{gathered}\\cos\\Big(\\cos^{-1}\\left(\\dfrac45\\right)\\\\+\\sin^{-1}\\left(\\dfrac45\\right)\\Big)\\end{gathered}"],
  ["\\tan\\left(\\cos^{-1}\\left(\\dfrac12\\right)-\\sin^{-1}\\left(-\\dfrac12\\right)\\right)", "\\begin{gathered}\\tan\\Big(\\cos^{-1}\\left(\\dfrac12\\right)\\\\-\\sin^{-1}\\left(-\\dfrac12\\right)\\Big)\\end{gathered}"],
  ["\\begin{aligned}&\\tan^{-1}x+\\tan^{-1}y+\\tan^{-1}z\\\\ &\\quad=\\tan^{-1}\\left[\\dfrac{x+y+z-xyz}{1-xy-yz-zx}\\right]\\end{aligned}", "\\begin{gathered}\\tan^{-1}x+\\tan^{-1}y\\\\+\\tan^{-1}z\\\\ \\,=\\tan^{-1}\\left[\\dfrac{x+y+z-xyz}{1-xy-yz-zx}\\right]\\end{gathered}"],
  ["\\begin{aligned}\\sin S&=\\sin(A+B)\\cos C\\\\&\\quad+\\cos(A+B)\\sin C\\\\&=K[x+y+(1-xy)z]=KN\\end{aligned}", "\\begin{gathered}\\sin S\\\\=\\sin(A+B)\\cos C\\\\\\,+\\cos(A+B)\\sin C\\\\=K[x+y+(1-xy)z]\\\\=KN\\end{gathered}"],
  ["\\begin{aligned}\\cos S&=\\cos(A+B)\\cos C\\\\&\\quad-\\sin(A+B)\\sin C\\\\&=K[1-xy-(x+y)z]=KD\\end{aligned}", "\\begin{gathered}\\cos S\\\\=\\cos(A+B)\\cos C\\\\\\,-\\sin(A+B)\\sin C\\\\=K[1-xy-(x+y)z]\\\\=KD\\end{gathered}"],
  ["\\begin{aligned}&\\sin(A+B+C)\\\\&=\\sin A\\cos B\\cos C+\\cos A\\sin B\\cos C\\\\&\\quad+\\cos A\\cos B\\sin C-\\sin A\\sin B\\sin C\\end{aligned}", "\\begin{gathered}\\sin(A+B+C)\\\\=\\sin A\\cos B\\cos C\\\\+\\cos A\\sin B\\cos C\\\\\\,+\\cos A\\cos B\\sin C\\\\-\\sin A\\sin B\\sin C\\end{gathered}"],
  ["\\begin{aligned}\\sin(A+B+C)&=\\sin(A+B)\\cos C\\\\&\\quad+\\cos(A+B)\\sin C\\end{aligned}", "\\begin{gathered}\\sin(A+B+C)\\\\=\\sin(A+B)\\cos C\\\\\\,+\\cos(A+B)\\sin C\\end{gathered}"],
  ["\\begin{aligned}&\\tan^{-1}(x-1)+\\tan^{-1}x\\\\ &\\quad{}+\\tan^{-1}(x+1)=\\tan^{-1}(3x)\\end{aligned}", "\\begin{gathered}\\tan^{-1}(x-1)+\\tan^{-1}x\\\\ \\,{}+\\tan^{-1}(x+1)\\\\=\\tan^{-1}(3x)\\end{gathered}"],
  ["\\begin{aligned}F(-4,-3)&=16+9+20-6-5\\\\&=34\\end{aligned}", "\\begin{gathered}F(-4,-3)\\\\=16+9+20-6-5\\\\=34\\end{gathered}"],
  ["\\begin{aligned}PF_2-PF_1&=(ex+a)-(ex-a)\\\\&=2a\\end{aligned}", "\\begin{gathered}PF_2-PF_1\\\\=(ex+a)-(ex-a)\\\\=2a\\end{gathered}"],
  ["\\begin{aligned}PF_1-PF_2&=(a-ex)-(-ex-a)\\\\&=2a\\end{aligned}", "\\begin{gathered}PF_1-PF_2\\\\=(a-ex)-(-ex-a)\\\\=2a\\end{gathered}"],
  ["\\begin{aligned}\\mathbf F&=(-3+4+4,6-10+7,-3+12)\\\\&=(5,3,9)\\end{aligned}", "\\begin{gathered}\\mathbf F\\\\=(-3+4+4,6-10+7,\\\\-3+12)\\\\=(5,3,9)\\end{gathered}"],
  ["\\begin{aligned}\\mathbf r&=(3,6,-2)+s(-4,-8,8)\\\\&\\quad+t(3,-2,0)\\end{aligned}", "\\begin{gathered}\\mathbf r\\\\=(3,6,-2)\\\\+s(-4,-8,8)\\\\\\,+t(3,-2,0)\\end{gathered}"],
  ["\\begin{aligned}\\mathbf w\\cdot(\\mathbf u\\times\\mathbf v)&=2(4-m^4)-2(m^2-2)\\\\&=-2(m^2-2)(m^2+3)=0\\end{aligned}", "\\begin{gathered}\\mathbf w\\cdot(\\mathbf u\\times\\mathbf v)\\\\=2(4-m^4)-2(m^2-2)\\\\=-2(m^2-2)(m^2+3)=0\\end{gathered}"],
  ["\\begin{aligned} (x + 4)(x - 1) + (y + 2)(y - 1) &= 0 \\\\ x^2 + 3x - 4 + y^2 + y - 2 &= 0 \\\\ x^2 + y^2 + 3x + y - 6 &= 0 \\end{aligned}", "\\begin{gathered}(x + 4)(x - 1)\\\\+ (y + 2)(y - 1) = 0 \\\\ x^2 + 3x - 4\\\\+ y^2 + y - 2 = 0 \\\\ x^2 + y^2 + 3x + y - 6 = 0\\end{gathered}"],
  ["\\begin{aligned} r^2 &= 4^2 + 3^2 = 25 \\\\ (x - 2)^2 + (y - 1)^2 &= 25 \\\\ x^2 + y^2 - 4x - 2y - 20 &= 0 \\end{aligned}", "\\begin{gathered}r^2 = 4^2 + 3^2 = 25 \\\\ (x - 2)^2 + (y - 1)^2 = 25 \\\\ x^2 + y^2 - 4x\\\\- 2y - 20 = 0\\end{gathered}"],
  ["\\begin{aligned} O_1 &= (2 + 10, 0) = (12, 0) \\\\ O_2 &= (2 + 20 + 2 + 10, 0) = (34, 0) \\end{aligned}", "\\begin{gathered}O_1 = (2 + 10, 0) = (12, 0) \\\\ O_2 = (2 + 20 + 2 + 10, 0) \\\\= (34, 0)\\end{gathered}"],
  ["\\begin{aligned} (y + 2)^2 &= -4(3)(x - 5) \\\\ y^2 + 4y + 4 &= -12x + 60 \\\\ y^2 + 4y + 12x - 56 &= 0 \\end{aligned}", "\\begin{gathered}(y + 2)^2 = -4(3)(x - 5) \\\\ y^2 + 4y + 4 = -12x + 60 \\\\ y^2 + 4y + 12x - 56 = 0\\end{gathered}"],
  ["\\text{Vertex }(2,-1),\\quad \\text{Focus }\\left(2,\\dfrac{1}{4}\\right),\\quad \\text{Directrix } y = -\\dfrac{9}{4},\\quad \\text{LR} = 5", "\\begin{gathered}\\text{Vertex }(2,-1),\\\\ \\text{Focus }\\left(2,\\dfrac{1}{4}\\right),\\\\ \\text{Directrix } y = -\\dfrac{9}{4},\\\\ \\text{LR} = 5\\end{gathered}"],
  ["\\begin{aligned} \\sqrt{(x - 2)^2 + (y - 3)^2} &= \\dfrac{1}{2}|x - 7| \\\\ 4\\bigl((x-2)^2 + (y-3)^2\\bigr) &= (x - 7)^2 \\\\ 3x^2 + 4y^2 - 2x - 24y + 3 &= 0 \\end{aligned}", "\\begin{gathered}\\sqrt{(x - 2)^2 + (y - 3)^2} \\\\= \\dfrac{1}{2}|x - 7| \\\\ 4\\bigl((x-2)^2 + (y-3)^2\\bigr) \\\\= (x - 7)^2 \\\\ 3x^2 + 4y^2 - 2x\\\\-24y + 3 = 0\\end{gathered}"],
  ["\\begin{aligned}&4x^2-16x+16+4y^2-24y+36\\\\&\\quad=x^2-14x+49\\end{aligned}", "\\begin{gathered}4x^2-16x+16\\\\+4y^2-24y+36\\\\\\\\=x^2-14x+49\\end{gathered}"],
  ["\\text{Centre }(-3,1);\\quad \\text{Vertices }(-3,5),(-3,-3);\\quad \\text{Foci }(-3,1\\pm 2\\sqrt{3});\\quad \\text{LR}=2", "\\begin{gathered}\\text{Centre }(-3,1);\\\\ \\text{Vertices }(-3,5),(-3,-3);\\\\ \\text{Foci }(-3,1\\pm 2\\sqrt{3});\\\\ \\text{LR}=2\\end{gathered}"],
  ["\\text{Vertices: } (\\pm 4, 0),\\qquad \\text{Foci: } (\\pm 5, 0)", "\\begin{gathered}\\text{Vertices: } (\\pm 4, 0),\\\\ \\text{Foci: } (\\pm 5, 0)\\end{gathered}"],
  ["\\text{Vertices: }(-4, 0),\\; (4, 0);\\qquad \\text{Foci: }(-5, 0),\\; (5, 0)", "\\begin{gathered}\\text{Vertices: }(-4, 0),\\; (4, 0);\\\\ \\text{Foci: }(-5, 0),\\; (5, 0)\\end{gathered}"],
  ["\\text{Centre }(2,1);\\quad \\text{Foci }(8,1),(-4,1);\\quad e = \\dfrac{6}{5}", "\\begin{gathered}\\text{Centre }(2,1);\\\\ \\text{Foci }(8,1),(-4,1);\\\\ e = \\dfrac{6}{5}\\end{gathered}"],
  ["\\text{(1) } y^2 = \\dfrac{40}{3}x,\\qquad \\text{(2) } \\dfrac{10}{3}\\text{ cm from the vertex}", "\\begin{gathered}\\text{(1) } y^2 = \\dfrac{40}{3}x,\\\\ \\text{(2) } \\dfrac{10}{3}\\text{ cm from the vertex}\\end{gathered}"],
  ["\\begin{aligned}D&=10[10(10)-(-6)(2)]\\\\&\\quad-(-12)[(-6)(10)-(-6)(-4)]\\\\&\\quad+(-4)[(-6)(2)-10(-4)]\\end{aligned}", "\\begin{gathered}D=10[10(10)-(-6)(2)]\\\\\\,-(-12)[(-6)(10)\\\\-(-6)(-4)]\\\\\\,+(-4)[(-6)(2)-10(-4)]\\end{gathered}"],
  ["\\begin{aligned} \\Delta < 0 &\\iff -1 < p < 2 \\quad \\text{(கற்பனை மூலங்கள்)} \\\\ \\Delta = 0 &\\iff p = -1 \\text{ அல்லது } p = 2 \\quad \\text{(சமமான மெய் மூலங்கள்)} \\\\ \\Delta > 0 &\\iff p < -1 \\text{ அல்லது } p > 2 \\quad \\text{(வெவ்வேறு மெய் மூலங்கள்)} \\end{aligned}", "\\begin{gathered}\\Delta < 0 \\iff -1 < p < 2 \\\\ \\text{(கற்பனை மூலங்கள்)} \\\\ \\Delta = 0 \\iff p = -1 \\\\\\text{அல்லது } p = 2 \\\\ \\text{(சமமான மெய்}\\\\\\text{மூலங்கள்)} \\\\ \\Delta > 0 \\iff p < -1 \\\\\\text{அல்லது } p > 2 \\\\ \\text{(வெவ்வேறு மெய்}\\\\\\text{மூலங்கள்)}\\end{gathered}"],
  ["\\text{தொடுகோடு: } 3x - 4y + 25 = 0,\\qquad \\text{செங்குத்துக்கோடு: } 4x + 3y = 0", "\\begin{gathered}\\text{தொடுகோடு: }\\\\ 3x - 4y + 25 = 0,\\\\ \\text{செங்குத்துக்கோடு: }\\\\ 4x + 3y = 0\\end{gathered}"],
  ["\\text{முனைகள்: }(1,4),(-11,4);\\quad \\text{குவியங்கள்: }(-5\\pm 4\\sqrt{2},4);\\quad 2a=12,\\; 2b=4", "\\begin{gathered}\\text{முனைகள்: }\\\\(1,4),(-11,4);\\\\ \\text{குவியங்கள்: }\\\\(-5\\pm 4\\sqrt{2},4);\\\\ 2a=12,\\; 2b=4\\end{gathered}"],
  ["\\text{முனைகள்: }(-4, 0),\\; (4, 0);\\qquad \\text{குவியங்கள்: }(-5, 0),\\; (5, 0)", "\\begin{gathered}\\text{முனைகள்: }\\\\(-4, 0),\\; (4, 0);\\\\ \\text{குவியங்கள்: }\\\\(-5, 0),\\; (5, 0)\\end{gathered}"],
  ["\\begin{aligned} c &= \\sqrt{25 + 11} = 6 \\\\ \\text{குவியங்கள்: } & (2 \\pm 6, 1) = (8, 1),\\; (-4, 1) \\\\ e &= \\dfrac{c}{a} = \\dfrac{6}{5} \\end{aligned}", "\\begin{gathered}c = \\sqrt{25 + 11} = 6 \\\\ \\text{குவியங்கள்: }  (2 \\pm 6, 1) \\\\= (8, 1),\\; (-4, 1) \\\\ e = \\dfrac{c}{a} = \\dfrac{6}{5}\\end{gathered}"],
  ["\\text{மையம் }(2,1);\\quad \\text{குவியங்கள் }(8,1),(-4,1);\\quad e = \\dfrac{6}{5}", "\\begin{gathered}\\text{மையம் }(2,1);\\\\ \\text{குவியங்கள் }\\\\(8,1),(-4,1);\\\\ e = \\dfrac{6}{5}\\end{gathered}"],
  ["\\text{தொடுகோடு: } 2x + y + 1 = 0,\\qquad \\text{செங்குத்துக்கோடு: } x - 2y - 7 = 0", "\\begin{gathered}\\text{தொடுகோடு: }\\\\ 2x + y + 1 = 0,\\\\ \\text{செங்குத்துக்கோடு: }\\\\ x - 2y - 7 = 0\\end{gathered}"],
  ["\\text{தொடுகோடு: } x + 2y - 8 = 0,\\qquad \\text{செங்குத்துக்கோடு: } 2x - y - 6 = 0", "\\begin{gathered}\\text{தொடுகோடு: }\\\\ x + 2y - 8 = 0,\\\\ \\text{செங்குத்துக்கோடு: }\\\\ 2x - y - 6 = 0\\end{gathered}"],
  ["\\text{திசைக் கொசைன்கள்: } -\\dfrac{1}{\\sqrt{5}},\\; 0,\\; -\\dfrac{2}{\\sqrt{5}}", "\\begin{gathered}\\text{திசைக் கொசைன்கள்: }\\\\-\\dfrac{1}{\\sqrt{5}},\\; 0,\\; -\\dfrac{2}{\\sqrt{5}}\\end{gathered}"]
]);
