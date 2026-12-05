# Ansh's Creative Canvas

Ansh Verma's personal portfolio presents his full-stack development and design work in the style of a pastel sketchbook, with handwritten typography, paper textures, and hand-drawn illustrations.

[Visit the live portfolio on Vercel](https://ansh-verma-thesketchbook.vercel.app/)

## Portfolio highlights

- **About and skills.** Interactive skill cards feature examples from the Vastramaya storefront, Saathi, and the Rashtra Bharti Public Inter College website rebuild.
- **Work and services.** The project showcase features Vastramaya, Saathi, and the Rashtra Bharti website rebuild alongside a milestone timeline and services in web development, UI/UX design, and animation.
- **Interactive details.** The site includes a skippable intro, clickable doodles, and four color themes. The theme switcher remembers the visitor's choice.
- **Résumé and contact.** The homepage links to a PDF résumé and offers a contact form, email, and social links.

## Tech stack

The site uses JavaScript and React with TanStack Start for routing and server-side rendering, Tailwind CSS for styling, and Motion for animation. Vite runs the development server and builds the application. Nitro packages the production build for Vercel.

## Local development

Use Node.js 22.12 or later and npm. Install the locked dependencies and start the server from the repository root.

```sh
npm ci
npm run dev
```

Open [the local portfolio](http://localhost:8080).

| Command           | Purpose                              |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite development server    |
| `npm run build`   | Generate the Vercel production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |
| `npm run format`  | Format the repository with Prettier  |

## Updating portfolio content

| File                                                     | Content                                                                    |
| -------------------------------------------------------- | -------------------------------------------------------------------------- |
| [`src/data/portfolio.js`](src/data/portfolio.js)         | Profile, bio, project cards, milestone entries, services, and social links |
| [`src/components/about.jsx`](src/components/about.jsx)   | Interactive skill groups and their examples                                |
| [`src/styles.css`](src/styles.css)                       | Color themes, typography, and sketchbook styles                            |
| [`public/Doc/My Resume.pdf`](public/Doc/My%20Resume.pdf) | Résumé linked from the homepage                                            |

## Deployment

The production build writes to `.vercel/output`. The Vercel configuration uses `npm ci` to install the locked dependencies. [Vercel configuration](vercel.json)

### Cloudflare preview

To preview the Cloudflare build locally, select the Cloudflare preset and start Wrangler.

```sh
NITRO_PRESET=cloudflare-module npm run build
npm exec --yes --package=wrangler -- wrangler dev --config .output/server/wrangler.json
```

In PowerShell, set `$env:NITRO_PRESET = "cloudflare-module"` before running the build and clear it afterward with `Remove-Item Env:NITRO_PRESET`.
