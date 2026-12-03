# Abdeldjalil Belkasmi - Portfolio

Personal portfolio built with React 19 and Vite 7.

Sections: Hero (click the avatar: it flips in 3D to the samurai), About + skills marquee, AI Projects, AI Services, Contact form, Footer.

## Run it

```bash
npm install
npm run dev        # open the address Vite prints (it ends with /Portfolio11/, see "Base path")
npm run build      # production build in dist/
npm run preview    # serve the production build locally
npm run lint
```

## Base path (important for deployment)

`vite.config.js` has `base: "/Portfolio11/"`. For GitHub Pages this must be `"/<your-repo-name>/"`.
If you deploy at the root of a domain (Netlify, Vercel, custom domain), use `base: "/"`.

GitHub Pages: `npm run deploy` builds and publishes `dist/` to the `gh-pages` branch.

## Where to edit things

| What | File |
| --- | --- |
| Hero title, CV download link, buttons | `src/pages/Hero/Hero.jsx` |
| Avatar / samurai images | `public/img3.webp`, `public/img4.webp` |
| About text | `src/pages/About/About.jsx` |
| Skills icons (marquee) | `src/pages/About/Skills.jsx` |
| Projects (title, image, tags, links) | `src/pages/Project/Project.jsx` |
| Services | `src/pages/Services/Services.jsx` |
| Email, phone, location, form address | `src/pages/Contact/Contact.jsx` |
| Header and footer social links | `src/components/Header.jsx`, `src/pages/Footer/Footer.jsx` |
| Page title and description | `index.html` |

### Project links

Each project in `Project.jsx` has two optional fields:

```js
github: "https://github.com/AbdelDjalilBlk/your-repo",
demo: "https://your-demo-url",
```

Without `github` the GitHub button opens your GitHub profile. Without `demo` the Live Demo button is hidden.

## Contact form

The form posts to formsubmit.co with the address set in `Contact.jsx`. The first message triggers an activation email to that inbox: confirm it once and later messages arrive normally.
