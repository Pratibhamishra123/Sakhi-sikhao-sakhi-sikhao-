# Sakhi Sikho, Sakhi Sikhao (सखी सीखो, सखी सिखाओ)

A women-focused skill-learning and entrepreneurship platform for the women of Jharkhand, India — **Concept / Pilot Proposal**.

Live static preview: https://pratibhamishra123.github.io/Sakhi-sikhao-sakhi-sikhao-/

---

## Requirements (Local Backend & Admin)
- **Node.js `>= 22.0.0`** (LTS) — required for built-in `node:sqlite`. Download from [nodejs.org](https://nodejs.org/) and ensure `node` is on your Windows `PATH`.

---

## How to Run Locally on Windows
1. Install Node.js LTS (`>= 22.0.0`) from `https://nodejs.org/`.
2. Install dependencies (if not already installed):
   ```powershell
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in:
   - `ADMIN_EMAIL`
   - `ADMIN_MOBILE`
   - `ADMIN_CONTACT_PHONE`
   - `SESSION_SECRET`
4. Create the single Owner Admin account:
   - Double-click **`create-admin.bat`** (or run `npm run create-admin`).
5. Seed the sample draft questions (first time only):
   ```powershell
   npm run seed-questions
   ```
6. Start the server:
   - Double-click **`start-server.bat`** (or run `npm start`).
7. Open in your browser:
   - **Main Site:** `http://localhost:3000`
   - **Owner Admin Login:** `http://localhost:3000/admin/login.html`
   - **Owner Admin Dashboard:** `http://localhost:3000/admin/dashboard.html`

> **Static Preview:** Opening `index.html` directly (or via GitHub Pages) displays the full informational site, and all registration, product upload, seller verification, and teacher test forms display honest messages that they work only when the backend server is running. To rebuild and verify the `github-upload/` static snapshot with zero drift:
> ```powershell
> npm run build-static
> npm run check-static
> ```

---

## Site Sections
1. **Hero & Vision** — *"सीखो, सिखाओ, साथ बढ़ो"* (Learn • Teach • Grow Together)
2. **Six Ways to Participate** — Teacher, Student, Seller, Buyer, Delivery Partner, Sangi Hub
3. **Teacher Role (`#section-teacher`)** — 5-step verification overview + in-page 5-step registration & timed MCQ skill test
4. **Student Role (`#section-student`)** — 8-step journey, offline-only Sangi Hub Workshop path + in-page 2-step registration
5. **Sangi Hub (`#section-sangi-hub`)** — 15-day workshops + in-page 2-step registration
6. **Competitions (`#section-competitions`)** — Periodic skill showcase & separate prize/purchase boxes
7. **Seller (`#section-seller`)** — 7-step flow, 70/30 split (*"Proposed — being tested"*) + in-page 2-step registration
8. **Customer / Shop (`#section-customer`)** — Pan-India craft marketplace (loads admin-approved products from DB with category filter & search, falls back to sample SVG cards when empty, plus in-page Seller `"Upload Your Product"` & resubmission workspace)
9. **Delivery Partner (`#section-delivery`)** — First-mile/local last-mile + in-page 3-step registration
10. **Proposed Fees (`#pricing`) & FAQ (`#faq`)** — Transparent pilot pricing & answers

*Concept stage — all fees and percentages (including the 30% platform share) are proposals being tested.*
