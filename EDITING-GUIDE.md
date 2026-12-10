# Gem Art Club website — editing & setup guide

## Folder layout

```
gem-art-club/
├── index.html          page structure (rarely needs editing)
├── css/style.css       colours & design (change colours at the top)
├── js/site-data.js     ALL CONTENT: text, prices, events, products, gallery  ← edit this
├── js/main.js          builds the page from site-data.js (don't touch)
└── images/             put photos here
    ├── upi-qr.png      your UPI QR code
    └── gallery/        gallery photos
```

**Everything you'll want to change lives in `js/site-data.js`.** Open it in any text editor
(VS Code or Notepad), edit, save, refresh the browser.

## Common edits

| Task | What to do in `site-data.js` |
|---|---|
| Change membership price | `membership.price: 1299` → new number |
| Add an event | Copy one `{ ... },` block inside `events: [ ]`, paste, edit |
| Remove an event | Delete its `{ ... },` block (past events hide automatically anyway) |
| Few seats left / full | `seatsLeft: 3` shows an "Only 3 left" tag; `seatsLeft: 0` shows "Sold Out" |
| Member price on an event | `memberPrice: 599` |
| Add a kit | Copy a block inside `products: [ ]` |
| "Bestseller" style tag | `badge: "Bestseller"` (or `""` for none) |
| Sold out kit | `soldOut: true` |
| Add photos | Put photo in `images/gallery/`, then add `{ type: "image", src: "images/gallery/name.jpg", caption: "..." },` to `gallery` |
| Add a YouTube video | `{ type: "youtube", id: "VIDEO_ID", caption: "..." },` |
| Add kit/event photo | Put it in `images/`, set `image: "images/name.jpg"` (square photos work best for kits) |
| Big homepage photo | `hero.image: "images/hero.jpg"` (wide, subject on the right; text sits on the left) |
| FAQ questions | Edit the `faq` list |
| Brand colours | Top of `css/style.css` (`--pink`, `--yellow`, `--berry`, `--peach`) |
| Logo | Replace `images/logo.png` (transparent PNG) |

Brand note: the pink + butter-yellow stripes are used only in the header, the events panel and the
top edge of the payment pop-up, so they stay recognisable without taking over the page.

Tips: keep the quotes and commas; compress photos before uploading (e.g. squoosh.app, under ~300 KB each).
If the page goes blank after an edit, a comma or quote is probably missing — press F12 → Console to see the line.

## Receiving payments

The site supports two methods; you can mix them per item.

### Option A — UPI direct (free, works today)
1. Set `payments.upiId` to the club's UPI ID.
2. Save the UPI QR (from GPay/PhonePe/Paytm Business) as `images/upi-qr.png`.
3. Set `contact.whatsapp` (e.g. `919876543210`).

Customer flow: click Buy/Register → enter name & phone → scan QR / open UPI app → "Confirm on WhatsApp"
sends you a pre-filled message with their details. You verify payment in your bank app.
No fees, but confirmation is manual.

### Option B — Razorpay (automatic, recommended once volume grows)
1. Sign up at razorpay.com and complete KYC (PAN, bank account) — money settles to your bank in ~T+2 days.
2. Create a **Payment Page** (Dashboard → Payment Pages) for each item: membership, each event, each product.
   Add custom fields (Name, Phone, Email) so registration details are captured.
3. Copy the page URL and paste it into that item's `payLink: ""`.

With a `payLink` set, the button goes straight to Razorpay. Customers get automatic receipts;
you see every payment, registration list and export (Excel) in the Razorpay dashboard.
Fees are about 2% per transaction. For the membership you can also use Razorpay Subscriptions for yearly auto-renewal.

## Policy pages (needed for Razorpay activation)

`terms.html`, `privacy-policy.html`, `refund-policy.html` and `shipping-policy.html` are linked in the
footer. They are plain HTML on purpose: Razorpay's reviewers and crawler read them directly.

Before launch, open each one and replace every **yellow-highlighted** placeholder: legal business name,
registered address, court city, grievance officer name, shipping charges and contact details.
(In the file, these sit inside `<span class="fill">…</span>`. Once replaced, you can remove the span.)
Also check that the rules match how the club actually works: the 72-hour event cancellation window,
the 7-day membership cooling-off period, the 48-hour damaged-kit claim window and the delivery times.
When you submit to Razorpay, give the URLs of these four pages, plus `index.html#contact` for "Contact Us".

These are sensible templates, not legal advice. Have a CA or lawyer look over them if you can.

## Putting it online (free)

Any static host works. Easiest options:
- **Netlify Drop** (app.netlify.com/drop): drag the `gem-art-club` folder in. To update, drag again.
- **GitHub Pages** or **Cloudflare Pages**: connect a repository; every saved change goes live.

Buy a domain (e.g. gemartclub.in, ~₹500–900/yr) and connect it in the host's settings.

## Updating later (adding pictures after a few months)

1. Add photos to `images/gallery/`.
2. Add their entries to `gallery` in `site-data.js`; replace `image: ""` on events/products.
3. Re-upload the folder (or push to GitHub). Done — no code changes needed.
