# charlottewoo.com

Charlotte Woo's personal site. Plain HTML, CSS and a little JavaScript, with no build step, so it can go straight onto Vercel.

## What's where

| File | What it is |
|---|---|
| `index.html` | Homepage: hero, Experience accordion, Fashion Stack video, work cards, About, Contact |
| `work/true-ventures.html` | True Ventures story page |
| `work/daydream.html` | Daydream / The Fashion Stack story page |
| `work/hatch.html` | Hatch story page |
| `work/kuci.html` | KUCI story page (with the annotated mixing board) |
| `work/marketing-association.html` | UCI Marketing Association story page |
| `404.html` | "Page not found" page |
| `assets/css/site.css` | All styling: colors, fonts and spacing are set at the top |
| `assets/js/site.js` | Accordion, video autoplay, contact form |
| `assets/img/` | Photos and logos |
| `assets/video/` | Fashion Stack background loop |
| `resume/` | Put the résumé PDF here as `Charlotte-Woo-Resume.pdf` (no phone number) |
| `vercel.json` | Gives clean URLs (`/work/kuci` instead of `/work/kuci.html`) |

## Editing text

Open any `.html` file in GitHub (pencil icon → edit → "Commit changes"). Vercel redeploys automatically in about a minute. Text in `[square brackets]` is a placeholder still to be filled in.

## Deploying (one time)

1. Create a free account at github.com and a new repository called `charlottewoo-site`.
2. Upload every file in this folder (drag the folder contents onto the repository page → "Commit changes").
3. Create a free account at vercel.com → sign in with GitHub → "Add New… → Project" → import `charlottewoo-site` → Deploy. No settings to change.
4. Later: buy `charlottewoo.com` (Vercel → Project → Settings → Domains, or any registrar) and connect it there.

## Turning on the contact form

1. Create a free account at formspree.io and make a new form. Messages go to the email address you sign up with.
2. Copy the form ID (the part after `/f/` in the form's endpoint).
3. In `index.html`, replace `YOUR_FORM_ID` with that ID.

Until then, the form politely tells visitors to reach out on LinkedIn.

## Later

- Notion editing: content can be moved into a Notion database and pulled into the pages at deploy time.
- Hatch audio excerpts: drop MP3s into `assets/audio/` once Hatch clears them, and swap the "soon" rows for players.
