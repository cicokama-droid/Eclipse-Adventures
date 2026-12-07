# Eclipse Adventures — Official Website

**"Life Is a Safari, Let's Conquer It Together."**

Official three-page web application for **Eclipse Adventures**, a Kenya-based tour and travel company providing inbound African safaris, Indian Ocean coastal holidays, mountain expeditions, and outbound travel planning.

---

## Pages

1. **Home (`/`)**: Full-screen savannah hero, company introduction, Travel Experiences, Popular Kenyan Destinations (with detail modals), Why Choose Us, Featured Sample Safari Packages (with category filtering & inline itinerary modals), Photo Gallery (with lightbox viewer), Verified Traveller Reviews section, and CTA.
2. **About Us (`/about`)**: Company story, Mission, Vision, Core Values, approach to travel, and inbound/outbound tourism services.
3. **Contact Us (`/contact`)**: Validated travel enquiry form (`POST /api/enquiry`), direct telephone/WhatsApp (`+254714 433 600`, `+254758 733 172`, `+254745 815 450`), email (`bqadventureslimited@gmail.com`), and configurable social directory links.

---

## Brand Identity

- **Logo**: Official uploaded Eclipse Adventures emblem (`/public/assets/aistudio/ChatGPT_Image_Dec_5__2026__01_34_05_PM_25ef46ba.webp`)
- **Safari Gold**: `#F5A21B`
- **Earth Brown**: `#71300F`
- **Forest Green**: `#263B2D`
- **Warm Cream**: `#F5F1E9`
- **White**: `#FFFFFF`
- **Typography**: `Playfair Display` (headings) and `Inter` (body & navigation)

---

## Local Development & Deployment

```bash
npm install
npm run dev       # Runs Express + Vite on http://localhost:3000
npm run lint      # Runs TypeScript type-checking
npm run build     # Builds production bundle into dist/
```

For email delivery on Vercel or Node.js, set `RESEND_API_KEY` and `ENQUIRY_TO_EMAIL=bqadventureslimited@gmail.com` as server-side environment variables.
