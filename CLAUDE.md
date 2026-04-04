# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start development server (Vite HMR)
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

## Architecture

This is a React 19 + Vite website for **Surbhi A Gupta**, a Jaipur-based astrologer. It uses React Router v7 for client-side routing and Bootstrap 5 for layout/components (loaded via local assets in `src/assets/css/` and `src/assets/js/`). Font Awesome icons are loaded externally (CDN).

### Routing (src/App.jsx)
All routes are defined in `App.jsx`. Each route maps to a page component in `src/pages/`. A global floating WhatsApp button is rendered outside `<Routes>` in `App.jsx`.

| Route | Page |
|---|---|
| `/` | HomePage |
| `/about` | AboutPage |
| `/services` | ServicesPage |
| `/contact` | ContactPage |
| `/gallery` | GalleryPage |
| `/predictions` | PredictionPage |
| `/awards` | AwardsPage |
| `/celebrities` | CelebrityPage |
| `/narendra-modi` | NarendraModiPage |

### Page structure
Every page follows the same pattern: `<Header />` → page content sections → `<Footer />`. `ScrollToTop` is mounted once in `App.jsx` and resets scroll position on route change.

### Components
- `Header` — sticky navbar with scroll-based class toggle (`scrolled`), Bootstrap collapse for mobile
- `Footer` — four-column layout with quick links, services, media links
- `ServicesSection` — reusable grid of 16 service cards rendered from a data array; used on `HomePage`
- `ScrollToTop` — utility component, no visible output

### Styling
Global styles live in `src/css/style.css` (imported in `App.jsx`). Bootstrap is imported via `src/assets/css/bootstrap.min.css`. Component-level or page-level styles are not separated — all custom CSS is in `src/css/style.css`.

### Asset paths
Image and video `src` attributes use relative paths like `src/assets/images/...` (not Vite's `import` mechanism). This works in dev but may need adjustment for production builds depending on the base URL.

### ESLint
`no-unused-vars` is configured to ignore variables matching `^[A-Z_]` (uppercase or underscore-prefixed). The config covers `.js` and `.jsx` files only.
