# MathLab AI — Web Application

**Tagline:** Intelligent Mathematics Learning & Problem-Solving Platform

MathLab AI is a free, responsive browser-based mathematics learning prototype. It is built with plain HTML, CSS and JavaScript, so no paid software, API key, server or framework is required to run the core application.

## Current features
- Responsive dashboard and navigation
- Scientific calculator: arithmetic, powers, square roots, trigonometry, logarithm and factorial
- Linear and quadratic equation solver
- Statistics: mean, median, mode, range, population variance and standard deviation
- Number theory: prime check, factors, GCD and LCM
- 2×2 matrix addition, subtraction, multiplication, transpose and determinant
- Offline rule-based Math Assistant for selected questions and formulas
- Arithmetic practice questions
- Local calculation history using browser localStorage

## Run locally
1. Extract the project folder.
2. Open `index.html` in a modern web browser.
3. No installation or build command is needed.

## Publish online for free with GitHub Pages
1. Create a public GitHub repository, for example `MathLab-AI-Web`.
2. Upload `index.html`, `style.css`, `app.js`, and this README to the repository root.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then save.
6. Wait for GitHub Pages to publish the site. The public URL will appear in the Pages settings.

GitHub Pages is a static hosting service. This project is designed to work as a static website. Its core calculations run in the visitor's browser.

## Important AI limitation
The current Math Assistant is a small offline rule-based helper. It is **not** a generative AI model and does not connect to an AI API. Genuine AI integration is planned as a separate future phase and will only be added if a suitable free service and its usage terms are available.

## Privacy and data
Calculation history is stored locally in the browser using `localStorage`. It is not sent to a server. Clearing browser site data may remove this history.

## Current limitations
- Matrix operations are currently 2×2.
- The tutor understands only a limited set of question patterns.
- Practice currently focuses on basic arithmetic.
- There are no user accounts, cloud sync, or server-side database in this prototype.
- Google Fonts may require an internet connection; the app's core functionality does not.

## Technology
HTML5 · CSS3 · Vanilla JavaScript · Browser localStorage

## Project status
Completed first web prototype. Free static deployment is supported through GitHub Pages.
