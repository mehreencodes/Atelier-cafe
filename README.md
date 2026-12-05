# Atelier Café

A UI-focused website for a specialty café, built to show how a small business
site can be both beautiful and genuinely useful.

**Live demo: https://atelier-cafe-kohl.vercel.app/**

![Atelier Café hero](docs/screenshots/hero.png)

## Highlights

- **Live open status** from the café's own timezone, with hours, address and phone in the hero
- **A menu you can explore**: Drinks / Food tabs, expanding cards, keyboard navigation and dietary notes
- **Site search**: press `/` or `Ctrl + K` to find any drink, dish or bean
- **Scroll-driven "From bean to cup"** section that tells the coffee ritual as you scroll
- **Beans shop**: choose grind, bag size and quantity, then order through a pre-filled WhatsApp message
- **Reviews**, a real **Google Map** and a **sticky mobile action bar** (Call, Directions, WhatsApp)

## Screenshots

| Menu | Beans | Visit |
| --- | --- | --- |
| ![Menu](docs/screenshots/menu.png) | ![Beans](docs/screenshots/beans.png) | ![Visit](docs/screenshots/visit.png) |

## Design decisions

- **Typography first:** Fraunces for headlines, DM Sans for body text.
- **Palette:** espresso, crema and paper tones, with sage used sparingly.
- **Every section has a job:** nothing is there only as decoration.
- **Mobile first:** responsive from 320px, with a sticky action bar on phones.

## Built with

React · JavaScript · Tailwind CSS v4 · Vite · Lucide icons. No backend.

## Quality

- **Accessibility:** skip link, keyboard-friendly widgets, visible focus styles, labelled controls (Lighthouse 97)
- **Best practices:** 100 · **SEO:** 100 (meta tags, Open Graph, `CafeOrCoffeeShop` structured data)
- **Performance:** WebP hero images, one image per screen size, lazy-loaded media

## Getting started

```bash
git clone https://github.com/mehreencodes/Atelier-cafe.git
cd Atelier-cafe
npm install
npm run dev
```

## Project structure

```
src/
  components/   Hero, Menu, Experience, Beans, Reviews, VisitUs, Navbar, ...
  data/         menu, beans, reviews and café details (edit these)
  utils/        opening hours and contact helpers
```

## Notes

Business details (address, phone, prices, reviews) are sample data for a
concept project. Edit them in `src/data/`.

## Credits

Photography from free-to-use stock libraries. Replace the credit below with
your actual sources, for example: Unsplash and Pexels contributors.

## Author

**Mehreen Khalid** · React.js & Full Stack Web Developer
[GitHub](https://github.com/mehreencodes) · [LinkedIn](add-your-link)
