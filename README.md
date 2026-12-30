# Brief du jour

A daily creative brief, a small museum of art movements and symbols, film design studies, and a studio for album redesigns. Plain HTML, CSS and JavaScript with no build step.

- `data.js`: museum rooms, film studies, briefs, invented albums, twists
- `data2.js`: symbols, the guide to building a film's look, three invented films
- `art.js`: the drawing for each room
- `app.js`: pages, saving, picture mock-ups and sync
- `fonts/`: Bricolage Grotesque and Be Vietnam Pro (SIL Open Font License 1.1)

Work is saved in the browser. To sync devices, open "Save to GitHub and sync your devices" at the bottom of the page and add a GitHub key that has only the `gist` permission. Never commit that key.

Pictures load from Wikimedia Commons, free-licensed or public domain only. They are listed in `pics.js` and credited on the `#credits` page.

When a script or `style.css` changes, raise the `?v=` number in `index.html` so browsers fetch the new one.
