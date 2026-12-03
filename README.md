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


```js
github: "https://github.com/AbdelDjalilBlk/your-repo",
demo: "https://your-demo-url",
```

Without `github` the GitHub button opens your GitHub profile. Without `demo` the Live Demo button is hidden.

## Contact form

The form posts to formsubmit.co with the address set in `Contact.jsx`. The first message triggers an activation email to that inbox: confirm it once and later messages arrive normally.
