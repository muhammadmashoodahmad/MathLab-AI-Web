# Test report (simulated browser: jsdom). Run again with: cd tests && npm install && npm test

88 passed, 0 failed.

| Test | Input | Expected (pattern) | Actual | Result |
|---|---|---|---|---|
| Calculator | 125 + 275 | /^400$/ | 400 | PASS |
| Calculator | 2 + 3 * 4^2 | /^50$/ | 50 | PASS |
| Calculator | sqrt(81 + 144) | /^15$/ | 15 | PASS |
| Calculator | sin(30 deg) | /^0.5$/ | 0.5 | PASS |
| Calculator | cos(60 deg) | /^0.5/ | 0.5 | PASS |
| Calculator | log10(1000) | /^3$/ | 3 | PASS |
| Calculator | ln(e) | /^1$/ | 1 | PASS |
| Calculator | 1/0 | /Error/ | Error: Undefined result (for example, division by zero) | PASS |
| Calculator | 2+ | /Error/ | Error: Unexpected end of expression (char 3) | PASS |
| Algebra | 2x+3=7 | /x = 2/ | Standard form: coefficients of powers 0 to 1: -4, 2 ; 2x = 4 ; Roots: ; x = 2   check: f(2 | PASS |
| Algebra | x^2+1=0 | /Complex/ | Standard form: coefficients of powers 0 to 2: 1, 0, 1 ; Discriminant b² − 4ac = -4 ; Compl | PASS |
| Algebra | x^3-3x^2+3x-1=0 | /x = 1 .*x = 1 .*x = 1 / | Standard form: coefficients of powers 0 to 3: -1, 3, -3, 1 ; Roots (by factor theorem / qu | PASS |
| Algebra | x^3-2=0 | /≈ 1.259921/ | Standard form: coefficients of powers 0 to 3: -2, 0, 0, 1 ; Approximate roots: ; x ≈ 1.259 | PASS |
| Algebra | x+1=x+1 | /Infinitely/ | Infinitely many solutions: both sides are identical | PASS |
| Algebra | x+1=x+2 | /No solution/ | No solution: the variable cancels and the statement is false | PASS |
| Algebra | x+y=5; x-y=1 | /x = 3 ; y = 2/ | Gauss–Jordan elimination: ; x = 3 ; y = 2 | PASS |
| Algebra | x+y=1; x+y=2 | /No solution/ | No solution (the equations contradict each other) | PASS |
| Algebra | x^2-4<0 | /(-2, 2)/ | Critical points: -2, 2 ; Solution intervals for x: (-2, 2) | PASS |
| Algebra | 1/x=2 | /not supported/ | Error: Rational equations (variable in a denominator) are not supported. Try the AI tutor. | PASS |
| Algebra | x/2+x=3 | /x = 2 / | Standard form: coefficients of powers 0 to 1: -3, 1.5 ; 1.5x = 3 ; Roots: ; x = 2   check: | PASS |
| Statistics | 10, 20, 30, 40, 50 | /Mean: 30 / | Sorted: 10, 20, 30, 40, 50 ; Frequency: 10×1, 20×1, 30×1, 40×1, 50×1 ; IQR: 30 ; Outliers: | PASS |
| Statistics | 2, 3, 3, 4, 4, 4, 5, 6 | /Mode: 4 / | Sorted: 2, 3, 3, 4, 4, 4, 5, 6 ; Frequency: 2×1, 3×2, 4×3, 5×1, 6×1 ; IQR: 1.5 ; Outliers: | PASS |
| Statistics | 5, 10, 15, 20, 25 | /Median: 15 / | Sorted: 5, 10, 15, 20, 25 ; Frequency: 5×1, 10×1, 15×1, 20×1, 25×1 ; IQR: 15 ; Outliers: n | PASS |
| Statistics | 1,2,3,4,5,100 | /Outliers: 100 / | Sorted: 1, 2, 3, 4, 5, 100 ; Frequency: 1×1, 2×1, 3×1, 4×1, 5×1, 100×1 ; IQR: 3 ; Outliers | PASS |
| Statistics | 10, abc, 20 | /Error/ | Error: Enter numbers separated by commas or spaces | PASS |
| Number theory | Prime check / 97 /  /  | /^Prime$/ | Prime | PASS |
| Number theory | GCD and LCM / 24 / 36 /  | /GCD: 12 ; LCM: 72/ | GCD: 12 ; LCM: 72 | PASS |
| Number theory | Factors / 60 /  /  | /1, 2, 3, 4, 5, 6, 10/ | 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60 | PASS |
| Number theory | a mod b / 17 / 5 /  | /= 2 / | 17 mod 5 = 2 (non-negative remainder) | PASS |
| Number theory | a mod b / 100 / 9 /  | /= 1 / | 100 mod 9 = 1 (non-negative remainder) | PASS |
| Number theory | Prime factorisation / 360 /  /  | /2 × 2 × 2 × 3 × 3 × 5/ | 2 × 2 × 2 × 3 × 3 × 5 | PASS |
| Calculus | Derivative / x^3 /  /  | /3 * x ^ 2/ | 1. Power rule: d/dx [x ^ 3] = 3 * x ^ 2 ;  ; f'(x) = 3 * x ^ 2 | PASS |
| Calculus | Definite integral / x^2 / 0 / 3 | /≈ 9 / | Integral ≈ 9 ; Simpson's rule, estimated error 2.4e-16 (numerical, not exact) | PASS |
| Calculus | Indefinite integral (polynomials) / 2x /  /  | /x^2/ | ∫ f(x) dx = (1/1)*x^2 + C | PASS |
| Calculus | Limit and continuity / sin(x)/x / 0 /  | /≈ 1 .*not continuous/ | Limit ≈ 1 (numerical estimate) ; f is not continuous at this point | PASS |
| Calculus | Limit and continuity / 1/x / 0 /  | /No finite/ | No finite two-sided limit found (numerical estimate) | PASS |
| Calculus | Definite integral / 1/x / -1 / 1 | /Error/ | Error: The function is not finite on this interval | PASS |
| LCM beyond safe integer | GCD and LCM / 9007199254740991 / 9007199254740990 /  | /81129638414606654674191240921090/ | GCD: 1 ; LCM: 81129638414606654674191240921090 | PASS |
| System ignores pi | x+y=pi; x-y=0 | /x = 1.5707963/ | Gauss–Jordan elimination: ; x = 1.57079632679 ; y = 1.57079632679 | PASS |
| Irrational roots marked approximate | x^2-2=0 | /≈ 1.414/ | Standard form: coefficients of powers 0 to 2: -2, 0, 1 ; Discriminant b² − 4ac = 8 ; Appro | PASS |
| Derivative shows product rule | Derivative / x^2*sin(x) /  /  | /Product rule/ | 1. Power rule: d/dx [x ^ 2] = 2 * x ; 2. Standard derivative of sin: d/dx [sin(x)] = cos(x | PASS |
| Chain rule | Derivative / sin(x^2) /  /  | /Chain rule/ | 1. Power rule: d/dx [x ^ 2] = 2 * x ; 2. Chain rule with sin: d/dx [sin(x ^ 2)] = 2 * x *  | PASS |
| Off-grid singularity | Definite integral / 1/(x-0.3) / 0 / 1 | /Error/ | Error: The function is not finite on this interval | PASS |
| Huge value refused | 1e200, 2 | /not supported/ | Error: Values beyond ±1e150 are not supported | PASS |
| Matrix add | A , B | /6 +8n10 +12/ | 6   8 ; 10   12 | PASS |
| Matrix sub | A , B | /-4 +-4/ | -4   -4 ; -4   -4 | PASS |
| Matrix mul | A , B | /19 +22n43 +50/ | 19   22 ; 43   50 | PASS |
| Matrix mul | B , A | /23 +34n31 +46/ | 23   34 ; 31   46 | PASS |
| Matrix mul | R , T | /22 +28n49 +64/ | 22   28 ; 49   64 | PASS |
| Matrix mul | T , R | /9 +12 +15/ | 9   12   15 ; 19   26   33 ; 29   40   51 | PASS |
| Matrix mul | R , R | /Cannot multiply/ | Error: Cannot multiply 2×3 by 2×3: columns of the first must equal rows of the second | PASS |
| Matrix add | R , T | /same size/ | Error: A (2×3) and B (3×2) must have the same size | PASS |
| Matrix transpose | A | /1 +3n2 +4/ | 1   3 ; 2   4 | PASS |
| Matrix transpose | B | /5 +7n6 +8/ | 5   7 ; 6   8 | PASS |
| Matrix transpose | R | /1 +4n2 +5n3 +6/ | 1   4 ; 2   5 ; 3   6 | PASS |
| Matrix det | A | /= -2 / | ad − bc = (1)(4) − (2)(3) ; Determinant = -2 (exact) | PASS |
| Matrix det | B | /= -2 / | ad − bc = (5)(8) − (6)(7) ; Determinant = -2 (exact) | PASS |
| Matrix det | C | /= 18 / | Row reduction to triangular form ; Determinant = 18 (exact) | PASS |
| Matrix det | S | /= 0 / | ad − bc = (1)(4) − (2)(2) ; Determinant = 0 (exact) | PASS |
| Matrix det | D | /= 2.75/ | ad − bc = (0.5)(1.5) − (-1)(2) ; Determinant = 2.75 (approximate) | PASS |
| Matrix det | R | /square/ | Error: A square matrix is required (this one is 2×3) | PASS |
| Matrix inverse | A | /-2 +1n1.5 +-0.5/ | -2   1 ; 1.5   -0.5 | PASS |
| Matrix inverse | B | /-4 +3n3.5 +-2.5/ | -4   3 ; 3.5   -2.5 | PASS |
| Matrix inverse | S | /singular/ | Error: The matrix is singular or too close to singular to invert reliably | PASS |
| Matrix inverse | Z | /singular/ | Error: The matrix is singular or too close to singular to invert reliably | PASS |
| Matrix inverse | I | /^1 +0n0 +1/ | 1   0 ; 0   1 | PASS |
| Matrix trace | A | /= 5$/ | Trace = 1 + 4 = 5 | PASS |
| Matrix trace | B | /= 13$/ | Trace = 5 + 8 = 13 | PASS |
| Matrix rank | A | /= 2 / | Rank = 2 (non-zero rows after row reduction) | PASS |
| Matrix rank | S | /= 1 / | Rank = 1 (non-zero rows after row reduction) | PASS |
| Matrix rank | R | /= 2 / | Rank = 2 (non-zero rows after row reduction) | PASS |
| Matrix rank | Z | /= 0 / | Rank = 0 (non-zero rows after row reduction) | PASS |
| Matrix scalar | A k=3 | /3 +6n9 +12/ | 3   6 ; 9   12 | PASS |
| Matrix power | A k=2 | /7 +10n15 +22/ | 7   10 ; 15   22 | PASS |
| Matrix power | A | /^1 +0n0 +1/ | 1   0 ; 0   1 | PASS |
| Matrix power | A k=-1 | /-2 +1/ | -2   1 ; 1.5   -0.5 | PASS |
| Matrix power | A k=1.5 | /whole number/ | Error: The power must be a whole number from -10 to 10 | PASS |
| Matrix identity | C | /^1 +0 +0/ | 1   0   0 ; 0   1   0 ; 0   0   1 | PASS |
| Matrix zero | R | /^0 +0 +0/ | 0   0   0 ; 0   0   0 | PASS |
| Matrix dims | R | /2×3/ | 2×3 (2 rows, 3 columns) | PASS |
| Matrix equal | A , A | /are equal/ | A and B are equal | PASS |
| Matrix equal | A , B | /not equal/ | A and B are not equal | PASS |
| New question clears answer | practice |  |  | PASS |
| Show solution does not score | practice | false | false | PASS |
| No score after solution | practice | false | false | PASS |
| Retry is labelled | practice | true | true | PASS |
| 7200 generated answers are finite | practice | 0 | 0 | PASS |
| All pages render | practice | 0 | 0 | PASS |

## Not tested
Real browser layout, phones, keyboard and screen reader, sign-up and login clicks, history persistence through the UI, AI answers, follow-ups and images.
