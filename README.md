# WhatsApp Crewflow  Suite – React Landing Page

React 18 + Vite + Tailwind CSS + lucide-react. Fully responsive (mobile → desktop).

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the build
```
Requires Node.js 18+.

## Structure
```
src/
  components/  Navbar, Hero, Robot, Features, HowItWorks, Pricing, Integrations, FAQ, CTA, Footer, Logo
  App.jsx  main.jsx  index.css
```

## Customising
- **Colours:** edit the `--brand*` variables at the top of `src/index.css`. Orange/yellow values are provided in a comment there.
- **Prices / plan text:** `src/components/Pricing.jsx`
- **FAQ:** `src/components/FAQ.jsx`
- **CTA link:** `src/components/CTA.jsx` (currently a mailto placeholder; replace with your WhatsApp/contact link, e.g. `https://wa.me/91XXXXXXXXXX`)
- **Deploy:** push to Vercel/Netlify (build command `npm run build`, output `dist`).
