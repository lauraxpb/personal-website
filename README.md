Laura Pineda Ballesteros — personal site
Static HTML, CSS and JavaScript. No npm, no build step, no backend, no API keys.

index.html   page structure + the small script that renders content.js
styles.css   all styling
content.js   projects, videos, metrics and links (edit this one)
fonts/       Fraunces and Instrument Sans (SIL Open Font License)
Preview: double-click index.html.

Add a project
Open content.js → projects. At the bottom of that array there is a commented template: copy it, paste it after the last project (separated by a comma) and fill it in. The project with featured: true becomes the large block; every other one appears under "More projects". Put screenshots in an images/ folder and reference them as "images/name.png". Fill repoUrl to show the "View the code" button; leave it "" to hide it.

Change a video
Open content.js → videos.items. Each video needs all four of thumbnail, title, learn and url (plus thumbnailAlt); incomplete entries are hidden, and at most three are shown. Save thumbnails in images/. The links open the original TikTok or Instagram post; nothing autoplays.

Other edits
Follower count and the 70% figure: metrics.
Résumé button: put a public PDF without a phone number in this folder and set links.resume to its file name.
Profile links: links. An empty string hides a link.
Publish with Netlify Drop
Go to https://app.netlify.com/drop.
Drag the whole laura-pineda-site folder onto the page.
Netlify gives you a URL. Create a free account to keep the site and rename it (Site configuration → Change site name), e.g. laura-pineda.netlify.app.
To update later: Deploys → drag the folder again.