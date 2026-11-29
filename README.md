# Chaudhry Usman — AI Automation Portfolio

A personal portfolio built from the [GSAP Portfolio starter](https://github.com/Talhaahmd/GSAP_Portfolio). This version presents Chaudhry Usman's AI automation work, professional background, interactive demos, and contact links.

## Open the portfolio

On Windows, double-click `Open Portfolio.cmd`. The first run installs the listed packages, opens a small server window, and launches the portfolio in your browser. Keep the server window open while you view the site; close it when finished.

To preview the original Home 6 template shown in the tutorial, double-click `Open Home 6 Preview.cmd`. From its top navigation, open **Home** and choose **Home 1** through **Home 16** to compare layouts. The main portfolio remains available at `/` with `Open Portfolio.cmd`.

If Node.js is not installed, install its LTS version from [nodejs.org](https://nodejs.org/), then double-click the launcher again.

## Local preview by command

```bash
npm install
npm run dev
```

Vite prints a local address to open in a browser.

## Production build

```bash
npm run build
npm run preview
```

## Content and links

- Portfolio content is in `src/pages/UsmanPortfolioPage.tsx`.
- Page styles and responsive layout are in `src/styles/usman-portfolio.css`.
- Page title, description, and Person metadata are in `index.html`.
- Four work cards link to interactive sections on the existing site at `https://xschaudhry.github.io/`. Lead Desk links to its public source repository and uses a real screenshot from the demo.
- HVAC Speed-to-Lead opens a local copy at `public/demos/hvac-speed-to-lead/`. Its source is the sibling `hvac-speed-to-lead-demo` folder; run `npm run sync:portfolio` there after editing it.
- The existing site remains unchanged while this new portfolio is being prepared.

## Accuracy notes

- The portfolio uses no client logos, testimonials, or client outcome claims.
- Demo panels represent simulated examples, not real customer data or measured client results.
- The contact section uses email, LinkedIn, and GitHub. Phone numbers are omitted from this public-facing draft.
- `index.html` does not set a canonical URL yet. Add the final domain after deployment is chosen.

## Deployment

The source is structured for Vercel or another static host. Deployment and public publishing have not been performed.
