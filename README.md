# MathLab AI 2.0
Web maths learning app: calculator, algebra, statistics, number theory, matrices, practice, Gemini AI tutor, accounts and private history.

## Setup (Windows, sab free)
ZIP par right-click > Extract All.

**1. Key:** config.js Notepad mein kholein, PASTE_PUBLISHABLE_KEY_HERE ki jagah apni Publishable Key paste karein, Save.

**2. Database:** Supabase > SQL Editor > supabase/schema.sql ka sara text paste > Run (sirf ek baar).

**3. AI:**
- aistudio.google.com par free API key banaein.
- Supabase > Edge Functions > Secrets: GEMINI_API_KEY = woh key.
- Edge Functions > Deploy new function > Via editor. Naam `math-ai`, index.ts ka code paste, Deploy.
- Function settings mein "Verify JWT" OFF karein (function khud login check karta hai).

**4. Hosting:** GitHub par NAYI public repo `MathLab-AI-Web` banaein (C++ repo ko na chherein). Add file > Upload files > folder ke andar ki sari cheezein drag karein > Commit. Settings > Pages > Deploy from a branch > main / root > Save.

**5. Auth:** Supabase > Authentication > URL Configuration: Site URL aur Redirect URL = https://muhammadmashoodahmad.github.io/MathLab-AI-Web/

Supabase ka built-in email sirf aap ki team ke emails par jata hai. Public registration ke liye Authentication > Sign In / Providers > Email mein "Confirm email" OFF karein (is se email verify nahi hoti).

## Free limits
Gemini free tier ki request limits hain (AI Studio mein dekhein) aur Google free-tier prompts ko products behtar karne ke liye use kar sakta hai; private info na bhejein. Model badalne ke liye secret GEMINI_MODEL set karein. Supabase free project lamba arsa inactive rahe to pause ho sakta hai, aur built-in confirmation emails bohat limited hain.
