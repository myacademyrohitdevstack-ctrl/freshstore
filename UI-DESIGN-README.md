# 🎨 FreshCart – Page-by-Page UI/UX Design Guide

> Use this together with the main `README.md`. The main README says **what to build**. This file says **how every page must look, feel and move**.
> Paste both into your AI coding tool and say: **"Follow README.md for structure and UI-DESIGN-README.md for the exact look and feel of every page."**

---

## 🧠 Your Role

You are a **senior UI/UX designer with 12+ years of experience** designing award-level grocery and e-commerce apps, and also a **senior front-end engineer** who can build exactly what you design using **Next.js (JavaScript), Tailwind CSS and Framer Motion**.

Design with the taste of a team that ships apps like **Blinkit, Zepto, Swiggy Instamart, Apple, Airbnb and Linear**: clean, confident, spacious, fast and delightful. The result must look like a **funded startup product**, not a college project or a template.

---

## 🌟 Design Vision

**One sentence:** *"A fresh, light, friendly neighborhood grocery store that feels as smooth as a premium app."*

### The feeling we want
- **Fresh**: like walking into a bright morning market
- **Trustworthy**: clean layout, clear prices, no clutter
- **Effortless**: add to cart in one tap, reorder in one tap
- **Alive**: every screen has gentle, purposeful motion
- **Local and warm**: friendly microcopy, not corporate language

### The feeling we must avoid
- Dark, heavy or gloomy screens (**no dark backgrounds, no black sections**)
- Cluttered screens with too many colors, borders and boxes
- Bootstrap-looking default components
- Slow, bouncy, childish or distracting animation
- Stock-photo-heavy layouts that hide the products

---

## 🎨 Visual Language

### Color usage (light theme only)

| Token | Hex | Where to use it |
|---|---|---|
| `primary` | `#22A559` | Brand, primary buttons, active states, success |
| `primary-dark` | `#1B8A4A` | Button hover/pressed, links |
| `primary-soft` | `#E8F7EE` | Section backgrounds, chips, icon circles |
| `accent` | `#FF8A3D` | Offers, discount tags, key CTAs like "Place order" |
| `accent-soft` | `#FFF1E6` | Offer banners, highlights |
| `sun` | `#FFC83D` | Ratings, badges, small sparkles |
| `bg` | `#FAFAF5` | Page background (warm off-white) |
| `card` | `#FFFFFF` | Cards, sheets, inputs |
| `line` | `#E5EDE8` | Borders and dividers |
| `ink` | `#1F2D26` | Headings |
| `muted` | `#5B6B63` | Body text and captions |
| `danger` | `#E5484D` | Errors, cancel |

**The 60-30-10 rule:** 60% off-white and white, 30% mint and green, 10% orange and yellow accents.

### Typography
- **Headings:** Poppins, 600–700, tight tracking (`-0.01em`)
- **Body:** Inter, 400–500
- **Scale (mobile → desktop):** Hero `32 → 56px` · H1 `26 → 40px` · H2 `20 → 28px` · Body `15 → 16px` · Caption `12 → 13px`
- **Prices:** Poppins 600, large, with the old price struck through in `muted` and a small orange discount pill

### Shape, depth and spacing
- **Radius:** cards `24px`, buttons and chips `999px`, inputs `16px`, images `20px`
- **Shadows:** soft and green-tinted. Card: `0 4px 24px rgba(34,165,89,0.08)`. Hover: `0 12px 32px rgba(34,165,89,0.16)`
- **Spacing:** 8px grid. Mobile page padding `16px`, desktop container `max-w-7xl`, section gaps `48–80px`
- **Borders:** 1px `line` only where needed. Prefer shadow and space over borders
- **Glass effect:** navbar and bottom nav use `bg-white/80 backdrop-blur-xl` with a hairline bottom/top border

### Imagery and icons
- Product images on **transparent or white backgrounds**, centered, with a soft circular mint blob behind them
- Icons: **lucide-react**, stroke width 1.75, rounded
- Illustrations (empty states, success, 404): friendly flat SVGs using the palette, with small floating motion
- Decorative floating elements (leaves, tomatoes, lemons) are allowed in heroes only, subtle, never blocking content

### Global motion principles
- Durations `0.2–0.6s`, easing `[0.22, 1, 0.36, 1]`, springs for taps and steppers
- **Enter with intent:** fade + 16px upward slide, staggered by `0.06s`
- **Every tap gives feedback:** `whileTap={{ scale: 0.96 }}`
- **Scroll reveals:** `whileInView`, `once: true`, `viewport margin -80px`
- **Shared layout animations** (`layoutId`) for active tabs, chips and the cart badge
- Respect `prefers-reduced-motion` by turning off movement and keeping fades
- All variants live in `/lib/animations.js`

---

## 🧭 Global Layout Pieces

### Top Navbar (desktop and tablet)
- **Look:** white glass bar, 72px tall, subtle bottom hairline. Left: leaf-shaped logo + "FreshCart" in Poppins bold with green leaf accent. Center: wide rounded search bar with a search icon and rotating placeholder ("Search for milk…", "Search for atta…"). Right: pincode pill (map pin + "Mohali 160055 ▾"), Login/Account, and cart button.
- **Feel:** light and airy. On scroll down it shrinks to 60px and gains a soft shadow.
- **Motion:** slides down on load, search bar widens slightly on focus with a green ring, cart button shows a badge that pops with a spring when items are added.
- **Categories row** below the navbar: horizontal pill menu. Hover opens a **mega menu** with category columns and small icons, fading in with a slight scale.

### Mobile Top Bar
- Compact: logo left, **delivery location pill** center-left ("Delivering to 160055 ▾"), notification or profile icon right.
- Below it, a **sticky search bar** with soft mint fill and rounded-full shape. When the user scrolls down, the greeting collapses and only the search stays.

### Bottom Navigation (mobile only)
- **Look:** floating white glass bar with rounded top corners, 5 items: Home, Categories, Cart (center, raised), Orders, Account.
- **Active state:** green icon plus label, with a **mint pill that glides between tabs** using `layoutId`.
- **Cart tab:** slightly raised green circle with a white icon and a live item-count badge. When an item is added, it bounces and a tiny "+1" floats up.
- Respect iOS safe-area padding.

### Footer
- Soft mint background (not dark). Four columns on desktop (About, Shop, Help, Contact), accordion on mobile.
- Includes store address, phone, WhatsApp link, timings, payment icons, and a friendly line: *"Fresh groceries, delivered with care."*
- Motion: columns fade up on scroll.

### Toasts
- Slide in from the top on mobile and bottom-right on desktop. White card, colored left icon, 3-second auto-dismiss with a thin progress line. Example: *"Added to cart · View cart"*.

### Skeleton Loaders
- Mint-tinted shimmer blocks matching the exact layout of cards and rows. No spinners on page loads.

---

## 📄 Customer Pages

### 1. Home `/`

**First impression:** bright, fresh and appetizing. The user should instantly see the delivery area, current offers and categories.

**Mobile layout (top to bottom):**
1. **Pincode strip:** mint bar, *"📍 Check delivery in your area"* with a small input and "Check" button. After checking, it animates into a green *"Great! We deliver to 160055 🎉"* state.
2. **Hero banner carousel:** rounded 24px card with soft gradient (mint → white or peach → white), big headline ("Fresh groceries in 30 minutes"), subline, orange CTA "Shop now", and floating fruit/veg images. Swipeable, with dot indicators that stretch for the active slide.
3. **Category grid:** 4-column grid of round icon tiles with pastel backgrounds (each category gets its own soft tint) and label below. Staggered pop-in.
4. **Offer strip:** horizontal scroll of small coupon cards (peach background, dashed border, "Use FRESH50").
5. **Best Sellers:** section title with "See all →" and a horizontal snap-scroll row of product cards.
6. **Fresh Arrivals:** 2-column grid of product cards.
7. **Deals of the Day:** peach section with a **live countdown** and discounted products.
8. **Buy Again** (logged in only): compact horizontal row.
9. **Why FreshCart:** 4 trust tiles (Fresh quality, Fast delivery, Easy returns, Secure payment) with animated icons.
10. **App-style promo / WhatsApp order banner.**

**Desktop layout:** same order, but hero is a 2-column split (text left, large floating produce image right), category grid is a single row of 8–10 tiles, and product rows show 5 cards with arrow controls.

**Motion:**
- Hero headline reveals word by word; produce images float with a slow sine movement (±8px).
- Section headings slide in; product cards stagger as they enter the viewport.
- Category tiles lift on hover with a pastel glow.

---

### 2. Product Listing `/products` and `/category/[slug]`

**Look:** clean marketplace feel. A slim category header with an icon, name, and product count on a soft tinted background.

**Mobile:**
- Sticky row under the header: **horizontal category chips** (active one is a filled green pill that glides with `layoutId`) plus a **Filter** and **Sort** button.
- 2-column product grid with 12px gaps.
- Filters open as a **bottom sheet** with drag handle: category, price range slider (green track), availability toggle, brand. A sticky "Show 24 items" button at the bottom.

**Desktop:**
- Left sticky sidebar with filters in white cards, right side product grid (4 columns), top bar with result count and sort dropdown.

**Feel:** fast and responsive. When filters change, the grid cross-fades and cards re-stagger with `AnimatePresence` and `layout`.

**States:** shimmer skeleton grid while loading. Empty state with a friendly illustration, *"No items found. Try another filter"*, and a "Clear filters" button.

---

### 3. Product Card (used everywhere)

**Anatomy:**
- White card, 24px radius, soft shadow, 12px padding
- Image area: square, mint blob behind the product, subtle zoom on hover
- **Discount tag** top-left: orange pill, white bold text (e.g. "20% OFF")
- **Wishlist heart** top-right: ghost circle; on tap it fills red with a pop animation
- Name: 2-line clamp, `ink`, 14–15px medium
- Unit chip: small grey pill (e.g. "500 g ▾")
- Price: bold current price, struck-through old price in `muted`
- **Add button:** outlined green pill "Add +" at the bottom right

**Add-to-cart behavior (the signature interaction):**
1. Tap **Add** → the pill springs wider and morphs into a **`−  1  +` stepper** with a solid green fill.
2. The number flips with a slide-up animation when it changes.
3. A small product thumbnail **flies to the cart icon** in an arc and the cart badge pops.
4. Reducing to 0 morphs the stepper back to "Add".

**Hover (desktop):** card lifts 4px, shadow deepens, image scales to 1.06.
**Out of stock:** image desaturated, grey "Notify me" button, "Out of stock" label.

---

### 4. Search `/search`

**Look:** full-screen takeover on mobile with a big rounded search input at the top, auto-focused, green caret.

**Content before typing:** *Recent searches* (removable chips), *Trending now* (chips with a small flame icon), *Browse categories* grid.
**While typing:** live suggestions list with product thumbnail, name, category, and price, appearing with a quick stagger. Matching text is highlighted in green.
**Results:** same product grid as listing.
**Empty state:** floating magnifier illustration with *"We couldn't find that. Want to request it?"* and a WhatsApp button.

---

### 5. Product Detail `/product/[slug]`

**Mobile layout:**
1. **Image gallery:** full-width swipeable carousel on a mint gradient background, rounded bottom corners, dots indicator, back and heart buttons floating as glass circles.
2. **Info sheet** that overlaps the image slightly (rounded top 28px, white): name, rating stars (yellow) with count, unit selector chips (500g, 1kg, 2kg) with an animated active pill, price block with discount, delivery time badge (⚡ "Delivery in 30 mins").
3. **Highlights:** icon row (Fresh, Quality checked, Easy return).
4. **Description** in an expandable accordion, with nutrition and storage tabs that slide.
5. **Similar products** horizontal row.
6. **Sticky bottom bar:** price on the left and a large green **Add to cart** button on the right that morphs into a stepper, plus a floating "View cart" bar after adding.

**Desktop:** two columns. Left: big image with thumbnail strip and hover zoom. Right: sticky info panel. Similar products below.

**Motion:** the image fades and scales in; the info sheet slides up; tab content cross-fades.

---

### 6. Cart (drawer / bottom sheet and `/cart`)

**Mobile:** a **bottom sheet** that springs up to 85% height with a drag handle and dimmed blurred backdrop. Desktop: a **right-side drawer**, 440px wide.

**Content:**
1. **Header:** "My Cart" with item count pill and a close button.
2. **Free delivery progress bar:** green gradient bar that fills smoothly, with text *"Add ₹120 more for FREE delivery 🚚"*. At 100% it turns into a confetti burst and *"You unlocked free delivery 🎉"*.
3. **Item rows:** thumbnail, name, unit, price, and the same `− 1 +` stepper. **Swipe left to delete** on mobile. Rows animate out with a height collapse.
4. **Coupon input:** dashed peach box with "Apply coupon" and a success tick animation.
5. **Bill summary card:** item total, delivery fee, discount (green), **total** in bold. Numbers count up/down when quantities change.
6. **Sticky footer:** large orange **"Proceed to checkout · ₹ 540"** button with a subtle shine sweep.

**Empty state:** floating basket illustration, *"Your cart is feeling light"*, and a green "Start shopping" button.

---

### 7. Checkout `/checkout`

**Look:** calm, focused and distraction-free. The navbar is simplified to the logo and a lock icon ("Secure checkout").

**Layout:**
- **Animated step indicator** at the top: Address → Slot → Payment → Review. Circles fill with green and a line draws between steps.
- Each step is a white card that **slides horizontally** into place.
- **Address step:** saved address cards (radio-card style with green border when selected), "+ Add new address" opens a bottom sheet form with floating labels.
- **Delivery slot step:** horizontal day chips (Today, Tomorrow) and a grid of time-slot pills; selected slot gets a green fill.
- **Payment step:** radio cards for Cash on delivery and UPI on delivery (Razorpay shown later as "Coming soon"), each with an icon and short description.
- **Review step:** compact order summary with edit links.
- **Mobile:** sticky bottom bar with total and "Next / Place order". **Desktop:** order summary sits in a sticky right column.

**Feel:** reassuring. Inputs have green focus rings, inline validation shows soft red text with a small shake animation, and success states show tick animations.

---

### 8. Order Success `/order-success/[id]`

**Look:** celebratory but clean, on a mint-to-white gradient.
- **Animated green checkmark:** a circle that draws itself, then the tick strokes in, followed by a light confetti burst of leaf and dot shapes.
- Headline *"Order placed! 🎉"*, order ID chip, estimated delivery time.
- A compact summary card: items, address, payment method, total.
- Buttons: orange **"Track order"** and ghost **"Continue shopping"**.

**Motion:** sequenced, with the circle first, then the tick, confetti, text and card staggered. Keep the entire sequence under 1.5 seconds.

---

### 9. Order Tracking `/orders/[id]`

**This page is the client's top priority. It must feel like Swiggy Instamart tracking, but lighter.**

**Layout:**
1. **Header card** (mint gradient): big status text (*"Your order is being packed"*), ETA ("Arriving by 6:30 PM"), order ID.
2. **Animated progress timeline:** vertical on mobile, horizontal on desktop with 5 steps: **Placed → Confirmed → Packed → Out for delivery → Delivered**.
   - Completed steps: solid green circle with a white tick and a filled green line.
   - **Current step:** green circle with a soft **pulsing ring**.
   - Upcoming steps: grey outline circle and a dashed line.
   - Each step shows a time stamp and one short line (*"We've started packing your items"*).
3. **Delivery progress bar** with a small scooter icon that glides along the line when the order is out for delivery.
4. **Delivery partner card** (shown from "Out for delivery"): avatar, name, call button.
5. **Order items list** (collapsible), **bill summary**, **delivery address**.
6. **Help card:** "Need help?" with call and WhatsApp buttons. A "Cancel order" text button appears only before packing.

**Motion:** on load the line fills step by step (0.3s each). When status changes, the new step pops with a spring and a toast appears. Delivered state triggers a small confetti and a "Rate your order" card slides up.

---

### 10. My Orders `/orders`

**Look:** a clean vertical list of order cards.
- Each card: order ID, date, **status badge** (soft colored pill: blue "Confirmed", orange "Out for delivery", green "Delivered", red "Cancelled"), stack of up to 3 product thumbnails with "+2", total price.
- Buttons: **"Track"** (green outline) and **"Order again"** (green solid).
- **Filter tabs** at the top: All, Active, Delivered, Cancelled, with a gliding underline.

**Motion:** cards stagger in. Tapping **Order again** adds all items to the cart, the cart badge pops, and a toast shows *"6 items added to your cart"*.
**Empty state:** illustration of an empty bag, *"No orders yet. Your first order is just a tap away."*

---

### 11. Login & Signup `/login`, `/signup`

**Mobile:** a top illustration area with a mint gradient and floating produce, and a **white sheet with rounded top corners** holding the form.
**Desktop:** a split screen with a large illustrated mint panel on the left (tagline and floating produce) and a centered form card on the right.

**Form feel:**
- Floating-label inputs with 16px radius and green focus ring
- Password show/hide eye toggle with a smooth icon swap
- A big green primary button with a loading spinner state
- Toggle between **Login** and **Signup** with a sliding segmented control
- Two **demo buttons** (*"Login as Customer"*, *"Login as Admin"*) shown in a dashed mint box, clearly marked as demo mode
- Inline validation with soft red messages and a gentle shake

**Motion:** form fields stagger in; switching between login and signup cross-slides the form.

---

### 12. Account `/account`

**Mobile:** a profile header card (avatar with initials on a mint circle, name, phone) followed by a **list of tappable rows** with icons and chevrons: My Orders, Saved Addresses, Wishlist, Help & Support, About, Logout. Rows slide in with stagger and press with a soft background flash.
**Desktop:** a left sidebar menu and right content panel.

**Sub-sections:**
- **Profile:** editable form with a save button that morphs into a green tick on success.
- **Addresses:** cards with Home/Work/Other tags; add, edit, delete with a confirm modal; set-default toggle.
- **Wishlist:** product grid with a remove-heart animation.

---

### 13. Static Pages

- **About:** story hero with a store photo placeholder, values in icon cards, team or owner note, a counter strip (happy customers, products, years) with count-up animation.
- **Contact:** two columns on desktop. Left has the form with floating labels. Right has map placeholder, phone, WhatsApp, address, timings. Success state shows an animated paper-plane.
- **FAQ:** accordion with smooth height animation and a rotating plus icon, search box at the top.
- **Privacy and Terms:** readable single-column layout, `max-w-3xl`, comfortable line height, sticky table of contents on desktop.
- **404:** big friendly illustration (a basket with a shrugging vegetable), *"Oops, this aisle is empty"*, and a green "Back to home" button. Elements float gently.

---

## 🛠️ Admin Pages

**Admin look:** same brand but more **calm, data-focused and professional**. Use `bg` background, white cards, mint accents and generous whitespace. No dark sidebar. Use a **white sidebar with a mint active pill**.

### Admin Layout
- **Desktop:** 260px white sidebar (logo, nav with icons: Dashboard, Orders, Products, Categories, Customers, Settings), top bar with search, notifications bell with badge, and profile menu.
- **Mobile:** top bar with a hamburger that opens a **slide-in drawer**, plus a **bottom tab bar** for Dashboard, Orders, Products, More.
- Page transitions are a quick fade and slide.

### A1. Dashboard `/admin`
1. **Greeting:** *"Good morning, Admin 👋"* with today's date.
2. **Stat cards** (4 on desktop, 2×2 on mobile): Today's Orders, Revenue, Pending Orders, Low Stock. Each has a pastel icon circle, a **count-up number**, and a small green or red trend chip.
3. **Sales chart:** smooth area or line chart in green with a soft gradient fill, with a 7-day / 30-day toggle that animates the line drawing.
4. **Recent orders** table with status badges, and a **low stock** list with a tiny progress bar per item.
5. **Quick actions:** Add product, View pending orders.

### A2. Orders `/admin/orders`
- **Top:** search, status filter tabs with counts (All, New, Confirmed, Packed, Out for delivery, Delivered, Cancelled), and a date filter.
- **Table (desktop):** order ID, customer, items, total, payment, status badge, time, action. Rows fade in with stagger and highlight on hover.
- **Cards (mobile):** each row becomes a card with the same info.
- **Order detail (slide-over panel or page):** customer info, items, address, bill, a **status stepper** with one big button, **"Mark as Confirmed / Packed / Out for delivery / Delivered"**, plus a dropdown to cancel. When the status changes the badge color transitions and a toast appears.
- New orders show a small pulsing green dot.

### A3. Products `/admin/products`
- **Toolbar:** search, category filter, stock filter, and a green **"+ Add product"** button.
- **Table/cards:** thumbnail, name, category, price, stock with a colored dot (green in stock, orange low, red out), an **inline stock editor** and an active toggle switch with a smooth knob animation.
- **Add/Edit form** (full page or large modal): two-column on desktop. Left: name, category, unit options, price, discount, stock, description. Right: **drag-and-drop image uploader** with preview thumbnails and a **live product-card preview** that updates as you type.
- Delete uses a confirm modal with a soft red button.

### A4. Categories `/admin/categories`
- Grid of category cards with icon, name, and product count. **Drag to reorder** with a lift effect. Add/edit in a small modal with an icon/color picker.

### A5. Customers `/admin/customers`
- Searchable list with avatar initials, name, phone, orders count, total spent, and last order. Clicking opens a side panel with order history.

### A6. Settings `/admin/settings`
- Tabbed or sectioned cards: Store info, **Delivery pincodes** (tag-input chips that pop in), delivery fee and free delivery limit (sliders or inputs), store timings, and a sticky **Save** bar that slides up when changes are detected.

---

## 🧩 Microcopy and Tone
- Friendly, short and local: *"Fresh picks for you"*, *"Your cart is feeling light"*, *"Packing your order with care"*.
- Use emojis **sparingly** (one per headline at most).
- Currency is always **₹**. Show prices as `₹120`, not `Rs.` or `INR`.
- Error messages are kind and helpful: *"That pincode isn't in our delivery area yet."*

---

## 📐 Responsive Breakpoint Behavior

| Screen | Behavior |
|---|---|
| **360–639px** | Bottom nav, 2-col grids, bottom sheets, full-width buttons, stacked layouts |
| **640–1023px** | 3-col grids, side-by-side cards where it fits, bottom nav still visible |
| **1024–1279px** | Top navbar, sidebars appear, drawers on the right, 4-col grids |
| **1280px+** | `max-w-7xl` centered container, 5-col grids, hero split layouts, hover effects fully on |

**Rules:** no horizontal scroll, tap targets at least 44px, images always `next/image` with set sizes, text never smaller than 12px, and use `dvh` units with safe-area padding.

---

## ♿ Accessibility and Performance
- AA color contrast on every text and background pair (check white text on orange and green buttons)
- Visible focus rings (`ring-2 ring-primary/40`), full keyboard navigation, aria labels on icon buttons
- Semantic HTML (`nav`, `main`, `section`, `button`), alt text on every image
- Lazy load below-the-fold images, preload the hero, no layout shift
- Animate only `transform` and `opacity` for 60fps
- Reduced-motion support everywhere

---

## ✅ Design QA Checklist (check before showing the client)

- [ ] Every page has a light, fresh look with **no dark backgrounds**
- [ ] Only 3 main colors visible per screen (green, orange, neutrals)
- [ ] Every page animates in, every tap gives feedback
- [ ] Add-to-cart stepper, cart badge, free-delivery bar and order timeline work smoothly
- [ ] Every list has a **skeleton, empty state and error state**
- [ ] Checked at **360, 390, 768, 1024 and 1440px**
- [ ] Spacing consistent on the 8px grid, radius consistent, shadows consistent
- [ ] Typography hierarchy is clear: you can tell what matters on each screen within 2 seconds
- [ ] Lighthouse: Performance 90+, Accessibility 95+
- [ ] It looks like a **real startup product**, not a template

---

## ▶️ Build Order

1. Design tokens, fonts, animation variants, and base UI components (Button, Chip, Badge, Skeleton, Toast)
2. Navbar, Bottom Nav, Footer
3. **Home page → Product card → Add-to-cart stepper → Cart drawer**
4. Listing, Search, Product detail
5. Checkout, Order success, **Order tracking**, My orders
6. Login, Signup, Account, Static pages, 404
7. Admin layout → Dashboard → Orders → Products → Categories → Customers → Settings
8. Polish pass: animation timing, spacing, empty states, responsive QA

Remember: **light colors, mobile first, premium feel, every page animated.**
