# Eyraiya — Website (React + Tailwind CSS)

A golden-white themed marketing site for **Eyraiya** (perfume · skin care · hair care manufacturer), built with React + Vite + Tailwind CSS.

## What's included
- **Top info bar** — phone, email, Pune/Maharashtra location, and a typing-effect tagline ("The name you can trust", etc.)
- **Navbar** — logo, Home / About Us / Services / Range / Contact Us, plus a sticky "Enquiry Now" button
- **Enquiry modal** — name, email, phone, service dropdown (Perfume / Skin Care / Hair Care / Private Label), and "I am a…" dropdown (Investor / Distributor / Third-Party Manufacturing / Retailer / Other)
- **Hero, About, Services, Range and Contact** sections, all built with your uploaded product photography
- Fully responsive, mobile menu included

## Getting started
```bash
npm install
npm run dev
```
Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:
```bash
npm run build
```
The optimized site will be output to `dist/`.

## Wiring up the enquiry form
`src/components/EnquiryModal.jsx` currently just shows a "Thank You" confirmation on submit. To actually receive enquiries, swap the `handleSubmit` function for a call to your email service, CRM, or backend endpoint (e.g. `fetch('/api/enquiry', { method: 'POST', body: JSON.stringify(form) })`).

## Editing content
- Contact details (phone/email/location) live in `TopBar.jsx` and `Contact.jsx`
- Product images and copy live in `Range.jsx`
- Colors and fonts are defined as design tokens in `tailwind.config.js`
