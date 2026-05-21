# Kanyan.in — Landing Page

> **"Curating Calmness."** — A wellness brand for women and mothers.

A professional, fully responsive Node.js/Express landing page for [Kanyan.in](https://kanyan.in).

---

## Project Structure

```
kanyan/
├── server.js              # App entry point (Express server)
├── package.json
├── .env                   # Environment variables (not committed)
├── .gitignore
├── routes/
│   ├── index.js           # GET /  — renders home page
│   └── contact.js         # POST /contact — processes contact form
├── views/
│   ├── partials/
│   │   ├── head.ejs       # <head> tag, fonts, CSS
│   │   ├── nav.ejs        # Navigation bar
│   │   └── footer.ejs     # Footer + social links
│   ├── index.ejs          # Main landing page
│   └── 404.ejs            # 404 error page
└── public/
    ├── css/style.css      # All styles (mobile-first)
    ├── js/main.js         # Mobile nav + scroll behaviour
    └── images/            # Replace placeholders with real photos
        └── IMAGES.md      # Image replacement guide
```

---

## Getting Started (Local Development)

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env` and update values:
```
PORT=3000
CONTACT_EMAIL=hello@kanyan.in
```

### 3. Add your images
See `public/images/IMAGES.md` for the list of required image files.

### 4. Run the server
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

For development with auto-reload (Node.js 18+):
```bash
npm run dev
```

---

## Deploying to GoDaddy (host.beta.goDaddy.com)

1. Push your code to GitHub (make sure `.env` is in `.gitignore` and not committed).
2. In the GoDaddy dashboard, connect your GitHub repository.
3. GoDaddy will automatically run `npm start` (reads the `start` script in `package.json`).
4. Set your environment variables in the GoDaddy dashboard under **Environment Variables**:
   - `PORT` — GoDaddy injects this automatically; you don't need to set it manually.
   - `CONTACT_EMAIL` — your contact email address.

---

## Updating Content

| What to change            | Where to edit                        |
|---------------------------|--------------------------------------|
| Brand text / about copy   | `views/index.ejs` (About section)    |
| Product descriptions      | `views/index.ejs` (Products section) |
| Navigation links          | `views/partials/nav.ejs`             |
| Footer contact & socials  | `views/partials/footer.ejs`          |
| Colours / fonts           | `public/css/style.css` (`:root`)     |
| Images                    | `public/images/` — see IMAGES.md    |

---

## Tech Stack

- **Node.js** + **Express 5**
- **EJS** templating
- **Helmet** (HTTP security headers)
- **express-validator** (contact form sanitization)
- **dotenv** (environment variables)
