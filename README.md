# MathLab AI 2.0
A web app for learning mathematics: scientific calculator, algebra, statistics, number theory, matrices, practice, a Gemini AI tutor, user accounts and private history.

**Live site:** https://muhammadmashoodahmad.github.io/MathLab-AI-Web/

## Built with
HTML, CSS, JavaScript, math.js, Supabase (Auth, Postgres with RLS, Edge Functions), Gemini API, GitHub Pages. Developed with AI assistance (see PROJECT_REPORT.md).

## Setup
1. Put your Supabase project URL and Publishable Key in config.js.
2. Run supabase/schema.sql in the Supabase SQL Editor.
3. Deploy supabase/functions/math-ai and add the GEMINI_API_KEY secret.
4. Publish the files with GitHub Pages and set the site URL in Supabase Authentication.

## Limits
Free tiers have usage limits. Do not send private information to the AI tutor.

## Known limitations
Practice questions are generated from templates. Only polynomial equations are solved. No password reset or per-user AI rate limit. Fractional powers of negative numbers return the complex principal root. Email confirmation is switched off.

## Interface 2.0
ui.js adds the landing page, dashboard, navigation, search, theme switch, progress, settings and help.

## Update
Added a calculus workspace, stronger algebra solver, practice scoring fixes and a 20 per hour AI limit (run supabase/ai_limit.sql after schema.sql). Test results: TEST_REPORT.md.
