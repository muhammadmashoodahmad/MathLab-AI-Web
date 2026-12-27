# MathLab AI
A free web app for learning mathematics. Live: https://muhammadmashoodahmad.github.io/MathLab-AI-Web/

Tools: scientific calculator, algebra, statistics, number theory, matrices, calculus, practice, AI tutor, history and progress.
Built with HTML, CSS, JavaScript, math.js, Supabase (Auth, Postgres with RLS, Edge Function), Gemini API and GitHub Pages. Developed with AI assistance.

## Setup
1. Set the project URL and Publishable Key in config.js.
2. In the Supabase SQL Editor run supabase/schema.sql, then supabase/ai_limit.sql (once each).
3. Deploy supabase/functions/math-ai with JWT verification off (it checks the user itself) and add the GEMINI_API_KEY secret.
4. Publish with GitHub Pages and set the site URL in Supabase Authentication.

## Tests
`cd tests && npm install && npm test` (needs Node.js). Results are written to TEST_REPORT.md.

## Behaviour notes
- Statistics quartiles: medians of the lower and upper halves, excluding the middle value when the count is odd. Outliers: 1.5 × IQR.
- Integrals and limits are numerical estimates.
- The current AI chat is saved in the browser and removed on log out.

## Not supported
Rational, exponential and logarithmic equations; symbolic integration beyond polynomials; password reset (needs custom email sending); a list of past conversations; AI answer verification.

## Search
robots.txt in a GitHub Pages project folder is not read by crawlers. Submit sitemap.xml in Google Search Console. Indexing is not verified.

## Matrix calculator
Separate operations for A and B, up to 6×6 (matrix.js). Integer determinant and rank use exact arithmetic.
