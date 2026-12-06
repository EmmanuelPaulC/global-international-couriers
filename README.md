# Global International Couriers

A clean, responsive, multi-page website for **Global International Couriers**, a B2C and B2B multi-carrier courier aggregator based in Lakdikapul, Hyderabad. Built as a Web Development final project for a real, local small business (used with the owner's permission).

- **Live website:** `https://EmmanuelPaulC.github.io/global-international-couriers/`
- **Source code:** `https://github.com/EmmanuelPaulC/global-international-couriers`

---

## Table of Contents

1. [About the Business](#about-the-business)
2. [Project Goals](#project-goals)
3. [Target Audience](#target-audience)
4. [Features](#features)
5. [Pages](#pages)
6. [Design Decisions](#design-decisions)
7. [Tech Stack](#tech-stack)
8. [Why There Is No Backend](#why-there-is-no-backend)
9. [How the Forms Work](#how-the-forms-work)
10. [How Shipment Tracking Works](#how-shipment-tracking-works)
11. [Folder Structure](#folder-structure)
12. [Run Locally](#run-locally)
13. [Deploy to GitHub Pages](#deploy-to-github-pages)
14. [Configuration](#configuration)
15. [Testing Checklist](#testing-checklist)
16. [How AI Was Used](#how-ai-was-used)
17. [Limitations and Future Improvements](#limitations-and-future-improvements)

---

## About the Business

**Global International Couriers** is a retail logistics agency that works with multiple international carriers, so customers get one convenient place to ship instead of dealing with each carrier separately.

| Detail | Info |
|---|---|
| Business type | Multi-carrier courier aggregator (B2C and B2B), international and domestic, in service for more than a decade |
| Location | Lakdikapul, Hyderabad |
| Partner carriers | DHL, FedEx, UPS, Aramex, Bluedart, DPD |
| Key destinations | USA, UK, UAE, Canada, Australia |
| Parcel categories | Homemade food and pickles, medicines, student documents, excess baggage, commercial cargo |
| Customer rating | 4.6 stars |
| Phone | +91 98492 37237 |
| WhatsApp | +91 98492 37237 |
| Address | Midas Touch Complex, AC Guards Rd, beside Bade Miyan Kababs, opposite Hyundai Showroom, P & T Officers Colony, Veer Nagar, Lakdikapul, Hyderabad, Telangana 500004 |
| Opening hours | 9:30 am to 9 pm |

The business had no existing logo or brand colors, so the header uses a simple globe mark and styled text, designed for this project.

---

## Project Goals

Based on an interview with the business owner, the website is built around four goals:

1. **Get quote requests and inquiries** through a quick-quote form, click-to-call buttons, and instant WhatsApp chat links.
2. **Let customers book free doorstep pickup online** through a simple pickup form (area, date, time slot, item type, phone number).
3. **Let customers track shipments easily** by choosing a carrier and entering a tracking number, which redirects to that carrier's official tracking page.
4. **Build trust and showcase services** by highlighting carrier partnerships, the 4.6-star rating and real customer reviews, the storefront address with a Google Map, key destinations, and specialized parcel categories.

---

## Target Audience

- **Individuals (B2C):** people sending gifts, homemade food, medicines, or documents abroad, and students sending or receiving documents.
- **Families and travellers:** people with excess baggage or sending items to relatives overseas.
- **Small businesses (B2B):** sellers and companies shipping commercial cargo internationally.
- Mostly mobile users, so the site is designed **mobile-first**.

---

## Features

- Quick-quote form that sends a pre-filled WhatsApp message
- Free doorstep pickup booking form that sends a pre-filled WhatsApp message
- Client-side generated **reference ID** for each request
- Shipment tracking with a carrier dropdown and tracking number, redirecting to the carrier's portal
- Click-to-call and WhatsApp buttons, including a **sticky mobile action bar**
- Carrier partner section (DHL, FedEx, UPS, Aramex, Bluedart, DPD)
- Customer reviews section with the 4.6-star rating
- Key destinations section (USA, UK, UAE, Canada, Australia)
- Parcel categories with a **prohibited items notice**
- Google Map embed of the storefront, plus address and opening hours
- Motion in `assets/js/motion.js`: a once-per-session stamp intro, word-by-word headline reveals, a statement that fills in as you scroll, a speed-reactive ticker, a scroll progress bar and a header that hides while reading down. All of it is off under `prefers-reduced-motion`, and the site works without it.
- Fully responsive, accessible layout

---

## Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | About the business, what we ship, where we ship, customer reviews |
| Track | `track.html` | Carrier dropdown and tracking number redirect |
| Pickup | `pickup.html` | Free doorstep pickup form and reference ID decoder |
| Contact | `contact.html` | Quote form, how it works, address, hours, illustrative map, call and WhatsApp buttons, distance checker |

---

## Design Decisions

- **Colors:** professional blue and white, with clean neutrals for text.
- **Style:** modern and uncluttered, with generous whitespace, rounded cards, and soft shadows.
- **Branding:** no logo (the business has none). The business name appears as styled text only.
- **Typography:** a clean sans-serif web font with a system fallback.
- **Layout:** mobile-first, with a sticky Call and WhatsApp bar on small screens.
- **Accessibility:** form labels, alt text, sufficient color contrast, visible focus states, reduced-motion support.
- **Language:** English, with Hindi section labels.

---

## Tech Stack

| Tool | Why |
|---|---|
| HTML5 | Semantic, multi-page structure |
| Tailwind CSS (via CDN) | Fast, modern, custom-looking design without a build step |
| GSAP 3.15 + ScrollTrigger | Intro and scroll animations, self-hosted in `assets/vendor/` |
| Vanilla JavaScript | Form validation, reference IDs, WhatsApp links, tracking redirects, animations |
| WhatsApp Click-to-Chat (`wa.me`) | Delivers customer requests directly to the owner |
| Google Maps embed (iframe) | Shows the storefront location, no API key needed |
| GitHub Pages | Free, public hosting |
| Git and GitHub | Version control and source hosting |

---

## Why There Is No Backend

GitHub Pages only hosts static files, and free backend hosting often goes to sleep when idle. Instead of depending on a server that must be kept running, all requests are sent straight to **WhatsApp**, where the owner is already working.

**Benefits**

- Always online, because there is no server to sleep or crash
- Zero hosting cost and no secrets or database to manage
- The owner receives requests instantly on their phone

**Trade-offs**

- Requests are not stored in a database, so the WhatsApp chat is the record.
- No live slot availability, so pickup times are shown as "subject to confirmation".
- No admin dashboard. WhatsApp Business labels (New, Confirmed, Picked Up) can be used to organise requests.

---

## How the Forms Work

1. The customer fills in the quote or pickup form.
2. JavaScript validates the fields (required fields, phone format, date not in the past).
3. A **reference ID** is generated in the browser, for example `GIC-Q-261208-4821` (quote) or `GIC-P-261208-1937` (pickup).
4. A confirmation screen shows the reference ID and an **Open WhatsApp** button.
5. The button opens WhatsApp with a pre-filled, URL-encoded message containing every field and the reference ID.
6. The owner replies in the chat to confirm the quote or pickup.

**Quote form fields:** name, phone, destination country, parcel type, approximate weight, message.

**Pickup form fields:** name, phone, area, preferred date, time slot, item type.

---

## How Shipment Tracking Works

On the Track page the customer selects a carrier (DHL, FedEx, UPS, Aramex, or DPD) and enters a tracking number. JavaScript builds the carrier's official tracking URL with the number inserted and redirects the customer there.

Tracking URL patterns are stored in one place (`assets/js/config.js`) so they are easy to update if a carrier changes its link format. **Verify each carrier's URL before submission.**

---

## Folder Structure

```
/
├── index.html
├── track.html
├── pickup.html
├── contact.html
├── README.md
└── assets/
    ├── css/
    │   └── styles.css        # custom styles and animations
    └── js/
        ├── config.js         # phone, WhatsApp number, tracking URLs
        ├── motion.js         # GSAP intro and scroll animations (optional layer)
        └── app.js            # navbar, route map, forms, tracking, reviews
```

---

## Run Locally

No build step is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/EmmanuelPaulC/global-international-couriers.git
   cd global-international-couriers
   ```
2. Open `index.html` in your browser, **or** run a simple local server (recommended):
   ```bash
   # Python
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

---

## Deploy to GitHub Pages

1. Create a new public repository on GitHub and push the project files to the `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
4. Select the **main** branch and the **/ (root)** folder, then click **Save**.
5. Wait one to two minutes. Your site will be live at:
   `https://EmmanuelPaulC.github.io/global-international-couriers/`
6. Open the link on desktop and mobile to confirm everything works.

---

## Configuration

Edit `assets/js/config.js` to update business details without touching the page code:

- Phone number
- WhatsApp number (country code, **no** `+` or spaces, for example `91XXXXXXXXXX`)
- Business name, address, and opening hours
- Tracking URL patterns for each carrier

---

## Testing Checklist

**Desktop and mobile**

- [ ] All pages load and the navbar links work
- [ ] Layout looks correct on a phone, tablet, and desktop
- [ ] Sticky Call and WhatsApp bar appears on mobile
- [ ] Click-to-call opens the dialer
- [ ] WhatsApp buttons open the correct chat

**Forms**

- [ ] Quote form shows errors for empty or invalid fields
- [ ] Quote form generates a reference ID and opens WhatsApp with all fields filled in
- [ ] Pickup form blocks past dates and invalid phone numbers
- [ ] Pickup form generates a reference ID and opens WhatsApp with all fields filled in

**Tracking**

- [ ] Each carrier (DHL, FedEx, UPS, Aramex, Bluedart, DPD) redirects to its tracking page with the number included
- [ ] Empty tracking number shows an error

**Content and other**

- [ ] Google Map loads and matches the storefront address
- [ ] Prohibited items notice is visible on the Home page (Services section)
- [ ] Reviews match the owner's real reviews
- [ ] No broken links or missing images
- [ ] Animations are subtle and disabled when reduced motion is on

---

## How AI Was Used

AI was used as an assistant, not a replacement for decision-making:

- Helped plan the project and refine the requirements into a detailed build prompt
- Suggested the tech stack (Tailwind CSS with vanilla JavaScript) and the no-backend WhatsApp approach
- Generated starter code for pages, forms, and scripts
- Helped add the intro and scroll animations, whose approach was studied from a class reference site and re-implemented for this project (credit it as your course requires)
- Helped draft this README and the summary document

All business details, content, design choices, testing, and final decisions were reviewed and made by me.

---

## Limitations and Future Improvements

- Add a backend and database to store requests and give the owner an admin dashboard
- Add live request status lookup by reference ID
- Add email notifications for each new request (for example with EmailJS)
- Add a shipping rate estimator
- Add a FAQ section
- Add Telugu and Hindi language options

---

## Author

**Emmanuel Paul C**  
Roll No: **26120457**  
Course: Web Development – Final Project  

Business used with the owner's permission.
