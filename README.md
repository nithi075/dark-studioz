# Dark Studioz Photography – React site

Pages: Home, Portfolio, About, Packages, Contact (React + Vite + React Router).

## Run
```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Edit content
- Text, FAQs, phone, email: `src/data.js`
- Films: MP4 files in `public/videos/` (listed in `films` in `src/data.js`, with `poster` thumbnails); YouTube/Vimeo also supported.
- Photos: `public/images/` (current set: `img01.jpg` to `img19.jpg`; used by `src/data.js` + a few pages). Hero slides in `heroSlides` take a focal point (`pos`) so portrait photos crop well on wide banners.
- Colours / fonts: top of `src/styles/global.css`

## Where is each style?
Every page/component has its own folder with the .jsx and .css together:
```
src/pages/Home/Home.jsx + Home.css      (same for About, Portfolio, Packages, Contact)
src/components/Navbar/Navbar.jsx + Navbar.css  (Hero, Footer, Faq, Marquee, CtaBand, Lightbox)
src/styles/global.css   -> colours, fonts, buttons, shared section/split layout
src/App.css             -> scroll progress bar
```

## SEO / deployment setup
- Set your live domain: create `.env` with `VITE_SITE_URL=https://yourdomain.com` (used for canonical, Open Graph, JSON-LD).
- Replace `YOUR-DOMAIN.com` in `public/sitemap.xml` and `public/robots.txt`.
- Email form: `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxx`
- New photos: put JPGs in `public/images/`, then run `python3 scripts/make-webp.py` and `python3 scripts/make-lqip.py`.

## Popup form, Admin page and Testimonials (MongoDB)
Browsers must never connect straight to MongoDB (the password would be exposed), so the project includes a small API in `server/` (Node + Express + Mongoose).

1. **MongoDB Atlas** (free M0): create a cluster -> Database Access: add a user -> Network Access: allow your host's IP (or 0.0.0.0/0) -> Connect -> copy the connection string.
2. **API** (`server/`): `cd server && cp .env.example .env`, fill in `MONGODB_URI`, `JWT_SECRET` (long random string), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CLIENT_ORIGIN` (your website URL). Run `npm install && npm start` (http://localhost:4000). Deploy the same folder to Render / Railway / any Node host (set the same variables there; start command `npm start`).
3. **Frontend**: put the API address in `.env` as `VITE_API_URL=https://your-api.onrender.com`, then `npm run build`.
4. Open `/admin` and sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`. Enquiries from the popup and testimonials from `/testimonial` appear there. A testimonial shows on the site only after "Approve & publish".

Without `VITE_API_URL` the site runs in DEMO mode (data stays in the visitor's own browser, admin password = `VITE_ADMIN_DEMO_PASSWORD`, default `admin123`). Do not use demo mode in production.

API routes: `POST /api/leads`, `POST /api/testimonials`, `GET /api/testimonials/approved` (public, rate-limited); `POST /api/admin/login`, `GET|PATCH|DELETE /api/admin/leads`, `/api/admin/testimonials` (JWT, 8h).

## Layout notes
- Portfolio and story galleries use a masonry layout: 2 columns on phones, 3 on tablets, 4 (portfolio) / 3 (story) on desktop. Every photo keeps its original aspect ratio (no cropping).
- Navbar/footer use `public/images/logo-nav.png` (+ `.webp`), a small copy of the logo.
