# Maie-be Balloons website

Lives in the `maie-be-balloons` folder on the `maie-be-balloons` branch of this repo.

An Eleventy site hosted on Netlify. Ruby edits the words and photos at **/admin** (Decap CMS). The layout, colours and animations are in the code.

- `src/_data/` holds the words and photo paths. Ruby's editor writes here.
- `src/images/uploads/` holds the photos. The editor uploads here.
- `src/*.njk` and `src/_includes/` are the page templates.
- `src/assets/` holds the CSS and the balloon bunches (`maie-balloons.js`), the pop transition (`maie-pop.js`) and the scroll header plus gallery filter (`site.js`).
- `src/admin/config.yml` decides which fields Ruby sees.

## Run locally
```
npm install
npm start          # http://localhost:8080
npx decap-server   # from the repo root, in a second terminal, then open /admin
```

## Netlify setup (once)
1. Add new site > Import from Git > this repo. Set Branch to deploy: `maie-be-balloons` and Base directory: `maie-be-balloons`. The rest comes from `netlify.toml`.
2. Site configuration > Identity > Enable. Set Registration to **Invite only**.
3. Identity > Services > Git Gateway > Enable.
4. Identity > Invite users > Ruby's email.
5. Forms > enable form detection, then add a notification that emails each `enquiry` to Ruby.
6. Domain management > add the domain, then update `src/_data/site.json` and `site_url` in `src/admin/config.yml`.

Copy rules: write as "we/us", never name Ruby, never use "build/built", and the main button is always "Enquire".
