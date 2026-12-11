'use strict';

// These Tamil reason fields contain calculations rather than prose. The
// display expressions keep the transformations that precede the answer.
const entries = {
  'c9-2-example-2-16': {
    1: [String.raw`\text{(i)}\quad 8=2^3`,String.raw`\text{(ii)}\quad 32=2^5`,String.raw`\text{(iii)}\quad \frac14=\frac{1}{2^2}=2^{-2}`],
    2: [String.raw`\text{(iv)}\quad \sqrt2=2^{1/2}`,String.raw`\text{(v)}\quad \sqrt8=\sqrt{2^3}=(2^3)^{1/2}=2^{3/2}`],
  },
  'c9-2-example-2-19': {
    1: [String.raw`\text{(i)}\quad \sqrt8=\sqrt{4\cdot2}=2\sqrt2`,
        String.raw`\text{(ii)}\quad \sqrt[3]{192}=\sqrt[3]{64\cdot3}=4\sqrt[3]{3}`],
  },
  'c9-2-example-2-31': {
    2: [String.raw`\text{(ii)}\quad (5.0\times10^{-8})^3=125\times10^{-24}`,String.raw`\qquad =1.25\times10^{-22}`],
    3: [String.raw`\text{(iii)}\quad (3\times10^5)^3(2\times10^3)^4`,String.raw`\qquad=27\times16\times10^{27}=432\times10^{27}`,String.raw`\qquad=4.32\times10^{29}`],
    4: [String.raw`\text{(iv)}\quad \frac{(4\times10^6)^3}{(2\times10^{-5})^4}`,String.raw`\qquad=\frac{64\times10^{18}}{16\times10^{-20}}=4.0\times10^{38}`],
  },
  'c9-3-example-3-9': {
    1: [String.raw`\text{(i)}\quad 5x-3=0\Longrightarrow x=\frac35`,String.raw`\text{(ii)}\quad -7-4x=0\Longrightarrow x=-\frac74`],
  },
  'c9-3-example-3-16': {
    1: [String.raw`\text{(i)}\quad 9x^2+24xy+16y^2`,String.raw`\text{(ii)}\quad 4a^2-12ab+9b^2`],
    2: [String.raw`\text{(iii)}\quad 25x^2-16y^2`,String.raw`\text{(iv)}\quad m^2-3m-40`],
  },
  'c9-3-example-3-23': {1:[String.raw`3abc=3(10)(-15)(5)=-2250`]},
  'c9-3-example-3-24': {
    1: [String.raw`\text{(i)}\quad am+bm+cm=m(a+b+c)`,String.raw`\text{(ii)}\quad a^3-a^2b=a^2(a-b)`],
    2: [String.raw`\text{(iii)}\quad (5a-10b)+(2ac-4bc)`,
        String.raw`\qquad=5(a-2b)+2c(a-2b)`,String.raw`\qquad=(a-2b)(5+2c)`],
    3: [String.raw`\text{(iv)}\quad (x-xy)+(y-1)`,
        String.raw`\qquad=x(1-y)-1(1-y)=(x-1)(1-y)`],
  },
  'c9-3-example-3-25': {
    1: [String.raw`\text{(i)}\quad (3x+2y)^2`,String.raw`\text{(ii)}\quad (5a-1)^2`,String.raw`\text{(iii)}\quad (6m+7n)(6m-7n)`],
    2: [String.raw`\text{(iv)}\quad x(x+1)(x-1)`,String.raw`\text{(v)}\quad (x^2+4)(x+2)(x-2)`],
  },
  'c9-3-example-3-26': {
    1: [String.raw`\text{(i)}\quad (3x+5y)(9x^2-15xy+25y^2)`,String.raw`\text{(ii)}\quad (6m-7n)(36m^2+42mn+49n^2)`],
    3: [String.raw`\text{(iv)}\quad (2x+3y+4z)\left(4x^2+9y^2+16z^2\right.`,String.raw`\qquad\left.{}-6xy-12yz-8zx\right)`],
  },
  'c9-3-example-3-41': {
    1: [String.raw`\text{(i)}\quad \text{மீ.பொ.வ.}=2^3xy^2=8xy^2`,String.raw`\text{(ii)}\quad y^3+1=(y+1)(y^2-y+1)`,
        String.raw`\qquad y^2-1=(y+1)(y-1)`,String.raw`\qquad\text{மீ.பொ.வ.}=y+1`],
  },
  'g9-ch3-ex3.2-q4': {
    1: [String.raw`\text{(ii)}\quad x+3=0\Longrightarrow x=-3`],
    2: [String.raw`\text{(iii)}\quad 10x+9=0\Longrightarrow 10x=-9\Longrightarrow x=-\frac9{10}`],
    3: [String.raw`\text{(iv)}\quad 9x-4=0\Longrightarrow 9x=4\Longrightarrow x=\frac49`],
  },
  'g9-ch3-ex3.2-q3-v': {1:[String.raw`ax=0`]},
  'g9-ch3-ex3.2-q3-vi': {1:[String.raw`ax+b=0`],2:[String.raw`ax=-b`]},
  'g9-ch3-ex3.4-q13-ii': {1:[String.raw`3abc=-\frac94`]},
  'g9-ch3-ex3.4-q14': {1:[String.raw`3(2x)(-3y)(-4z)=72xyz`]},
  'g9-ch3-ex3.5-q2-ii': {1:[String.raw`a^2-8ab+16b^2=(a-4b)^2`]},
  'g9-ch3-ex3.6-q2-i': {0:[String.raw`ac=20,\quad b=9\Longrightarrow 4,5`]},
  'g9-ch3-ex3.6-q2-ii': {0:[String.raw`ac=-210,\quad b=-29\Longrightarrow -35,6`]},
  'g9-ch3-ex3.6-q3-iii': {0:[String.raw`ac=-15,\quad b=2\Longrightarrow 5,-3`]},
  'c9-4-example-4-6': {1:[String.raw`AB-CD=2AM-2CM=2(AM-CM)=2AC`]},
  'c9-4-example-4-7': {
    1: [String.raw`\text{(i)}\quad x^\circ=2\cdot 50^\circ=100^\circ`,String.raw`\text{(ii)}\quad x^\circ=\frac12\cdot 260^\circ=130^\circ`],
  },
  'c9-5-example-5-5': {
    1: [String.raw`AB=\sqrt{18}=3\sqrt2`,String.raw`BC=\sqrt8=2\sqrt2`,String.raw`AC=\sqrt{50}=5\sqrt2`],
  },
  'c9-5-example-5-6': {
    1: [String.raw`AB^2=81+25=106`,String.raw`BC^2=25+81=106`,String.raw`AC^2=16+196=212`],
  },
  'c9-5-example-5-8': {
    1: [String.raw`AB=\sqrt{(11-7)^2+(0-3)^2}`,String.raw`\qquad=\sqrt{4^2+(-3)^2}=\sqrt{16+9}=\sqrt{25}=5`],
  },
  'c9-6-example-6-5': {
    1: [String.raw`\text{(i)}\quad \frac{1+\sqrt3}2`,String.raw`\text{(ii)}\quad \sqrt3\cdot\frac1{\sqrt3}=1`],
    2: [String.raw`\text{(iii)}\quad \frac{\sqrt3+1}3`,String.raw`\text{(iv)}\quad \frac12+\frac12=1`],
  },
  'c9-6-example-6-7': {
    1: [String.raw`\text{(i)}\quad \sin 74^\circ=\cos 16^\circ`,String.raw`\text{(ii)}\quad \tan 12^\circ=\cot 78^\circ`,
        String.raw`\text{(iii)}\quad \csc 39^\circ=\sec 51^\circ`],
  },
  'c9-6-example-6-8': {
    1: [String.raw`\text{(i)}\quad \frac{\cos 41^\circ}{\cos 41^\circ}=1`,String.raw`\text{(ii)}\quad \frac{\csc 27^\circ}{\csc 27^\circ}=1`],
  },
  'c9-6-example-6-9': {
    1: [String.raw`\text{(i)}\quad (\tan7^\circ\cot7^\circ)(\tan23^\circ\cot23^\circ)\tan60^\circ`,
        String.raw`\qquad=1\cdot1\cdot\sqrt3=\sqrt3`],
    2: [String.raw`\text{(ii)}\quad \frac{\sin55^\circ}{\sin55^\circ}+\frac{\cos78^\circ}{\cos78^\circ}-\frac{\sin72^\circ}{\sin72^\circ}`,
        String.raw`\qquad=1+1-1=1`],
  },
  'c9-6-example-6-10': {
    1: [String.raw`\text{(i)}\quad 90^\circ-A=34^\circ\Longrightarrow A=56^\circ`,
        String.raw`\text{(ii)}\quad 90^\circ-B=47^\circ\Longrightarrow B=43^\circ`],
  },
  'c9-9-example-9-5': {
    2: [String.raw`\text{(ii)}\quad P(E_2')=1-\frac{106}{1184}=\frac{1078}{1184}=\frac{539}{592}`],
  },
};

function authoredTamilWorking(item, katex) {
  if (!entries[item.id]) return undefined;
  return Object.fromEntries(Object.entries(entries[item.id]).map(([index,lines])=>{
    const fallback = item.steps[index].ta;
    const latex = String.raw`\begin{gathered}`+lines.join(String.raw`\\`)+String.raw`\end{gathered}`;
    katex.renderToString(latex,{displayMode:true,throwOnError:true,strict:'error',trust:false});
    return [index,{reasonMath:{ta:{latex,fallback,display:true}}}];
  }));
}

module.exports = {authoredTamilWorking};
