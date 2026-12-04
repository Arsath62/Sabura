# Asya Bakes

A mobile-friendly **local-pickup-only** storefront for Asya Bakes in Melur, with a WhatsApp ordering flow and a browser-based admin demo.

## Important: demo, not production-ready

- Admin login is **not secure**: its credentials and code are visible to visitors. Do not use it to protect private customer, financial or business information. A secure server-side login and database are needed before public launch.
- Products, stock, photos, settings, manual orders and expenses are stored only in the current browser. Changes on Asya's phone are **not** published to customers' devices, and browser storage may be cleared or run out. WhatsApp orders from other people do not appear automatically in admin. Record them manually after receiving the WhatsApp message.
- Checkout creates a WhatsApp message but an order is **not sent until the customer sends it in WhatsApp**. Customers' order details are no longer saved in their browser database by checkout. Asya must confirm availability, price, pickup time and payment details directly.
- Some items, sizes and older prices were taken from earlier promotional posters; check the complete menu and remove anything no longer sold before launch. Confirm the pickup address, map result and WhatsApp number. Pickup hours and payment terms need confirmation.
- The hero image is AI-generated and illustrative; product images come from provided posters and may not be photographs. Replace them with verified product photos. The logo was cropped from a screenshot and could be replaced with a high-resolution original.

## Run the demo

Open `index.html` in a browser, or run `python3 -m http.server 8000` and open `http://localhost:8000`. The live preview, when available, is a temporary review link and is not a public deployment.

## Admin demo

Use the credentials supplied during setup. In **Products & Rates**, search an item and tap **Change photo**, change a price, or pause availability. Uploads are resized to at most 1600 pixels to reduce local storage use. To record a WhatsApp order on this device, select **Add an order** on the admin home screen. Completed local orders are included in the local P&L demo; they are not a verified accounting record. PDF uses the browser print dialog.

## Before launch

1. Add secure backend authentication, shared database and shared image storage; keep financial and customer data private.
2. Confirm actual products, current prices, portion sizes, availability, allergens, hours, payment arrangements and location.
3. Replace poster crops and illustrative imagery with approved photos and a high-resolution logo.
4. Test on Asya's actual phone: checkout, WhatsApp sending, pickup directions, product editing and orders across devices.
5. Deploy to a permanent HTTPS host and verify the public site before sharing it.

## Prototype feedback
Open `review.html` to fill in feedback and generate a link. Answers are stored in the URL fragment, not in a database; anyone with the link can read them. Do not put private information in the form. Send photos separately.
