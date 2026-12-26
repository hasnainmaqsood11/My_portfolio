# Hasnain Maqsood | Portfolio

Next.js portfolio, exported as a static site. Animations use Anime.js, charts use Bklit UI.

## Local chalana

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # out/ folder banta hai
npm start        # out/ ko local server par dekhne ke liye
```

## Content badalna

| Kya badalna hai | File |
|---|---|
| Naam, email, roles, about, skills, education, languages | `data/site.js` |
| Projects (add, edit, order, categories) | `data/projects.js` |
| Assistant ke jawab | `data/assistant.js` |
| Rang, spacing, poora design | `app/globals.css` |
| Chart ke rang | `app/charts.css` |

**Naya project:** `data/projects.js` mein ek block copy karein, aur screenshots `public/images/projects/`
mein `name.webp` (1280px) aur `name-640.webp` (640px) ke naam se rakhein. Live total, skill counts aur chart khud update hote hain.

**CV:** PDF ko `public/` mein rakhein aur `data/site.js` mein `cv: "/file-name.pdf"` likhein. Download CV button khud aa jayega.

## Animations

`components/Motion.jsx` poori site ka motion system hai. Kisi element par `data-reveal`, `data-split`, `data-count`,
`data-tilt`, `data-glow`, `data-light` ya `data-magnetic` lagane se woh animate hota hai. `prefers-reduced-motion` par sab band ho jata hai.

- **Projects deck:** `components/Projects.jsx`. Har project ka rang `data/projects.js` ke `accent` se aata hai.
- **Hero ki roshni:** `components/HeroLight.jsx` (WebGL, sirf desktop, koi library nahi).
- **Logo:** `components/Monogram.jsx` (header, footer, chat, 404). Tab icon `app/icon.svg`, phone icon `app/apple-icon.png`, share image `public/og.jpg`.

## Deploy

- **Vercel:** framework Next.js khud detect hota hai, koi setting nahi chahiye.
- **Netlify:** `netlify.toml` already hai (build `npm run build`, publish `out`).

`components/charts` Bklit UI se hai (MIT, licence us folder mein hai). Technology icons Devicon se hain.
