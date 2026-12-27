# Testing checklist
## Tested on 27 Dec 2026
- [x] Module logic in a simulated browser (jsdom): calculator, algebra, statistics, number theory, matrix and practice, including empty and invalid input
- [x] Database: a different user ID sees 0 history rows (Row Level Security)
- [x] Live database holds a confirmed account and saved calculator, algebra and AI records
## Still to test by hand
- [ ] Every page on a real phone and laptop, light and dark mode
- [ ] Keyboard only: Tab and Enter
- [ ] Log out, log in again, wrong password
- [ ] AI follow-up question and image
- [ ] History shows, progress updates, delete works

## Interface 2.0
- [x] Every route renders and matrix, statistics and calculator work in jsdom
- [ ] Visual check on desktop, tablet and phone; contrast and screen reader check

## AI chat view
Message bubbles and numbered steps. Tested in Chromium with a simulated AI reply (desktop and mobile).
