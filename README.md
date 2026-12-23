# Bonal: portfolio and technical journal

A static site built with [Eleventy](https://www.11ty.dev/). No backend or database.

## Run locally
Install Node.js 22, then in this folder:

    npm install      # run everytime when you update
    npm start        # open the address it prints

`npm run build` writes the finished site to `_site/`.

## Structure
    src/_data/site.js        profile, contact links, navigation, blog categories
    src/_data/projects.json  all projects
    src/_data/skills.json    skill groups
    src/_includes/           page layouts
    src/posts/               blog articles (Markdown)
    src/*.njk                pages
    src/assets/              CSS, JavaScript, fonts, images

## Edit your profile
Change `src/_data/site.js`. Empty `email` or `linkedin` values show a placeholder on the Contact page.
The headline and terminal text are in `src/index.njk`; your background is in `src/about.njk`.

## Add or update a project
Edit `src/_data/projects.json`. Empty fields show "Details coming soon".

| Field | What to put |
|---|---|
| slug | page address, lowercase with hyphens |
| title, summary, status | shown in the project list |
| technologies | `["PHP", "MySQL"]` |
| repo, demo | full URLs; leave `""` if none |
| screenshots | `[{"src": "/assets/img/shot.png", "alt": "What it shows"}]` |
| overview, objective, role, workflow, implementation, challenges, results, learned, documentation | plain text |

To add a project, copy one `{ ... }` block. Mark group work in `role` and describe only your part.
The home page shows the first four projects in the file, so reorder them to change the selection.
For the attendance system, keep the credit to the original reference project.

## Add a blog post
Create `src/posts/my-first-post.md`:

    ---
    title: My first post
    date: 2027-01-05
    category: Linux
    summary: One sentence about the post.
    ---
    ## First heading
    Text, then fenced code blocks such as ```bash or ```python.

The category must match one in `site.js`. Posts with three or more `##` headings get a table of contents.
Delete the two `sample-*.md` files before publishing.

## Images
Put files in `src/assets/img/`. Compress large ones, describe each in its alt text, and remove passwords,
tokens, IP addresses and personal data from screenshots first. For your photo, set `photo` in `site.js`.
`og.png` is the image shown when the site is shared.

## Deploy to GitHub Pages
1. Create a repository. Naming it `Nalnal-cyber-dot.github.io` serves the site at the root of that address;
   any other name serves it in a sub-folder. Both work.
2. Upload this folder's contents, including the hidden `.github` folder, to the `main` branch:

       git init -b main
       git add .
       git commit -m "First version of portfolio"
       git remote add origin https://github.com/Nalnal-cyber-dot/REPOSITORY.git
       git push -u origin main

3. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. If the first run failed before step 3, run it again.

## Limits
- No contact form: static sites cannot send mail without a third-party service.
- Fonts cover Latin text. For Khmer, add a Khmer web font and set the page language per page.
- Fonts are self-hosted (SIL Open Font License, via Fontsource).
