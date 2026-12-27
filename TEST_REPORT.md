# Test report (27 December 2026, simulated browser: jsdom)

50 passed, 0 failed.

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
| Matrix | A + B / 1 2;3 4 / 5 6;7 8 | /6 +8 ; 10 +12/ | 6   8 ; 10   12 | PASS |
| Matrix | A − B / 1 2;3 4 / 5 6;7 8 | /-4 +-4/ | -4   -4 ; -4   -4 | PASS |
| Matrix | A × B / 1 2;3 4 / 5 6;7 8 | /19 +22 ; 43 +50/ | 19   22 ; 43   50 | PASS |
| Matrix | Determinant A / 4 7;2 6 /  | /^10/ | 10 | PASS |
| Matrix | Inverse A / 4 7;2 6 /  | /0.6 +-0.7 ; -0.2 +0.4/ | 0.6   -0.7 ; -0.2   0.4 | PASS |
| Matrix | Transpose A / 1 2 3;4 5 6 /  | /1 +4 ; 2 +5 ; 3 +6/ | 1   4 ; 2   5 ; 3   6 | PASS |
| Matrix | Inverse A / 1 2;2 4 /  | /Error/ | Error: Determinant is 0, so there is no inverse | PASS |
| Calculus | Derivative / x^3 /  /  | /3 * x ^ 2/ | f'(x) = 3 * x ^ 2 ; (sum, product, quotient and chain rules applied) | PASS |
| Calculus | Definite integral / x^2 / 0 / 3 | /≈ 9 / | Integral ≈ 9 (Simpson's rule) | PASS |
| Calculus | Indefinite integral (polynomials) / 2x /  /  | /x^2/ | ∫ f(x) dx = (1/1)*x^2 + C | PASS |
| Calculus | Limit and continuity / sin(x)/x / 0 /  | /≈ 1 .*not continuous/ | Limit ≈ 1 (numerical estimate) ; f is not continuous at this point | PASS |
| Calculus | Limit and continuity / 1/x / 0 /  | /No finite/ | No finite two-sided limit found (numerical estimate) | PASS |
| Calculus | Definite integral / 1/x / -1 / 1 | /Error/ | Error: The function is not finite on this interval | PASS |
| New question clears answer | practice |  |  | PASS |
| Show solution does not score | practice | false | false | PASS |
| No score after solution | practice | false | false | PASS |
| Retry is labelled | practice | true | true | PASS |
| 7200 generated answers are finite | practice | 0 | 0 | PASS |
| All pages render | practice | 0 | 0 | PASS |

## Not tested
Real browser layout, phones, keyboard and screen reader, sign-up and login clicks, history persistence through the UI, AI answers, follow-ups and images.

Database limit test (SQL, rolled back): 25 AI slot requests by one user gave 20 allowed, 5 blocked. PASS
