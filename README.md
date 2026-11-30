# Nizam Al Bari website (React + Vite)

Multi-page site for Nizam Al Bari (Electrical, HVAC, Solar & Electromechanical). The services section is named **LivinSolutions**.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the build
```

## Structure

```
src/
  main.jsx            entry
  App.jsx             routes (HashRouter, works on any static host)
  styles.css          all styling (colors are CSS variables at the top)
  data.js             services, page content, contact details  <- edit text here
  hooks.jsx           scroll-reveal + counter helpers
  assets/             photos (replace with your own, keep file names)
  components/         Header, Footer, Hero, Cards, sections, MapArt, Icon...
  pages/              Home, LivinSolutions (Services.jsx), Detail (HVAC / Electromechanical), About, Contact
```

## Things to replace

- Phone number, email, hours and stats in `src/data.js`
- Photos in `src/assets/` (hvac, vent, maint, motor, panel, gen)
- Google Maps link: set your exact address in `CONTACT.mapsQuery` in `src/data.js`
- The contact form shows a thank-you message only. Connect it to Formspree,
  EmailJS or your own API inside `src/pages/Contact.jsx`.
