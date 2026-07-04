# 🌿 FROZO — Healthy Frozen Snacks

> **जैसा होगा अन्न, वैसा होगा मन।**
> *As the food is, so shall the mind be.*

**FROZO** is a premium Jain & Satvik frozen snack brand built for busy professionals, students, and families who refuse to compromise on food quality. Our flagship product — **Hari Moong Chilla** — is a crispy, protein-rich green moong crepe that goes from freezer to plate in just 5 minutes. No onion. No garlic. Always.

---

## 🚀 Live Site

**[frozo.vercel.app](https://frozo.vercel.app)**

---

## 📦 Product

### Hari Moong Chilla *(Flagship)*
- **Ready in:** 5 minutes on a pan (tawa)
- **Protein:** 14g per serving
- **Calories:** 185 kcal
- **Shelf Life:** 12 months (frozen)
- **Preservatives:** Zero
- **Diet:** 100% Vegetarian · Jain Safe · Satvik

**Ingredients:** Green Moong Dal · Ginger · Green Chilli · Coriander · Cumin · Rock Salt · Sendha Namak

### Coming Soon
| Product | Category |
|---|---|
| Poha | Flattened Rice |
| Upma | Semolina |
| Idli & Sambar | South Indian |
| Dhokla | Gujarati |
| Methi Thepla | Gujarati Flatbread |
| Khandvi | Gujarati Snack |

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Single-file HTML · Vanilla CSS · Vanilla JS |
| Hosting | Vercel (Production) |
| Email | Resend API (waitlist notifications) |
| Images | Embedded base64 — no external dependencies |

---

## 📁 Project Structure

```
frozo/
├── index.html          # Complete landing page (self-contained)
├── api/
│   └── waitlist.js     # Vercel serverless function — emails waitlist signups
├── vercel.json         # Vercel routing config
└── README.md
```

---

## ✨ Features

- **Fully self-contained** — all images embedded as base64, no CDN dependencies
- **Dark mode** — respects system preference + manual toggle
- **Scroll animations** — IntersectionObserver-based reveal system
- **Waitlist emails** — every signup triggers a notification to the founder's inbox via Resend
- **Responsive** — mobile-first, works on all screen sizes
- **Performance** — single HTML file, no build step, no framework overhead

---

## 🖥️ Sections

1. **Hero** — Hari Moong Chilla food photography, key pills, CTA
2. **Tagline** — *जैसा होगा अन्न, वैसा होगा मन।*
3. **Morning Story** — Emotional narrative (7:10 AM, no O&G food problem → FROZO solution)
4. **Flagship Product** — Full product card with nutrition, ingredients, badges
5. **How It Works** — 3-step: Order → Freeze → Pan 5 min
6. **Quality** — 8 non-negotiable commitments
7. **Packaging** — Food-grade multi-layer pouch specs
8. **Coming Soon** — 6 upcoming products with food photography
9. **Testimonials** — Early taster reviews
10. **Waitlist** — Email capture with backend notification

---

## ⚙️ Local Development

No build step needed. Just open the file:

```bash
open index.html
```

Or serve locally:

```bash
npx serve .
```

---

## 🚀 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel deploy --prod
```

### Environment Variables

| Variable | Description |
|---|---|
| `RESEND_API_KEY` | Resend API key for waitlist email notifications |

Set via Vercel dashboard: **Settings → Environment Variables**

---

## 📬 Waitlist Email Flow

```
User submits email on site
        ↓
POST /api/waitlist
        ↓
Resend API → FROZO-branded email
        ↓
taklalit00@gmail.com (founder inbox)
```

Every notification includes the submitter's email in a clean, branded template.

---

## 🎨 Design Tokens

```css
--green:   #3D9A40   /* Primary brand green */
--sage:    #7DB54A   /* Secondary accent */
--green-d: #256028   /* Dark green */
--bg-g:    #F4FBF0   /* Light green background */
--text:    #1A1A1A   /* Primary text */
```

---

## 📜 Brand Philosophy

FROZO is built around the ancient Indian wisdom that the quality of food directly shapes the quality of mind. Every product is:

- **No Onion · No Garlic** — Jain, Vaishnav, and Satvik safe
- **Zero preservatives** — frozen fresh, not chemically preserved  
- **FSSAI certified** — made in a compliant, audited kitchen
- **Cold chain maintained** — from our kitchen to your freezer, unbroken

---

## 📄 License

© 2025 FROZO. All rights reserved.
