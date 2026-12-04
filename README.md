# FocusBand

IELTS practice (Reading, Listening, Writing Task 1 and 2, Speaking, mock test), a spaced-repetition Memory lab for words and grammar, focus tools and an AI tutor. English, Uzbek and Russian. One static page: no build step, no tracking, progress stays in the student's browser.

## Put it online with GitHub Pages (works from an iPhone browser)
1. github.com > sign in > New repository > name `focusband` > Public > Create.
2. Add file > Upload files > choose everything from this folder (index.html, config.js, sw.js, manifest.webmanifest, the three icon PNGs, `.nojekyll`, README.md and the backend folder). Commit.
3. Settings > Pages > Source: Deploy from a branch > Branch `main`, folder `/ (root)` > Save.
4. After about a minute your site is at `https://YOURNAME.github.io/focusband/`. Share that link with everyone.
5. On iPhone: open it in Safari > Share > Add to Home Screen.

## Turn on the AI for everyone (optional)
GitHub Pages is static, so the AI needs a tiny server that holds your API key.
1. Get an Anthropic API key (console.anthropic.com).
2. Deploy the `backend/` folder to Render, Railway or Fly.io. Environment variables: `ANTHROPIC_API_KEY`, `ALLOWED_ORIGIN` = `https://YOURNAME.github.io`, optional `DAILY_LIMIT` (default 500 requests a day, your cost cap).
3. Edit `config.js`: `window.FB_AI = "https://your-server-url";` and upload it again.
4. Change `CACHE` in `sw.js` (e.g. `focusband-v2`) whenever you update files, so students receive the new version.
Without a server everything works except the AI parts, which show a friendly message. Never put your API key in these files.

## Updating
Edit a file on github.com (pencil icon) > Commit. Pages republishes in about a minute.

## Notes
- Practice texts and questions are original, written for this project.
- The band estimates from the AI are rough guides, not official IELTS scores.
- Add a LICENSE file of your choice before inviting contributors.
