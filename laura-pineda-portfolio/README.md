# Laura Pineda Ballesteros — Personal Website

Personal portfolio of Laura Pineda Ballesteros, Software Engineering and Mathematics student and technology content creator. It brings together a featured project, professional experience, selected videos and contact links on a single page.

The site is fully static: plain HTML, CSS and JavaScript, with no dependencies, build step, backend or API keys. The folder can be opened locally or deployed as-is to any static host.

## Contents

- [Project structure](#project-structure)
- [Local preview](#local-preview)
- [Editing content](#editing-content)
- [Deployment](#deployment)
- [Accessibility and privacy](#accessibility-and-privacy)
- [Credits](#credits)

## Project structure

```
laura-pineda-portfolio/
├── index.html                        Page structure and the rendering script
├── styles.css                        Layout, typography and colour
├── content.js                        All editable content (projects, videos, links, metrics)
├── Laura-Pineda-Ballesteros-CV.pdf   Public résumé
├── images/
│   └── laura.jpg                     Portrait (square, 900 × 900)
└── fonts/                            Self-hosted typefaces and their licences
```

All editable content lives in `content.js`. `index.html` and `styles.css` only need changes for structural or visual updates.

## Local preview

Open `index.html` in any modern browser. No local server is required.

## Editing content

Rules that apply throughout `content.js`:

- An empty string (`""`) hides the element it belongs to: a button, link, image or card.
- External links must start with `https://`.
- Local files (images, PDFs) are referenced by their path relative to this folder, e.g. `"images/laura.jpg"`.

### Projects

Edit the `projects` array.

- The project marked `featured: true` is shown as the main project block.
- Any additional project is listed under **More projects**. A commented template at the end of the array shows the expected fields.
- `repoUrl` controls the **View the code** button; leave it empty to hide the button.
- `walkthrough` defines the static **Walk through a query** explanation. It is illustrative only and makes no network requests.

### Videos

Edit `videos.items`. Up to three videos are displayed.

| Field          | Description                                          |
| -------------- | ---------------------------------------------------- |
| `thumbnail`    | Cover image in `images/` (2:3, 720 × 1080), e.g. `images/video-oop.jpg` |
| `thumbnailAlt` | Short description of the cover, for screen readers   |
| `title`        | Short title in English                               |
| `learn`        | One sentence describing what the viewer learns       |
| `url`          | Link to the original TikTok or Instagram post        |

A video card is shown only when all fields are present and the thumbnail file exists; otherwise it remains hidden. Videos open on the original platform in a new tab. Nothing is embedded or autoplayed.

### Links, metrics and personal details

| Setting            | Location in `content.js`        |
| ------------------ | ------------------------------- |
| Profile links      | `links.linkedin`, `links.github`, `links.instagram`, `links.tiktok` |
| Email button       | `links.email`                   |
| Résumé button      | `links.resume` (exact file name; spaces and parentheses are allowed) |
| Follower count     | `metrics.followers`             |
| Experience metric  | `metrics.processingTimeReduction` |
| Portrait           | `portrait.src`                  |
| Experience entries | `experience`, `education`       |

To update the résumé, add the new PDF to the folder, set `links.resume` to its file name and remove the previous file.

## Deployment

### Netlify Drop

1. Go to <https://app.netlify.com/drop>.
2. Drag the entire project folder onto the page.
3. Netlify publishes the site and returns a URL.
4. Sign in with a free account to keep the site, then rename it under **Site configuration → Change site name** (for example, `laura-pineda.netlify.app`).

To publish an update, open the site in Netlify, go to **Deploys** and drag the updated folder onto the page.

The folder also works unchanged on other static hosts such as GitHub Pages.

## Accessibility and privacy

- Mobile-first layout, tested on mobile and desktop viewports.
- Full keyboard navigation with visible focus styles and a skip link.
- Colour contrast meets WCAG AA for body text and interactive elements.
- No animations that delay reading; transitions are disabled when the system requests reduced motion.
- No analytics, cookies, third-party scripts or external font services.
- Personal data is limited to what has been approved for publication. Do not add a phone number to the site or to the published résumé.

## Credits

- Typefaces: [Fraunces](https://github.com/undercasetype/Fraunces) and [Instrument Sans](https://github.com/Instrument/instrument-sans), both under the SIL Open Font License 1.1 (see `fonts/`).
- Content and images © Laura Pineda Ballesteros. All rights reserved.