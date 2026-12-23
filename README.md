# LingoBloom – Language Learning App

A responsive beginner-friendly language learning website built with HTML, CSS and JavaScript. It can be hosted free using GitHub Pages.

## Features
- Learn Spanish, French, German and Japanese.
- Expanded built-in vocabulary across greetings, basics, food and travel.
- Search translations by English meaning or the selected language word.
- Search a set of common everyday phrases (for example, “How are you?”).
- Use the microphone for voice search in supported browsers (Chrome recommended; microphone access requires HTTPS or localhost).
- Listen to word and phrase pronunciation using the browser's speech synthesis voice.
- Daily learning shows a rotating set of words based on the current date, so the set changes each day.
- Mark words as learned and save progress in the browser.
- Grammar examples and a five-question quiz.
- Responsive design for mobile and desktop.

## Run locally
1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html`, or use VS Code Live Server.

## Publish with GitHub Pages
1. Create a public GitHub repository.
2. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then save.
6. GitHub will show your live website link in the Pages section after deployment.

## Technologies
- HTML5 and CSS3
- Vanilla JavaScript
- Browser Web Speech API (speech synthesis and speech recognition)
- localStorage for learning progress

## Notes and limitations
- The translation search uses the vocabulary and common-phrase bank included in this project. It is not an unrestricted online translator, so an unlisted sentence may not have a translation.
- Microphone search depends on browser support and permission. Use HTTPS (GitHub Pages provides HTTPS) and try Chrome if it is unavailable.
- Pronunciation depends on the speech voices installed in the browser/device.
- Progress is stored in the current browser only; it is not synced between devices.

## Search any word or sentence
The Vocabulary search now tries the built-in phrase/vocabulary bank first, then uses the MyMemory translation service for new English words and sentences. An approximate pronunciation guide is shown in English letters with a speaker button. Online translation requires an internet connection; saved vocabulary remains available offline. Pronunciation spellings are learner-friendly approximations and may not represent every accent perfectly.
