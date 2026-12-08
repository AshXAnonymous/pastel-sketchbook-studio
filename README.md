# Ansh's Creative Canvas

Ansh Verma’s developer portfolio is designed as an interactive pastel sketchbook. It brings together full-stack projects, design work, and public coding activity.

[Open the live portfolio](https://ansh-verma-thesketchbook.vercel.app/)

## Run locally

Use Node.js 22.12 or later and npm. From the repository root, install the locked dependencies and start the development server.

```sh
npm ci
npm run dev
```

Open the site in your browser. [Local portfolio](http://localhost:8080/)

## What’s on the site

- **About and milestones** show Ansh’s background, interactive skill cards, and a timeline.
- **Project showcase** features Vastramaya, Saathi, and the Rashtra Bharti website rebuild with screenshot previews and project links.
- **Coding progress** shows public GitHub contributions and LeetCode problem-solving activity.
- **Services** offers four illustrated cards that flip on hover, tap, Enter, or Space.
- **Résumé and contact** provides a PDF résumé, a contact form, and social links. The postcard footer also links to the contact section.

Visitors can skip the intro, click the doodles, and switch between four pastel themes. The site remembers their theme choice.

## Tech stack and commands

The site uses JavaScript and React. TanStack Start handles routing and server rendering, Tailwind CSS handles styling, and Motion handles animation. Vite runs the development server and builds the site. Nitro packages it for deployment.

| Command           | What it does                                      |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Start the local development server                |
| `npm run build`   | Create the production build                       |
| `npm run preview` | Serve the production build locally after building |
| `npm run lint`    | Check the code with ESLint                        |
| `npm run format`  | Format the repository with Prettier               |

## Where to make changes

| What to update                                                     | Where to edit                                                                           |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| Profile, bio, projects, milestones, service copy, and social links | [Portfolio data](src/data/portfolio.js)                                                 |
| Skill groups and examples                                          | [About section](src/components/about.jsx)                                               |
| GitHub and LeetCode handles and refresh interval                   | [Progress settings](src/data/progress.js)                                               |
| Services card layout and illustrations                             | [Services component](src/components/services.jsx) · [Service artwork](public/services/) |
| Contact form and footer                                            | [Contact component](src/components/contact.jsx)                                         |
| Pastel colors, fonts, and paper styles                             | [Stylesheet](src/styles.css)                                                            |
| Résumé linked from the homepage                                    | [Résumé PDF](public/Doc/My%20Resume.pdf)                                                |

## How live progress works

The cards get public profile data through the app server, so setup requires no API keys.

- **GitHub** uses the public contribution calendar and REST API for contributions, repositories, and recent events. The language breakdown counts each repository’s primary language across up to 100 recent public repositories, excluding forks. The app serves this data at `/api/progress/github`.
- **LeetCode** uses public profile data for solved counts, difficulty, rank, and recent accepted submissions. Its chart shows the last 90 days of submissions. The app serves this data at `/api/progress/leetcode`.
- **Refresh and streaks.** Current and longest streaks use the last 365 days. The server caches successful responses for 15 minutes. The cards refresh at that interval while the tab is active and show when data was fetched. Cached data can still be shown during a temporary outage.

## Deployment

On Vercel, the project installs dependencies with `npm ci` and builds to `.vercel/output` with `npm run build`. [Vercel configuration](vercel.json)

### Cloudflare preview

Use the Cloudflare preset to build, then serve the generated output with Wrangler.

**PowerShell**

```powershell
$env:NITRO_PRESET = "cloudflare-module"
npm run build
Remove-Item Env:NITRO_PRESET
npm exec --yes --package=wrangler -- wrangler dev --config .output/server/wrangler.json
```

**Bash**

```sh
NITRO_PRESET=cloudflare-module npm run build
npm exec --yes --package=wrangler -- wrangler dev --config .output/server/wrangler.json
```
