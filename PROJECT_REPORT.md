# Project Report: MathLab AI
**Purpose:** help students calculate, practise and understand maths.
**Origin:** a C++ console prototype built in Dev-C++ (scientific calculator, algebra, statistics, number theory, matrices, rule-based assistant, practice, history, automated tests): https://github.com/muhammadmashoodahmad/MathLab-AI
**Evolution:** version 2.0 moves to the browser. The rule-based assistant is replaced by a generative AI tutor (Gemini), with accounts and cloud history.
**Technologies:** HTML, CSS, JavaScript, math.js, Supabase (Auth, Postgres with RLS, Edge Functions), Gemini API, GitHub Pages.
**Design:** math-core.js holds the maths, app.js the interface; the AI key stays on the server.
**AI assistance:** the web version's code and documentation were largely generated with an AI assistant (Claude). My contribution: project goals, requirements, technology decisions, and the original C++ prototype.
**My testing and improvements:** (fill in after running TESTING_CHECKLIST.md)
**Limitations:** practice questions come from templates; only selected topics have step-by-step tools; degree 3+ roots are approximate and repeated roots less precise; AI answers can be wrong; no per-user AI rate limit; no password reset screen.
**Future work:** graphs, password reset, rate limiting, more question types.

## Audit and fixes (27 Dec 2026)
Fixed: division by zero shown as Infinity/NaN, ln not recognised, empty inputs treated as zero, matrices of different sizes added silently, unclear error messages, double submissions, silent history save failures. Added: Enter key, input labels, session score, more practice variety.

## Update
This round added calculus, linear systems, inequalities and AI rate limiting. Not supported: rational, exponential and logarithmic equations, symbolic integration beyond polynomials, password reset.

## Latest round
Safer matrix inverse, exact large LCM, better system variable detection, integral convergence check, derivative steps, signed statistics chart, saved AI chat with copy button, reproducible tests.
