"""Additive metadata for all 250 existing Grade 12 textbook MCQs.

Assigns exact concept tags, difficulty levels, question-specific non-spoiling
bilingual hints, and choice-specific bilingual feedback without modifying any
of the 1,096 canonical exercise records.
"""

from . import bilingual

# Exact concept ID for every canonical textbook MCQ (250 items across Chapters 1-12)
CONCEPT_MAP = {
    # Chapter 1 (25 items -> g12-ch1-determinant-area + legacy lab-0..lab-9)
    "g12-ch1-ex1.8-q1": "lab-0",
    "g12-ch1-ex1.8-q2": "lab-2",
    "g12-ch1-ex1.8-q3": "g12-ch1-determinant-area",
    "g12-ch1-ex1.8-q4": "lab-1",
    "g12-ch1-ex1.8-q5": "lab-1",
    "g12-ch1-ex1.8-q6": "lab-0",
    "g12-ch1-ex1.8-q7": "lab-0",
    "g12-ch1-ex1.8-q8": "lab-0",
    "g12-ch1-ex1.8-q9": "lab-2",
    "g12-ch1-ex1.8-q10": "lab-2",
    "g12-ch1-ex1.8-q11": "lab-2",
    "g12-ch1-ex1.8-q12": "lab-1",
    "g12-ch1-ex1.8-q13": "lab-3",
    "g12-ch1-ex1.8-q14": "lab-1",
    "g12-ch1-ex1.8-q15": "lab-0",
    "g12-ch1-ex1.8-q16": "lab-2",
    "g12-ch1-ex1.8-q17": "lab-2",
    "g12-ch1-ex1.8-q18": "lab-6",
    "g12-ch1-ex1.8-q19": "lab-7",
    "g12-ch1-ex1.8-q20": "lab-0",
    "g12-ch1-ex1.8-q21": "lab-7",
    "g12-ch1-ex1.8-q22": "lab-8",
    "g12-ch1-ex1.8-q23": "lab-8",
    "g12-ch1-ex1.8-q24": "lab-1",
    "g12-ch1-ex1.8-q25": "lab-0",
    # Chapter 2 (25 items -> g12-ch2-complex-rotation + legacy complex-lab-0..8)
    "g12-ch2-ex2.9-q1": "complex-lab-0",
    "g12-ch2-ex2.9-q2": "complex-lab-0",
    "g12-ch2-ex2.9-q3": "complex-lab-1",
    "g12-ch2-ex2.9-q4": "complex-lab-3",
    "g12-ch2-ex2.9-q5": "complex-lab-4",
    "g12-ch2-ex2.9-q6": "complex-lab-4",
    "g12-ch2-ex2.9-q7": "complex-lab-4",
    "g12-ch2-ex2.9-q8": "complex-lab-4",
    "g12-ch2-ex2.9-q9": "complex-lab-3",
    "g12-ch2-ex2.9-q10": "complex-lab-2",
    "g12-ch2-ex2.9-q11": "complex-lab-4",
    "g12-ch2-ex2.9-q12": "complex-lab-5",
    "g12-ch2-ex2.9-q13": "complex-lab-3",
    "g12-ch2-ex2.9-q14": "complex-lab-5",
    "g12-ch2-ex2.9-q15": "complex-lab-5",
    "g12-ch2-ex2.9-q16": "complex-lab-6",
    "g12-ch2-ex2.9-q17": "complex-lab-6",
    "g12-ch2-ex2.9-q18": "complex-lab-4",
    "g12-ch2-ex2.9-q19": "complex-lab-8",
    "g12-ch2-ex2.9-q20": "g12-ch2-complex-rotation",
    "g12-ch2-ex2.9-q21": "complex-lab-8",
    "g12-ch2-ex2.9-q22": "complex-lab-8",
    "g12-ch2-ex2.9-q23": "complex-lab-8",
    "g12-ch2-ex2.9-q24": "g12-ch2-complex-rotation",
    "g12-ch2-ex2.9-q25": "complex-lab-8",
    # Chapter 3 (10 items)
    "g12-ch3-ex3.7-q1": "g12-ch3-polynomial-roots",
    "g12-ch3-ex3.7-q2": "g12-ch3-polynomial-roots",
    "g12-ch3-ex3.7-q3": "g12-ch3-polynomial-roots",
    "g12-ch3-ex3.7-q4": "g12-ch3-vieta-transformations",
    "g12-ch3-ex3.7-q5": "g12-ch3-higher-degree-equations",
    "g12-ch3-ex3.7-q6": "g12-ch3-polynomial-roots",
    "g12-ch3-ex3.7-q7": "g12-ch3-higher-degree-equations",
    "g12-ch3-ex3.7-q8": "g12-ch3-higher-degree-equations",
    "g12-ch3-ex3.7-q9": "g12-ch3-higher-degree-equations",
    "g12-ch3-ex3.7-q10": "g12-ch3-higher-degree-equations",
    # Chapter 4 (20 items)
    "g12-ch4-ex4.6-q1": "g12-ch4-principal-inverse-branches",
    "g12-ch4-ex4.6-q2": "g12-ch4-inverse-trig-identities",
    "g12-ch4-ex4.6-q3": "g12-ch4-inverse-trig-identities",
    "g12-ch4-ex4.6-q4": "g12-ch4-principal-inverse-branches",
    "g12-ch4-ex4.6-q5": "g12-ch4-principal-inverse-branches",
    "g12-ch4-ex4.6-q6": "g12-ch4-principal-inverse-branches",
    "g12-ch4-ex4.6-q7": "g12-ch4-reciprocal-trig-inverses",
    "g12-ch4-ex4.6-q8": "g12-ch4-principal-inverse-branches",
    "g12-ch4-ex4.6-q9": "g12-ch4-inverse-trig-identities",
    "g12-ch4-ex4.6-q10": "g12-ch4-inverse-trig-identities",
    "g12-ch4-ex4.6-q11": "g12-ch4-principal-inverse-branches",
    "g12-ch4-ex4.6-q12": "g12-ch4-inverse-trig-identities",
    "g12-ch4-ex4.6-q13": "g12-ch4-principal-inverse-branches",
    "g12-ch4-ex4.6-q14": "g12-ch4-inverse-trig-identities",
    "g12-ch4-ex4.6-q15": "g12-ch4-reciprocal-trig-inverses",
    "g12-ch4-ex4.6-q16": "g12-ch4-inverse-trig-identities",
    "g12-ch4-ex4.6-q17": "g12-ch4-inverse-trig-identities",
    "g12-ch4-ex4.6-q18": "g12-ch4-inverse-trig-identities",
    "g12-ch4-ex4.6-q19": "g12-ch4-reciprocal-trig-inverses",
    "g12-ch4-ex4.6-q20": "g12-ch4-inverse-trig-identities",
    # Chapter 5 (25 items)
    "g12-ch5-ex5.6-q1": "g12-ch5-circle-tangent-normal",
    "g12-ch5-ex5.6-q2": "g12-ch5-ellipse-hyperbola-parameters",
    "g12-ch5-ex5.6-q3": "g12-ch5-circle-tangent-normal",
    "g12-ch5-ex5.6-q4": "g12-ch5-circle-tangent-normal",
    "g12-ch5-ex5.6-q5": "g12-ch5-circle-tangent-normal",
    "g12-ch5-ex5.6-q6": "g12-ch5-circle-tangent-normal",
    "g12-ch5-ex5.6-q7": "g12-ch5-circle-tangent-normal",
    "g12-ch5-ex5.6-q8": "g12-ch5-ellipse-hyperbola-parameters",
    "g12-ch5-ex5.6-q9": "g12-ch5-circle-tangent-normal",
    "g12-ch5-ex5.6-q10": "g12-ch5-ellipse-hyperbola-parameters",
    "g12-ch5-ex5.6-q11": "g12-ch5-ellipse-hyperbola-parameters",
    "g12-ch5-ex5.6-q12": "g12-ch5-ellipse-hyperbola-parameters",
    "g12-ch5-ex5.6-q13": "g12-ch5-ellipse-hyperbola-parameters",
    "g12-ch5-ex5.6-q14": "g12-ch5-ellipse-hyperbola-parameters",
    "g12-ch5-ex5.6-q15": "g12-ch5-circle-tangent-normal",
    "g12-ch5-ex5.6-q16": "g12-ch5-circle-tangent-normal",
    "g12-ch5-ex5.6-q17": "g12-ch5-ellipse-hyperbola-parameters",
    "g12-ch5-ex5.6-q18": "g12-ch5-ellipse-hyperbola-parameters",
    "g12-ch5-ex5.6-q19": "g12-ch5-ellipse-hyperbola-parameters",
    "g12-ch5-ex5.6-q20": "g12-ch5-ellipse-hyperbola-parameters",
    "g12-ch5-ex5.6-q21": "g12-ch5-ellipse-hyperbola-parameters",
    "g12-ch5-ex5.6-q22": "g12-ch5-circle-tangent-normal",
    "g12-ch5-ex5.6-q23": "g12-ch5-focus-and-directrix",
    "g12-ch5-ex5.6-q24": "g12-ch5-ellipse-hyperbola-parameters",
    "g12-ch5-ex5.6-q25": "g12-ch5-circle-tangent-normal",
    # Chapter 6 (25 items)
    "g12-ch6-ex6.10-q1": "g12-ch6-cross-and-triple-products",
    "g12-ch6-ex6.10-q2": "g12-ch6-cross-and-triple-products",
    "g12-ch6-ex6.10-q3": "g12-ch6-cross-and-triple-products",
    "g12-ch6-ex6.10-q4": "g12-ch6-cross-and-triple-products",
    "g12-ch6-ex6.10-q5": "g12-ch6-cross-and-triple-products",
    "g12-ch6-ex6.10-q6": "g12-ch6-cross-and-triple-products",
    "g12-ch6-ex6.10-q7": "g12-ch6-cross-and-triple-products",
    "g12-ch6-ex6.10-q8": "g12-ch6-cross-and-triple-products",
    "g12-ch6-ex6.10-q9": "g12-ch6-cross-and-triple-products",
    "g12-ch6-ex6.10-q10": "g12-ch6-cross-and-triple-products",
    "g12-ch6-ex6.10-q11": "g12-ch6-cross-and-triple-products",
    "g12-ch6-ex6.10-q12": "g12-ch6-cross-and-triple-products",
    "g12-ch6-ex6.10-q13": "g12-ch6-cross-and-triple-products",
    "g12-ch6-ex6.10-q14": "g12-ch6-cross-and-triple-products",
    "g12-ch6-ex6.10-q15": "g12-ch6-lines-planes-and-reflection",
    "g12-ch6-ex6.10-q16": "g12-ch6-lines-planes-and-reflection",
    "g12-ch6-ex6.10-q17": "g12-ch6-lines-planes-and-reflection",
    "g12-ch6-ex6.10-q18": "g12-ch6-lines-planes-and-reflection",
    "g12-ch6-ex6.10-q19": "g12-ch6-lines-planes-and-reflection",
    "g12-ch6-ex6.10-q20": "g12-ch6-lines-planes-and-reflection",
    "g12-ch6-ex6.10-q21": "g12-ch6-vector-projection",
    "g12-ch6-ex6.10-q22": "g12-ch6-lines-planes-and-reflection",
    "g12-ch6-ex6.10-q23": "g12-ch6-lines-planes-and-reflection",
    "g12-ch6-ex6.10-q24": "g12-ch6-lines-planes-and-reflection",
    "g12-ch6-ex6.10-q25": "g12-ch6-lines-planes-and-reflection",
    # Chapter 7 (20 items)
    "g12-ch7-ex7.10-q1": "g12-ch7-secant-to-tangent",
    "g12-ch7-ex7.10-q2": "g12-ch7-secant-to-tangent",
    "g12-ch7-ex7.10-q3": "g12-ch7-secant-to-tangent",
    "g12-ch7-ex7.10-q4": "g12-ch7-secant-to-tangent",
    "g12-ch7-ex7.10-q5": "g12-ch7-secant-to-tangent",
    "g12-ch7-ex7.10-q6": "g12-ch7-secant-to-tangent",
    "g12-ch7-ex7.10-q7": "g12-ch7-secant-to-tangent",
    "g12-ch7-ex7.10-q8": "g12-ch7-secant-to-tangent",
    "g12-ch7-ex7.10-q9": "g12-ch7-secant-to-tangent",
    "g12-ch7-ex7.10-q10": "g12-ch7-series-and-indeterminate-forms",
    "g12-ch7-ex7.10-q11": "g12-ch7-extrema-and-curve-sketching",
    "g12-ch7-ex7.10-q12": "g12-ch7-mean-value-theorem",
    "g12-ch7-ex7.10-q13": "g12-ch7-mean-value-theorem",
    "g12-ch7-ex7.10-q14": "g12-ch7-extrema-and-curve-sketching",
    "g12-ch7-ex7.10-q15": "g12-ch7-extrema-and-curve-sketching",
    "g12-ch7-ex7.10-q16": "g12-ch7-extrema-and-curve-sketching",
    "g12-ch7-ex7.10-q17": "g12-ch7-extrema-and-curve-sketching",
    "g12-ch7-ex7.10-q18": "g12-ch7-extrema-and-curve-sketching",
    "g12-ch7-ex7.10-q19": "g12-ch7-extrema-and-curve-sketching",
    "g12-ch7-ex7.10-q20": "g12-ch7-extrema-and-curve-sketching",
    # Chapter 8 (15 items)
    "g12-ch8-ex8.8-q1": "g12-ch8-differentials-and-linearization",
    "g12-ch8-ex8.8-q2": "g12-ch8-differentials-and-linearization",
    "g12-ch8-ex8.8-q3": "g12-ch8-partial-derivative-slices",
    "g12-ch8-ex8.8-q4": "g12-ch8-partial-derivative-slices",
    "g12-ch8-ex8.8-q5": "g12-ch8-partial-derivative-slices",
    "g12-ch8-ex8.8-q6": "g12-ch8-partial-derivative-slices",
    "g12-ch8-ex8.8-q7": "g12-ch8-differentials-and-linearization",
    "g12-ch8-ex8.8-q8": "g12-ch8-differentials-and-linearization",
    "g12-ch8-ex8.8-q9": "g12-ch8-differentials-and-linearization",
    "g12-ch8-ex8.8-q10": "g12-ch8-partial-derivative-slices",
    "g12-ch8-ex8.8-q11": "g12-ch8-differentials-and-linearization",
    "g12-ch8-ex8.8-q12": "g12-ch8-partial-derivative-slices",
    "g12-ch8-ex8.8-q13": "g12-ch8-differentials-and-linearization",
    "g12-ch8-ex8.8-q14": "g12-ch8-partial-derivative-slices",
    "g12-ch8-ex8.8-q15": "g12-ch8-partial-derivative-slices",
    # Chapter 9 (20 items)
    "g12-ch9-ex9.10-q1": "g12-ch9-signed-area-and-definite-integral",
    "g12-ch9-ex9.10-q2": "g12-ch9-signed-area-and-definite-integral",
    "g12-ch9-ex9.10-q3": "g12-ch9-signed-area-and-definite-integral",
    "g12-ch9-ex9.10-q4": "g12-ch9-signed-area-and-definite-integral",
    "g12-ch9-ex9.10-q5": "g12-ch9-signed-area-and-definite-integral",
    "g12-ch9-ex9.10-q6": "g12-ch9-signed-area-and-definite-integral",
    "g12-ch9-ex9.10-q7": "g12-ch9-signed-area-and-definite-integral",
    "g12-ch9-ex9.10-q8": "g12-ch9-area-between-curves-and-volume",
    "g12-ch9-ex9.10-q9": "g12-ch9-signed-area-and-definite-integral",
    "g12-ch9-ex9.10-q10": "g12-ch9-signed-area-and-definite-integral",
    "g12-ch9-ex9.10-q11": "g12-ch9-improper-reduction-gamma-integrals",
    "g12-ch9-ex9.10-q12": "g12-ch9-signed-area-and-definite-integral",
    "g12-ch9-ex9.10-q13": "g12-ch9-improper-reduction-gamma-integrals",
    "g12-ch9-ex9.10-q14": "g12-ch9-improper-reduction-gamma-integrals",
    "g12-ch9-ex9.10-q15": "g12-ch9-improper-reduction-gamma-integrals",
    "g12-ch9-ex9.10-q16": "g12-ch9-area-between-curves-and-volume",
    "g12-ch9-ex9.10-q17": "g12-ch9-signed-area-and-definite-integral",
    "g12-ch9-ex9.10-q18": "g12-ch9-improper-reduction-gamma-integrals",
    "g12-ch9-ex9.10-q19": "g12-ch9-improper-reduction-gamma-integrals",
    "g12-ch9-ex9.10-q20": "g12-ch9-signed-area-and-definite-integral",
    # Chapter 10 (25 items)
    "g12-ch10-ex10.9-q1": "g12-ch10-differential-equation-families",
    "g12-ch10-ex10.9-q2": "g12-ch10-differential-equation-families",
    "g12-ch10-ex10.9-q3": "g12-ch10-differential-equation-families",
    "g12-ch10-ex10.9-q4": "g12-ch10-differential-equation-families",
    "g12-ch10-ex10.9-q5": "g12-ch10-differential-equation-families",
    "g12-ch10-ex10.9-q6": "g12-ch10-first-order-ode-methods",
    "g12-ch10-ex10.9-q7": "g12-ch10-first-order-ode-methods",
    "g12-ch10-ex10.9-q8": "g12-ch10-first-order-ode-methods",
    "g12-ch10-ex10.9-q9": "g12-ch10-first-order-ode-methods",
    "g12-ch10-ex10.9-q10": "g12-ch10-first-order-ode-methods",
    "g12-ch10-ex10.9-q11": "g12-ch10-differential-equation-families",
    "g12-ch10-ex10.9-q12": "g12-ch10-differential-equation-families",
    "g12-ch10-ex10.9-q13": "g12-ch10-first-order-ode-methods",
    "g12-ch10-ex10.9-q14": "g12-ch10-first-order-ode-methods",
    "g12-ch10-ex10.9-q15": "g12-ch10-first-order-ode-methods",
    "g12-ch10-ex10.9-q16": "g12-ch10-first-order-ode-methods",
    "g12-ch10-ex10.9-q17": "g12-ch10-first-order-ode-methods",
    "g12-ch10-ex10.9-q18": "g12-ch10-first-order-ode-methods",
    "g12-ch10-ex10.9-q19": "g12-ch10-differential-equation-families",
    "g12-ch10-ex10.9-q20": "g12-ch10-differential-equation-families",
    "g12-ch10-ex10.9-q21": "g12-ch10-first-order-ode-methods",
    "g12-ch10-ex10.9-q22": "g12-ch10-first-order-ode-methods",
    "g12-ch10-ex10.9-q23": "g12-ch10-first-order-ode-methods",
    "g12-ch10-ex10.9-q24": "g12-ch10-first-order-ode-methods",
    "g12-ch10-ex10.9-q25": "g12-ch10-differential-equation-families",
    # Chapter 11 (20 items)
    "g12-ch11-ex11.6-q1": "g12-ch11-expectation-and-variance",
    "g12-ch11-ex11.6-q2": "g12-ch11-density-and-cumulative-probability",
    "g12-ch11-ex11.6-q3": "g12-ch11-expectation-and-variance",
    "g12-ch11-ex11.6-q4": "g12-ch11-random-variables-and-mass",
    "g12-ch11-ex11.6-q5": "g12-ch11-bernoulli-and-binomial",
    "g12-ch11-ex11.6-q6": "g12-ch11-random-variables-and-mass",
    "g12-ch11-ex11.6-q7": "g12-ch11-density-and-cumulative-probability",
    "g12-ch11-ex11.6-q8": "g12-ch11-expectation-and-variance",
    "g12-ch11-ex11.6-q9": "g12-ch11-expectation-and-variance",
    "g12-ch11-ex11.6-q10": "g12-ch11-bernoulli-and-binomial",
    "g12-ch11-ex11.6-q11": "g12-ch11-random-variables-and-mass",
    "g12-ch11-ex11.6-q12": "g12-ch11-bernoulli-and-binomial",
    "g12-ch11-ex11.6-q13": "g12-ch11-density-and-cumulative-probability",
    "g12-ch11-ex11.6-q14": "g12-ch11-random-variables-and-mass",
    "g12-ch11-ex11.6-q15": "g12-ch11-random-variables-and-mass",
    "g12-ch11-ex11.6-q16": "g12-ch11-density-and-cumulative-probability",
    "g12-ch11-ex11.6-q17": "g12-ch11-expectation-and-variance",
    "g12-ch11-ex11.6-q18": "g12-ch11-expectation-and-variance",
    "g12-ch11-ex11.6-q19": "g12-ch11-bernoulli-and-binomial",
    "g12-ch11-ex11.6-q20": "g12-ch11-bernoulli-and-binomial",
    # Chapter 12 (20 items)
    "g12-ch12-ex12.3-q1": "g12-ch12-binary-operations-and-modular-arithmetic",
    "g12-ch12-ex12.3-q2": "g12-ch12-binary-operations-and-modular-arithmetic",
    "g12-ch12-ex12.3-q3": "g12-ch12-binary-operations-and-modular-arithmetic",
    "g12-ch12-ex12.3-q4": "g12-ch12-binary-operations-and-modular-arithmetic",
    "g12-ch12-ex12.3-q5": "g12-ch12-binary-operations-and-modular-arithmetic",
    "g12-ch12-ex12.3-q6": "g12-ch12-binary-operations-and-modular-arithmetic",
    "g12-ch12-ex12.3-q7": "g12-ch12-binary-operations-and-modular-arithmetic",
    "g12-ch12-ex12.3-q8": "g12-ch12-truth-tables-and-equivalence",
    "g12-ch12-ex12.3-q9": "g12-ch12-truth-tables-and-equivalence",
    "g12-ch12-ex12.3-q10": "g12-ch12-truth-tables-and-equivalence",
    "g12-ch12-ex12.3-q11": "g12-ch12-truth-tables-and-equivalence",
    "g12-ch12-ex12.3-q12": "g12-ch12-truth-tables-and-equivalence",
    "g12-ch12-ex12.3-q13": "g12-ch12-truth-tables-and-equivalence",
    "g12-ch12-ex12.3-q14": "g12-ch12-truth-tables-and-equivalence",
    "g12-ch12-ex12.3-q15": "g12-ch12-truth-tables-and-equivalence",
    "g12-ch12-ex12.3-q16": "g12-ch12-truth-tables-and-equivalence",
    "g12-ch12-ex12.3-q17": "g12-ch12-truth-tables-and-equivalence",
    "g12-ch12-ex12.3-q18": "g12-ch12-truth-tables-and-equivalence",
    "g12-ch12-ex12.3-q19": "g12-ch12-truth-tables-and-equivalence",
    "g12-ch12-ex12.3-q20": "g12-ch12-truth-tables-and-equivalence",
}

FOUNDATION_IDS = {
    "g12-ch1-ex1.8-q3", "g12-ch1-ex1.8-q6", "g12-ch1-ex1.8-q12", "g12-ch1-ex1.8-q14", "g12-ch1-ex1.8-q15", "g12-ch1-ex1.8-q18", "g12-ch1-ex1.8-q21",
    "g12-ch2-ex2.9-q1", "g12-ch2-ex2.9-q4", "g12-ch2-ex2.9-q5", "g12-ch2-ex2.9-q9", "g12-ch2-ex2.9-q16",
    "g12-ch3-ex3.7-q1", "g12-ch3-ex3.7-q2", "g12-ch3-ex3.7-q3",
    "g12-ch4-ex4.6-q1", "g12-ch4-ex4.6-q2", "g12-ch4-ex4.6-q5", "g12-ch4-ex4.6-q7", "g12-ch4-ex4.6-q11", "g12-ch4-ex4.6-q20",
    "g12-ch5-ex5.6-q5", "g12-ch5-ex5.6-q7", "g12-ch5-ex5.6-q8", "g12-ch5-ex5.6-q12", "g12-ch5-ex5.6-q23", "g12-ch5-ex5.6-q25",
    "g12-ch6-ex6.10-q1", "g12-ch6-ex6.10-q2", "g12-ch6-ex6.10-q6", "g12-ch6-ex6.10-q15", "g12-ch6-ex6.10-q19", "g12-ch6-ex6.10-q20", "g12-ch6-ex6.10-q21", "g12-ch6-ex6.10-q24",
    "g12-ch7-ex7.10-q3", "g12-ch7-ex7.10-q4", "g12-ch7-ex7.10-q7", "g12-ch7-ex7.10-q12", "g12-ch7-ex7.10-q14", "g12-ch7-ex7.10-q20",
    "g12-ch8-ex8.8-q1", "g12-ch8-ex8.8-q3", "g12-ch8-ex8.8-q5", "g12-ch8-ex8.8-q12", "g12-ch8-ex8.8-q13", "g12-ch8-ex8.8-q15",
    "g12-ch9-ex9.10-q1", "g12-ch9-ex9.10-q2", "g12-ch9-ex9.10-q6", "g12-ch9-ex9.10-q7", "g12-ch9-ex9.10-q8", "g12-ch9-ex9.10-q16",
    "g12-ch10-ex10.9-q1", "g12-ch10-ex10.9-q4", "g12-ch10-ex10.9-q9", "g12-ch10-ex10.9-q10", "g12-ch10-ex10.9-q12", "g12-ch10-ex10.9-q19", "g12-ch10-ex10.9-q20", "g12-ch10-ex10.9-q22", "g12-ch10-ex10.9-q23",
    "g12-ch11-ex11.6-q3", "g12-ch11-ex11.6-q5", "g12-ch11-ex11.6-q7", "g12-ch11-ex11.6-q15", "g12-ch11-ex11.6-q16", "g12-ch11-ex11.6-q18",
    "g12-ch12-ex12.3-q1", "g12-ch12-ex12.3-q2", "g12-ch12-ex12.3-q3", "g12-ch12-ex12.3-q9", "g12-ch12-ex12.3-q10", "g12-ch12-ex12.3-q11", "g12-ch12-ex12.3-q12", "g12-ch12-ex12.3-q17", "g12-ch12-ex12.3-q19",
}

CHALLENGE_IDS = {
    "g12-ch1-ex1.8-q1", "g12-ch1-ex1.8-q10", "g12-ch1-ex1.8-q11", "g12-ch1-ex1.8-q19", "g12-ch1-ex1.8-q22", "g12-ch1-ex1.8-q23", "g12-ch1-ex1.8-q25",
    "g12-ch2-ex2.9-q8", "g12-ch2-ex2.9-q11", "g12-ch2-ex2.9-q12", "g12-ch2-ex2.9-q18", "g12-ch2-ex2.9-q22", "g12-ch2-ex2.9-q23", "g12-ch2-ex2.9-q25",
    "g12-ch3-ex3.7-q7", "g12-ch3-ex3.7-q8", "g12-ch3-ex3.7-q10",
    "g12-ch4-ex4.6-q10", "g12-ch4-ex4.6-q12", "g12-ch4-ex4.6-q15", "g12-ch4-ex4.6-q16", "g12-ch4-ex4.6-q17",
    "g12-ch5-ex5.6-q6", "g12-ch5-ex5.6-q13", "g12-ch5-ex5.6-q14", "g12-ch5-ex5.6-q16", "g12-ch5-ex5.6-q18", "g12-ch5-ex5.6-q20", "g12-ch5-ex5.6-q21",
    "g12-ch6-ex6.10-q3", "g12-ch6-ex6.10-q4", "g12-ch6-ex6.10-q10", "g12-ch6-ex6.10-q11", "g12-ch6-ex6.10-q12", "g12-ch6-ex6.10-q13", "g12-ch6-ex6.10-q14",
    "g12-ch7-ex7.10-q2", "g12-ch7-ex7.10-q5", "g12-ch7-ex7.10-q10", "g12-ch7-ex7.10-q15", "g12-ch7-ex7.10-q17", "g12-ch7-ex7.10-q18",
    "g12-ch8-ex8.8-q6", "g12-ch8-ex8.8-q7", "g12-ch8-ex8.8-q8", "g12-ch8-ex8.8-q9", "g12-ch8-ex8.8-q10",
    "g12-ch9-ex9.10-q3", "g12-ch9-ex9.10-q5", "g12-ch9-ex9.10-q11", "g12-ch9-ex9.10-q13", "g12-ch9-ex9.10-q14", "g12-ch9-ex9.10-q18", "g12-ch9-ex9.10-q20",
    "g12-ch10-ex10.9-q3", "g12-ch10-ex10.9-q7", "g12-ch10-ex10.9-q11", "g12-ch10-ex10.9-q17", "g12-ch10-ex10.9-q18", "g12-ch10-ex10.9-q24",
    "g12-ch11-ex11.6-q2", "g12-ch11-ex11.6-q8", "g12-ch11-ex11.6-q10", "g12-ch11-ex11.6-q11", "g12-ch11-ex11.6-q13", "g12-ch11-ex11.6-q19",
    "g12-ch12-ex12.3-q4", "g12-ch12-ex12.3-q6", "g12-ch12-ex12.3-q14", "g12-ch12-ex12.3-q18", "g12-ch12-ex12.3-q20",
}

STANDARD_IDS = {
    "g12-ch1-ex1.8-q2", "g12-ch1-ex1.8-q4", "g12-ch1-ex1.8-q5", "g12-ch1-ex1.8-q7",
    "g12-ch1-ex1.8-q8", "g12-ch1-ex1.8-q9", "g12-ch1-ex1.8-q13", "g12-ch1-ex1.8-q16",
    "g12-ch1-ex1.8-q17", "g12-ch1-ex1.8-q20", "g12-ch1-ex1.8-q24",
    "g12-ch2-ex2.9-q2", "g12-ch2-ex2.9-q3", "g12-ch2-ex2.9-q6", "g12-ch2-ex2.9-q7",
    "g12-ch2-ex2.9-q10", "g12-ch2-ex2.9-q13", "g12-ch2-ex2.9-q14", "g12-ch2-ex2.9-q15",
    "g12-ch2-ex2.9-q17", "g12-ch2-ex2.9-q19", "g12-ch2-ex2.9-q20", "g12-ch2-ex2.9-q21",
    "g12-ch2-ex2.9-q24",
    "g12-ch3-ex3.7-q4", "g12-ch3-ex3.7-q5", "g12-ch3-ex3.7-q6", "g12-ch3-ex3.7-q9",
    "g12-ch4-ex4.6-q3", "g12-ch4-ex4.6-q4", "g12-ch4-ex4.6-q6", "g12-ch4-ex4.6-q8",
    "g12-ch4-ex4.6-q9", "g12-ch4-ex4.6-q13", "g12-ch4-ex4.6-q14", "g12-ch4-ex4.6-q18",
    "g12-ch4-ex4.6-q19",
    "g12-ch5-ex5.6-q1", "g12-ch5-ex5.6-q2", "g12-ch5-ex5.6-q3", "g12-ch5-ex5.6-q4",
    "g12-ch5-ex5.6-q9", "g12-ch5-ex5.6-q10", "g12-ch5-ex5.6-q11", "g12-ch5-ex5.6-q15",
    "g12-ch5-ex5.6-q17", "g12-ch5-ex5.6-q19", "g12-ch5-ex5.6-q22", "g12-ch5-ex5.6-q24",
    "g12-ch6-ex6.10-q5", "g12-ch6-ex6.10-q7", "g12-ch6-ex6.10-q8", "g12-ch6-ex6.10-q9",
    "g12-ch6-ex6.10-q16", "g12-ch6-ex6.10-q17", "g12-ch6-ex6.10-q18", "g12-ch6-ex6.10-q22",
    "g12-ch6-ex6.10-q23", "g12-ch6-ex6.10-q25",
    "g12-ch7-ex7.10-q1", "g12-ch7-ex7.10-q6", "g12-ch7-ex7.10-q8", "g12-ch7-ex7.10-q9",
    "g12-ch7-ex7.10-q11", "g12-ch7-ex7.10-q13", "g12-ch7-ex7.10-q16", "g12-ch7-ex7.10-q19",
    "g12-ch8-ex8.8-q2", "g12-ch8-ex8.8-q4", "g12-ch8-ex8.8-q11", "g12-ch8-ex8.8-q14",
    "g12-ch9-ex9.10-q4", "g12-ch9-ex9.10-q9", "g12-ch9-ex9.10-q10", "g12-ch9-ex9.10-q12",
    "g12-ch9-ex9.10-q15", "g12-ch9-ex9.10-q17", "g12-ch9-ex9.10-q19",
    "g12-ch10-ex10.9-q2", "g12-ch10-ex10.9-q5", "g12-ch10-ex10.9-q6", "g12-ch10-ex10.9-q8",
    "g12-ch10-ex10.9-q13", "g12-ch10-ex10.9-q14", "g12-ch10-ex10.9-q15", "g12-ch10-ex10.9-q16",
    "g12-ch10-ex10.9-q21", "g12-ch10-ex10.9-q25",
    "g12-ch11-ex11.6-q1", "g12-ch11-ex11.6-q4", "g12-ch11-ex11.6-q6", "g12-ch11-ex11.6-q9",
    "g12-ch11-ex11.6-q12", "g12-ch11-ex11.6-q14", "g12-ch11-ex11.6-q17", "g12-ch11-ex11.6-q20",
    "g12-ch12-ex12.3-q5", "g12-ch12-ex12.3-q7", "g12-ch12-ex12.3-q8", "g12-ch12-ex12.3-q13",
    "g12-ch12-ex12.3-q15", "g12-ch12-ex12.3-q16",
}

assert not (FOUNDATION_IDS & STANDARD_IDS or FOUNDATION_IDS & CHALLENGE_IDS or STANDARD_IDS & CHALLENGE_IDS)
MCQ_DIFFICULTIES = {
    **dict.fromkeys(FOUNDATION_IDS, "foundation"),
    **dict.fromkeys(STANDARD_IDS, "standard"),
    **dict.fromkeys(CHALLENGE_IDS, "challenge"),
}
assert MCQ_DIFFICULTIES.keys() == CONCEPT_MAP.keys()

# Concept-specific diagnostic distractor checks for all 53 Grade 12 concepts (34 new + 19 legacy)
CONCEPT_CHECKS = {
    # Chapter 1 (1 new + 10 legacy)
    "g12-ch1-determinant-area": (
        "Check determinant scaling factors (|kA| = kⁿ|A|), sign flips under row/column swaps, and zero area for dependent columns.",
        "அணிக்கோவை அளவுமாற்றம் (|kA| = kⁿ|A|), நிரை/நிரல் இடமாற்றக் குறி மாற்றம் மற்றும் சார்புள்ள நிரல்களின் பூச்சியப் பரப்பைச் சரிபார்க்கவும்.",
    ),
    "lab-0": (
        "Check the cofactor sign (−1)^(i+j), the transpose step in adj A, and |adj A| = |A|^(n−1).",
        "இணைக்காரணிக் குறி (−1)^(i+j), adj A-இன் நிரை-நிரல் மாற்றம் மற்றும் |adj A| = |A|^(n−1)-ஐச் சரிபார்க்கவும்.",
    ),
    "lab-1": (
        "Check that |A| ≠ 0 before inverting, and use A⁻¹ = (1/|A|) adj A and |A⁻¹| = 1/|A|.",
        "நேர்மாறு காணும் முன் |A| ≠ 0 என்பதை உறுதிசெய்து, A⁻¹ = (1/|A|) adj A மற்றும் |A⁻¹| = 1/|A|-ஐச் சரிபார்க்கவும்.",
    ),
    "lab-2": (
        "Remember matrix multiplication is non-commutative: (AB)⁻¹ = B⁻¹A⁻¹ and (AB)ᵀ = BᵀAᵀ reverse the order.",
        "அணிப் பெருக்கல் பரிமாற்றுப் பண்பு கொண்டதல்ல: (AB)⁻¹ = B⁻¹A⁻¹ மற்றும் (AB)ᵀ = BᵀAᵀ என வரிசை மாறும்.",
    ),
    "lab-3": (
        "For an orthogonal matrix QᵀQ = I, so Q⁻¹ = Qᵀ and det Q = ±1.",
        "செங்குத்து அணிக்கு QᵀQ = I; எனவே Q⁻¹ = Qᵀ மற்றும் det Q = ±1 என்பதைச் சரிபார்க்கவும்.",
    ),
    "lab-4": (
        "Check that the decoding matrix is E⁻¹ (left- or right-multiplied in the exact matching order).",
        "குறிவிலக்க அணி E⁻¹ என்பதைச் சரியான பக்க வரிசையில் பெருக்குகிறோமா எனச் சரிபார்க்கவும்.",
    ),
    "lab-5": (
        "Row replacement leaves |A| unchanged, swapping flips the sign, and scaling one row multiplies |A| by k.",
        "நிரை மாற்றீடு |A|-ஐ மாற்றாது; இடமாற்றம் குறியை மாற்றும்; ஒரு நிரையை k-ஆல் பெருக்கினால் |A| k-மடங்காகும்.",
    ),
    "lab-6": (
        "Count nonzero rows only after reaching row-echelon form, or find the highest-order non-vanishing minor.",
        "நிரை ஏறுபடி வடிவிற்குக் கொண்டு வந்த பின்னரே பூச்சியமற்ற நிரைகளை எண்ணவும்; அல்லது பூச்சியமற்ற உயர்வரிசை சிற்றணிக்கோவையைப் பார்க்கவும்.",
    ),
    "lab-7": (
        "Compare ρ(A) with ρ([A|B]) via Rouché–Capelli, and check Δ ≠ 0 before applying Cramer’s rule.",
        "ரூஷே–கேபெல்லி தேற்றப்படி ρ(A) மற்றும் ρ([A|B])-ஐ ஒப்பிடவும்; கிராமர் விதிக்கு Δ ≠ 0 உள்ளதா எனப் பார்க்கவும்.",
    ),
    "lab-8": (
        "Check parameter thresholds where a pivot vanishes (dropping rank) or makes the augmented row [0 … 0 | b] inconsistent.",
        "அளபுருவின் எந்த மதிப்பில் முதன்மை உறுப்பு பூச்சியமாகி தரம் குறைகிறது அல்லது [0 … 0 | b] ஒருங்கமைவற்றதாகிறது எனச் சரிபார்க்கவும்.",
    ),
    "lab-9": (
        "Read entry a_ij as row i, column j; transposing swaps indices to (Aᵀ)_ji = a_ij.",
        "உறுப்பு a_ij என்பது i-ஆம் நிரை, j-ஆம் நிரல்; நிரை-நிரல் மாற்றில் (Aᵀ)_ji = a_ij ஆகும்.",
    ),
    # Chapter 2 (1 new + 9 legacy)
    "g12-ch2-complex-rotation": (
        "Multiplying by r cis θ scales modulus by r and adds θ to the angle, then wraps into (−π, π].",
        "r cis θ-ஆல் பெருக்குவது மட்டை r-ஆல் பெருக்கி கோணத்தை θ-ஆல் கூட்டி (−π, π]-க்குள் கொண்டுவரும்.",
    ),
    "complex-lab-0": (
        "Reduce exponents of i modulo 4 (i¹ = i, i² = −1, i³ = −i, i⁴ = 1) and remember four consecutive powers sum to 0.",
        "i-ன் அடுக்கை 4-ஆல் வகுத்து மீதி காண்க (i¹=i, i²=−1, i³=−i, i⁴=1); அடுத்தடுத்த நான்கு அடுக்குகளின் கூடுதல் 0.",
    ),
    "complex-lab-1": (
        "Combine real parts and imaginary parts separately; distance on the Argand plane is |z₂ − z₁|.",
        "மெய் மற்றும் கற்பனைப் பகுதிகளைத் தனித்தனியே கூட்டவும்; ஆர்கண்ட் தளத் தொலைவு |z₂ − z₁|.",
    ),
    "complex-lab-2": (
        "Use i² = −1 carefully and divide by |z|² = x² + y² when finding z⁻¹ = z̄/|z|².",
        "i² = −1-ஐக் கவனமாகப் பயன்படுத்தி, z⁻¹ = z̄/|z|² காணும்போது |z|² = x² + y²-ஆல் வகுக்கவும்.",
    ),
    "complex-lab-3": (
        "Conjugation flips only the sign of i: z + z̄ = 2 Re(z), z − z̄ = 2i Im(z), and z·z̄ = |z|².",
        "இணைக் கலப்பெண் i-ன் குறியை மட்டும் மாற்றும்: z + z̄ = 2 Re(z), z − z̄ = 2i Im(z), z·z̄ = |z|².",
    ),
    "complex-lab-4": (
        "Use the triangle inequality ||z₁| − |z₂|| ≤ |z₁ ± z₂| ≤ |z₁| + |z₂| and check collinear equality cases.",
        "முக்கோண சமனிலி ||z₁| − |z₂|| ≤ |z₁ ± z₂| ≤ |z₁| + |z₂|-ஐப் பயன்படுத்தி சமநிலை நிபந்தனையைச் சரிபார்க்கவும்.",
    ),
    "complex-lab-5": (
        "Match |z − z₀| = r (circle), |z − z₁| = |z − z₂| (perpendicular bisector), and divide out any scalar coefficient on z first.",
        "|z − z₀| = r (வட்டம்), |z − z₁| = |z − z₂| (செங்குத்து இருசமவெட்டி) வடிவிற்கு z-ன் கெழுவை வகுத்து மாற்றவும்.",
    ),
    "complex-lab-6": (
        "Locate the exact quadrant of (x, y) before computing Arg(z) ∈ (−π, π]; tan⁻¹(y/x) alone fails in quadrants II and III.",
        "(x, y) அமையும் காற்பகுதியைக் கண்ட பிறகே (−π, π]-இல் Arg(z) கணக்கிடவும்; II, III காற்பகுதிகளில் tan⁻¹(y/x) மட்டும் போதாது.",
    ),
    "complex-lab-7": (
        "Multiply moduli and add arguments for products; divide moduli and subtract arguments for quotients.",
        "பெருக்கலில் மட்டுகளைப் பெருக்கி வீச்சுகளைக் கூட்டவும்; வகுத்தலில் மட்டுகளை வகுத்து வீச்சுகளைக் கழிக்கவும்.",
    ),
    "complex-lab-8": (
        "Apply De Moivre’s theorem (cis θ)ⁿ = cis(nθ), remember 1 + ω + ω² = 0, and space nth roots by 2π/n.",
        "டி மாய்வர் தேற்றம் (cis θ)ⁿ = cis(nθ), 1 + ω + ω² = 0 மற்றும் n-ஆம் படி மூலங்களின் 2π/n இடைவெளியைச் சரிபார்க்கவும்.",
    ),
    # Chapter 3 (4 new)
    "g12-ch3-polynomial-roots": (
        "Check discriminant Δ = b² − 4ac, complex/surd conjugate pairing for real/rational coefficients, and root multiplicity.",
        "தன்மைக்காட்டி Δ = b² − 4ac, இணை மூலச் சோடிகள் மற்றும் மூலத்தின் மடங்கைச் சரிபார்க்கவும்.",
    ),
    "g12-ch3-vieta-transformations": (
        "Check alternating Vieta signs (−b/a, +c/a, −d/a) and substitute the root transformation cleanly into p(x) = 0.",
        "வியட்டாவின் மாற்றுக் குறிகள் (−b/a, +c/a, −d/a) மற்றும் மூல உருமாற்றப் பதிலீட்டைச் சரிபார்க்கவும்.",
    ),
    "g12-ch3-polynomial-intersections": (
        "Set the two curves equal and count real roots (repeated roots correspond to tangency, not two crossings).",
        "இரு வளைவரைகளையும் சமமாக்கி மெய் மூலங்களை எண்ணவும் (மீளும் மூலம் தொடுகோட்டைக் குறிக்கும்).",
    ),
    "g12-ch3-higher-degree-equations": (
        "Use Descartes’ sign-change upper bound, check coefficient sums for ±1, and test rational candidates ±p/q.",
        "டெக்கார்டே குறிமாற்ற வரம்பு, ±1 கெழுச் சோதனை மற்றும் விகிதமுறு மூல வகுத்திகள் ±p/q-ஐச் சரிபார்க்கவும்.",
    ),
    # Chapter 4 (3 new)
    "g12-ch4-principal-inverse-branches": (
        "Fold the angle back into the principal range: [−π/2, π/2] for sin⁻¹, [0, π] for cos⁻¹, and (−π/2, π/2) for tan⁻¹.",
        "கோணத்தை முதன்மை வீச்சகத்திற்குள் கொண்டு வருக: sin⁻¹ → [−π/2, π/2], cos⁻¹ → [0, π], tan⁻¹ → (−π/2, π/2).",
    ),
    "g12-ch4-reciprocal-trig-inverses": (
        "Check |x| ≥ 1 for sec⁻¹ and csc⁻¹, and note cot⁻¹(−x) = π − cot⁻¹ x on (0, π) rather than −cot⁻¹ x.",
        "sec⁻¹, csc⁻¹-க்கு |x| ≥ 1 உள்ளதா என்றும், (0, π)-இல் cot⁻¹(−x) = π − cot⁻¹ x என்பதையும் சரிபார்க்கவும்.",
    ),
    "g12-ch4-inverse-trig-identities": (
        "Verify domain restrictions (e.g., xy < 1 in tan⁻¹x + tan⁻¹y) and quadrant signs before simplifying inverse compositions.",
        "நேர்மாறு முற்றொருமைகளில் சார்பகக் கட்டுப்பாடு (எ.கா. xy < 1) மற்றும் காற்பகுதிக் குறியைச் சரிபார்க்கவும்.",
    ),
    # Chapter 5 (3 new)
    "g12-ch5-circle-tangent-normal": (
        "Complete squares for centre (−g, −f) and radius √(g² + f² − c), and check tangency c² = a²(1 + m²).",
        "மையம் (−g, −f), ஆரம் √(g² + f² − c) மற்றும் தொடுகோட்டு நிபந்தனை c² = a²(1 + m²)-ஐச் சரிபார்க்கவும்.",
    ),
    "g12-ch5-focus-and-directrix": (
        "Read 4a directly for latus rectum, place focus and directrix symmetrically about the vertex, and check c = a/m for tangency.",
        "செவ்வகலம் 4a, முனையிலிருந்து குவியம்/இயக்குவரை சமச்சீர் மற்றும் தொடுகோட்டு நிபந்தனை c = a/m-ஐச் சரிபார்க்கவும்.",
    ),
    "g12-ch5-ellipse-hyperbola-parameters": (
        "Distinguish ellipse (c² = a² − b², e < 1, c² = a²m² + b²) from hyperbola (c² = a² + b², e > 1, c² = a²m² − b²).",
        "நீள்வட்டம் (c² = a² − b², e < 1) மற்றும் அதிபரவளையம் (c² = a² + b², e > 1) சூத்திரக் குறிகளை வேறுபடுத்திச் சரிபார்க்கவும்.",
    ),
    # Chapter 6 (3 new)
    "g12-ch6-vector-projection": (
        "Check u · v = 0 for orthogonality and divide by |v| for scalar projection (or |v|² for vector projection).",
        "செங்குத்திற்கு u · v = 0 என்றும், திசையிலி வீழலுக்கு |v|-ஆலும் வெக்டர் வீழலுக்கு |v|²-ஆலும் வகுக்கவும்.",
    ),
    "g12-ch6-cross-and-triple-products": (
        "Use |a × b| for parallelogram area (half for triangle), |[a b c]| for parallelepiped volume (1/6 for tetrahedron), and BAC − CAB.",
        "இணைகரப் பரப்பு |a × b|, இணைகரத் திண்மம் |[a b c]|, நான்முகி 1/6, மற்றும் BAC − CAB விதியைச் சரிபார்க்கவும்.",
    ),
    "g12-ch6-lines-planes-and-reflection": (
        "Divide plane distances by |n|, use sin θ for line–plane acute angles, and distinguish skew from parallel lines.",
        "தளத் தொலைவுகளில் |n|-ஆல் வகுக்கவும்; கோடு–தளக் கோணத்தில் sin θ-ஐயும் ஒருதளமிலா/இணைக் கோடுகளையும் சரிபார்க்கவும்.",
    ),
    # Chapter 7 (4 new)
    "g12-ch7-secant-to-tangent": (
        "Differentiate the governing relation with respect to time (or x) before substituting the snapshot values, and watch rate signs.",
        "கணநிலை மதிப்புகளைப் பதிலிடும் முன் தொடர்பை வகையிட்டு, மாற்ற வீதத்தின் குறியையும் அலகையும் சரிபார்க்கவும்.",
    ),
    "g12-ch7-mean-value-theorem": (
        "Verify continuity on [a, b] and differentiability on (a, b), then pick the interior point c strictly inside (a, b).",
        "[a, b]-இல் தொடர்ச்சியும் (a, b)-இல் வகையிடத்தக்கமையும் சரிபார்த்து (a, b)-க்குள் உள்ள உட்புள்ளி c-ஐத் தேர்க.",
    ),
    "g12-ch7-series-and-indeterminate-forms": (
        "Confirm 0/0 or ∞/∞ before applying L’Hôpital’s rule, and keep the factorial denominator n! in Maclaurin coefficients.",
        "லோபித்தால் விதிக்கு முன் 0/0 அல்லது ∞/∞ வடிவத்தையும், மெக்லாரின் கெழுவில் n! பகுதியையும் சரிபார்க்கவும்.",
    ),
    "g12-ch7-extrema-and-curve-sketching": (
        "Compare stationary points and interval endpoints for absolute extrema, verify sign change in f″ for inflection, and divide for oblique asymptotes.",
        "மீப்பெரு/மீச்சிறு மதிப்புகளுக்கு முனைப்புள்ளிகளை ஒப்பிட்டு, f″ குறிமாற்றம் மற்றும் சாய்வுத் தொலைத்தொடுகோட்டைச் சரிபார்க்கவும்.",
    ),
    # Chapter 8 (3 new)
    "g12-ch8-differentials-and-linearization": (
        "Distinguish first-order differential df = f_x dx + f_y dy from exact increment Δf, and carry exact signs on dx, dy.",
        "முதல் வரிசை வகையீடு df = f_x dx + f_y dy-ஐ துல்லிய மாற்றம் Δf-இலிருந்து வேறுபடுத்தி dx, dy குறிகளைச் சரிபார்க்கவும்.",
    ),
    "g12-ch8-two-variable-limits": (
        "Check straight and curved paths to disprove a limit; use continuity or a uniform bound in r = √(x² + y²) to prove one.",
        "எல்லை இல்லையெனக் காட்ட வெவ்வேறு பாதைகளைப் பரிசோதிக்கவும்; எல்லை உள்ளதெனக் காட்ட தொடர்ச்சி அல்லது r-வரம்பைப் பயன்படுத்துக.",
    ),
    "g12-ch8-partial-derivative-slices": (
        "Hold the other variables constant when taking partial derivatives, include all branches in the chain rule, and check degree k in Euler’s theorem.",
        "பகுதி வகைக்கெழுவில் மற்ற மாறிகளை மாறிலியாகக் கொண்டு, சங்கிலி விதிக் கிளைகளையும் ஆய்லர் தேற்றப் படி k-ஐயும் சரிபார்க்கவும்.",
    ),
    # Chapter 9 (4 new)
    "g12-ch9-signed-area-and-definite-integral": (
        "Signed definite integrals cancel positive and negative lobes; split at zeros when total geometric area is asked, and test odd/even symmetry.",
        "குறியுடனான தொகையில் மிகை/குறைப் பகுதிகள் நீங்கும்; வடிவியல் பரப்புக்குப் பூச்சியங்களில் பிரித்து ஒற்றை/இரட்டைச் சமச்சீரைப் பார்க்கவும்.",
    ),
    "g12-ch9-rectangles-to-integral": (
        "Check strip width Δx = (b − a)/n and whether endpoints are left-aligned or right-aligned on an increasing vs decreasing curve.",
        "பட்டை அகலம் Δx = (b − a)/n மற்றும் கூடும்/குறையும் வளைவரையில் இடது/வலது முனைகளைச் சரிபார்க்கவும்.",
    ),
    "g12-ch9-improper-reduction-gamma-integrals": (
        "Check Γ(n + 1) = n!, match even vs odd base values in sine/cosine reduction formulas, and test p > 1 for ∫₁^∞ x⁻ᵖ dx.",
        "Γ(n + 1) = n!, இரட்டை/ஒற்றை குறைப்பு அடிப்படை மதிப்பு மற்றும் ∫₁^∞ x⁻ᵖ dx-க்கு p > 1 நிபந்தனையைச் சரிபார்க்கவும்.",
    ),
    "g12-ch9-area-between-curves-and-volume": (
        "Integrate (top − bottom) dx or (right − left) dy, and square outer/inner radii separately in washer volumes π∫(R² − r²).",
        "(மேல் − கீழ்) dx அல்லது (வலது − இடது) dy எனத் தொகையிட்டு, கனஅளவில் π∫(R² − r²) எனத் தனித்தனியே வர்க்கமாக்கவும்.",
    ),
    # Chapter 10 (2 new)
    "g12-ch10-differential-equation-families": (
        "Clear fractional powers and radicals on derivatives before reading degree; count independent arbitrary constants for order.",
        "படியைப் படிக்கும் முன் வகைக்கெழுவின் பின்ன அடுக்கு/மூலங்களை நீக்கி, வரிசைக்குச் சார்பற்ற மாறிலிகளை எண்ணவும்.",
    ),
    "g12-ch10-first-order-ode-methods": (
        "Check separating variables (including lost constant equilibria), homogeneous v = y/x, and the exact sign inside μ(x) = e^(∫P dx).",
        "மாறிப் பிரிப்பு (சமநிலைத் தீர்வுகளுடன்), சமபடித்தான v = y/x மற்றும் தொகையீட்டுக் காரணி μ(x) = e^(∫P dx) குறியைச் சரிபார்க்கவும்.",
    ),
    # Chapter 11 (4 new)
    "g12-ch11-random-variables-and-mass": (
        "Total PMF mass must sum to 1, and discrete probabilities equal CDF jump heights P(X = x_k) = F(x_k) − F(x_{k−1}).",
        "நிகழ்தகவு நிறைகளின் கூடுதல் 1 ஆக வேண்டும்; தனித்த நிகழ்தகவு P(X = x_k) = F(x_k) − F(x_{k−1}) தாவலுக்குச் சமம்.",
    ),
    "g12-ch11-density-and-cumulative-probability": (
        "Total PDF area must integrate to 1, point probability P(X = c) = 0 continuously, and accumulate earlier pieces in piecewise CDFs.",
        "அடர்த்தித் தொகை 1 ஆக வேண்டும்; தொடர் மாறியில் P(X = c) = 0; துண்டுவாரி CDF-இல் முந்தைய பகுதியைச் சேர்த்துக் கூட்டவும்.",
    ),
    "g12-ch11-expectation-and-variance": (
        "Use E[aX + b] = aE[X] + b, Var(aX + b) = a²Var(X), and Var(X) = E[X²] − (E[X])² (taking the square root for standard deviation).",
        "E[aX + b] = aE[X] + b, Var(aX + b) = a²Var(X), Var(X) = E[X²] − (E[X])² ஆகியவற்றைச் சரிபார்க்கவும்.",
    ),
    "g12-ch11-bernoulli-and-binomial": (
        "Check independent identical trials: mean np, variance np(1 − p), and P(X ≥ 1) = 1 − (1 − p)ⁿ.",
        "சார்பற்ற சம முயற்சிகளுக்கு சராசரி np, பரவற்படி np(1 − p) மற்றும் P(X ≥ 1) = 1 − (1 − p)ⁿ-ஐச் சரிபார்க்கவும்.",
    ),
    # Chapter 12 (2 new)
    "g12-ch12-binary-operations-and-modular-arithmetic": (
        "Test closure on the exact stated domain, solve a * e = e * a = a for identity, and check inverses exist inside the same set.",
        "கொடுக்கப்பட்ட கணத்தில் அடைவுப் பண்பு, சமனிக்கு a * e = e * a = a மற்றும் எதிருறுப்பு அக்கணத்திற்குள் உள்ளதா எனச் சரிபார்க்கவும்.",
    ),
    "g12-ch12-truth-tables-and-equivalence": (
        "Check all 4 truth rows: p → q is false only at (1, 0), p ↔ q holds when p and q match, and p → q ≡ ¬q → ¬p (contrapositive).",
        "4 மெய்மை நிரைகளையும் சரிபார்க்கவும்: p → q என்பது (1, 0)-இல் மட்டும் பொய்; p → q ≡ ¬q → ¬p (நேர்மாறு).",
    ),
}

_HINT_OVERRIDES = {
    "g12-ch1-ex1.8-q22": (
        "Set the coefficient determinant equal to zero. Keep both factors when solving.",
        "குணக அணிக்கோவையைப் பூச்சியத்திற்குச் சமப்படுத்துக. இரு காரணிகளையும் தனித்தனியே பூச்சியத்திற்குச் சமப்படுத்தித் தீர்க்க.",
    ),
    "g12-ch2-ex2.9-q4": (
        r"Take the conjugate of «\dfrac{1}{i-2}» by replacing «i» with «-i» before simplifying.",
        r"சுருக்குவதற்கு முன் «i»-ஐ «-i» என மாற்றி «\dfrac{1}{i-2}»-ன் இணைக் கலப்பெண்ணை எடுக்கவும்.",
    ),
    "g12-ch2-ex2.9-q7": (
        r"Apply the triangle inequality to «z=(z-2+i)+(2-i)».",
        r"«z=(z-2+i)+(2-i)» என எழுதி முக்கோண சமனிலியைப் பயன்படுத்துக.",
    ),
    "g12-ch2-ex2.9-q20": (
        r"Add the arguments using «\arg(1+i\sqrt{3})=\dfrac{\pi}{3}», «\arg(i)=\dfrac{\pi}{2}», and «\arg(1-i\sqrt{3})=-\dfrac{\pi}{3}».",
        r"«\arg(1+i\sqrt{3})=\dfrac{\pi}{3}», «\arg(i)=\dfrac{\pi}{2}», «\arg(1-i\sqrt{3})=-\dfrac{\pi}{3}» ஆகிய வீச்சுகளைப் பயன்படுத்திக் கூட்டுக.",
    ),
    "g12-ch2-ex2.9-q21": (
        r"Note that «\omega» satisfies «\omega^3=1» and «1+\omega+\omega^2=0» from «x^2+x+1=0».",
        r"«x^2+x+1=0»-இலிருந்து «\omega^3=1» மற்றும் «1+\omega+\omega^2=0» என «\omega» நிறைவு செய்வதைப் பயன்படுத்துக.",
    ),
    "g12-ch2-ex2.9-q22": (
        r"Apply De Moivre’s theorem and use «\cos\pi+i\sin\pi=-1».",
        r"டி மாய்வர் தேற்றத்தைப் பயன்படுத்தி «\cos\pi+i\sin\pi=-1»-ஐப் பதிலிடுக.",
    ),
}


def _safe_hint(row, concept):
    """Build a non-spoiling bilingual first-step hint from the question's first reasoning step."""
    if row["id"] in _HINT_OVERRIDES:
        return bilingual(*_HINT_OVERRIDES[row["id"]])
    q0 = row["quick"][0] if row.get("quick") else None
    if not q0:
        return bilingual(*CONCEPT_CHECKS[concept])
    en, ta = q0["en"], q0["ta"]
    # Avoid leaking the exact selected choice label or single-token answer verbatim
    ans_en = row["options"][row["correct"][0] - 1]["en"].strip() if len(row.get("correct", [])) == 1 else ""
    if ans_en and len(ans_en) >= 3 and ans_en in en and len(en) < 45:
        return bilingual(*CONCEPT_CHECKS[concept])
    return bilingual(en, ta)


def concept_checks():
    """Return all 53 concept-specific bilingual diagnostic checks."""
    return {cid: bilingual(*pair) for cid, pair in CONCEPT_CHECKS.items()}


def build_textbook_meta(rows, holds):
    """Return compact additive metadata keyed by canonical textbook MCQ ID for all 250 items."""
    meta = {}
    for row in rows:
        if "options" not in row:
            continue
        qid = row["id"]
        assert qid in CONCEPT_MAP, f"Missing concept tag for textbook MCQ {qid}"
        concept = CONCEPT_MAP[qid]
        assert concept in CONCEPT_CHECKS, f"Missing concept check for {concept}"
        meta[qid] = {
            "concept": concept,
            "difficulty": MCQ_DIFFICULTIES[qid],
            "hint": _safe_hint(row, concept),
            "held": qid in holds,
            "holdReason": holds.get(qid),
        }
    assert len(meta) == 250, len(meta)
    return meta
