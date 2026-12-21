# VAPOR SPOT — Website

Responsive static storefront built with HTML5, CSS3 and vanilla JavaScript.

## Files
- `index.html` — page structure and photo URL fields
- `css/style.css` — styling and hero/feature background photo slots
- `js/script.js` — navigation, animations, gallery, lightbox and interactions
- `assets/images/` — optional folder for your own local photos

## Add your own photos

All sample/Unsplash photo links have been removed. The image areas are intentionally blank until you add your own image links.

### 1. Category cards, lookbook gallery and store photo
Open `index.html` and find `data-photo=""`. Paste your image URL between the quotation marks.

Example:
```html
<img data-photo="https://your-website.com/images/my-photo.jpg" alt="Description">
```

For lookbook gallery images, also fill in `data-full=""` with the larger image URL:
```html
<button class="gallery-item" data-full="https://your-website.com/images/photo-large.jpg">
  <img data-photo="https://your-website.com/images/photo.jpg" alt="Description">
</button>
```

### 2. Hero and featured editorial backgrounds
Open `css/style.css` and find `.hero-bg` and `.manifesto-image`. Add your image as a CSS background, for example:
```css
.hero-bg {
  background: url('../assets/images/hero.jpg') center 38% / cover;
}
.manifesto-image {
  background: url('../assets/images/featured.jpg') center 35% / cover;
}
```

You can also upload your images into `assets/images/` and use those local paths.

## Run and deploy
Open `index.html` in a browser or upload the complete folder contents to your hosting provider's `public_html` folder. No build step or package installation is required.

## Before publishing
- Confirm the Google Maps pin is accurate.
- Confirm the full daily operating schedule. The page only displays the supplied “open until 9:00 PM” note and asks visitors to confirm today's hours.
- Add real product names, prices and availability only when provided by the shop.

The site does not invent inventory, product prices or stock availability. It respects `prefers-reduced-motion`.


## Supplied store photos
The photos from the uploaded `pictures` folder are now included and connected to the website.
- Category cards, lookbook gallery, and store/about image use local files in `pictures/`.
- The hero and editorial background photos are set in `css/style.css`.
- Keep the `pictures/` folder beside `index.html` when uploading the website. Do not move or rename individual photo files unless you also update their paths.

## Photo selection update
All website photo placements use selected images from the supplied `pictures/` folder. The hero uses a wide store-interior photo; category cards use matching clothing, graphic tops, caps, and footwear photos; the lookbook gallery uses a varied mix of product and store photos; and the about section uses a store-interior photo. The supplied Vapor Spot logo is also used as the browser tab icon. Keep the `pictures/` folder beside `index.html`.


## Order page
A separate `order.html` page is included and linked from the homepage navigation and hero.
- Clothing sizes: XS, S, M, L, XL, XXL
- Slipper sizes: 37–45
- Cap sizes: S, M, L, XL
- The form prepares an order request that the customer can copy and paste into a message to the Vapor Spot Facebook page.
- Orders are requests only. Vapor Spot must confirm stock, price, and pickup/delivery arrangements.


## Latest order form update
- Added **Denim Jorts** as an order category with sizes **S, M, L, XL**.
- The order page now loads every product photo in `pictures/` into the design selector. The Vapor Spot logo image is excluded.
- Select a design photo, choose the item category (including Denim Jorts), then select the size and prepare the order request.

- The Choose a product section now has a product-type dropdown: Shirt, Caps, Slippers, and Jorts. The selected type controls the size options.

## Order page upgrade
- Quick size guide now includes Jorts (S–XL).
- Product type dropdown (or the filter chips) sorts the design photos by Shirt, Caps, Slippers or Jorts.
- Every design has a real name instead of "Design 01"; picking a photo auto-selects its product type and shows a preview.
- Add several items to one order, remove items, and the details are remembered for next time.
- Store-interior photos are not listed as products (edit the `catalog` list in `js/order.js` to change this).
- Prices: shirts, caps and slippers ₱350; jorts ₱499. A running total is shown and sent with the order.
- Choosing "Ask about delivery" reveals required address fields (street, barangay, town, province, landmark).


## Admin dashboard + live Supabase catalog (new)

The project now includes `admin.html` and a Supabase-backed admin/store integration.

### Required one-time backend setup
1. Create or choose the Supabase project that will be shared by the public website and admin.
2. In Supabase SQL Editor, run the complete `supabase-schema.sql` script.
3. In Supabase Authentication, create the administrator account (email + password).
4. Copy that account's UUID from Authentication > Users, then run:
   ```sql
   insert into public.admin_users(user_id) values ('YOUR_AUTH_USER_UUID');
   ```
5. Open `supabase-config.js` and set the Supabase Project URL and anon/publishable key. Do not use the service-role key in browser code.
6. Deploy the complete project folder to Vercel. Keep the `pictures/`, `admin/`, `js/`, and `css/` folders beside the HTML files.

### Admin access
Open `/admin.html`. Only users listed in `public.admin_users` can access the management screens. Product writes and photo uploads are protected by Row Level Security. The public website uses the same project and loads only published, available products. Images are uploaded to the persistent public `product-images` Storage bucket. Product rows, images, and variants are shared; there is no second product database.

### Live features
- Create, edit, publish, unpublish, and delete products.
- Multiple JPG/JPEG, PNG, and WEBP photos per product, with a selectable main photo.
- Product category, price, description, publishing status, availability, SKU, and per-variation stock.
- Dashboard product/order statistics, product filters, order list, customer summary, and order status changes.
- Public homepage live catalog and public order-page product picker use the database catalog.
- New public orders and line items are saved to Supabase and appear in admin order management.
- Realtime catalog refresh on the homepage when products or product photos change.

### Important notes
- The uploaded original website did not contain a database, server API, or authentication provider. Supabase must be configured once before live features work; this archive cannot connect to an unknown existing database automatically.
- Public order submission currently accepts customer order requests without a payment gateway or stock reservation/checkout transaction. Confirm stock and payment with the customer before fulfilling.
- The admin uses the Supabase anon key in the browser and relies on the included RLS policies. Never expose the Supabase service-role key.
- If you already have an existing Supabase project with custom tables or policies, do not blindly run the schema over it. Review and adapt the SQL to your existing schema first.
