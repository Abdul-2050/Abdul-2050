# LuxeCommerce – Headless WooCommerce Front-End

Ultra-modern Next.js 14 storefront designed for WooCommerce REST + Store APIs. Built for speed, SEO, and cinematic UX with Tailwind, styled-components, Framer Motion, and full WooCommerce coverage (products, categories, cart, checkout, auth, orders).

## Highlights
- **Next.js 14 App Router** with SSR metadata + `next/font` typography (Montserrat / Open Sans)
- **Tailwind CSS + styled-components** for rapid theming, dark mode, and custom motion flourishes
- **Framer Motion** transitions, hero slider, quick-view modals, animated cart + checkout feedback
- **React Contexts** for cart + user (JWT) state, persisted locally and wired to WooCommerce Store API
- **WooCommerce services** encapsulating endpoints: products, categories, cart, checkout, auth, orders
- **SEO-ready** head tags, Open Graph data, structured layout, responsive + mobile-first patterns

## Getting Started
```bash
# install deps
npm install

# copy environment variables
cp .env.example .env.local
# edit .env.local with your store URL + API keys

# dev server
npm run dev

# production build
npm run build && npm run start
```

### Required WooCommerce configuration
1. Generate REST API keys (`consumer_key`, `consumer_secret`) with read/write scope.
2. Install **WooCommerce Store API** (WordPress 7.1+) and **JWT Authentication for WP REST API** plugin if you plan to use login/register endpoints.
3. If cart endpoints require nonce/auth, expose `/wc/store/v1/cart/*` endpoints via HTTPS.
4. Update `.env.local`:
   ```env
   NEXT_PUBLIC_WC_BASE_URL=https://yourstore.com
   NEXT_PUBLIC_WC_CONSUMER_KEY=ck_...
   NEXT_PUBLIC_WC_CONSUMER_SECRET=cs_...
   NEXT_PUBLIC_WP_MEDIA_DOMAIN=yourstore.com
   ```

### Key API flows (see `services/api.ts` for full examples)
- **Products:** `WooCommerceAPI.getProducts({ per_page, category, orderby, order })`
- **Categories:** `WooCommerceAPI.getCategories()`
- **Live search:** `WooCommerceAPI.searchProducts(term)` powering the header suggestions
- **Cart:** `getCart`, `addToCart({ id, quantity, variation_id })`, `updateCartItem(key, quantity)`, `removeCartItem(key)` via `/wc/store/v1/`
- **Checkout:** `createOrder(payload)` hitting `/wc/v3/orders`
- **Auth:** `login(username, password)` via `/jwt-auth/v1/token`, `register(customerPayload)`, `getOrders(customerId)`

## Project Structure
```
app/
  layout.tsx           # global layout, fonts, providers
  page.tsx             # home (hero, featured, categories, showcase)
  products/...         # listing + detail pages with filters + galleries
  cart/, checkout/     # cart + checkout flows
  account/...          # auth + order history via WooCommerce
components/
  layout/              # Header, Footer, theme toggle, etc.
  home/, product/, cart/, ui/  # modular sections + widgets
contexts/              # Cart + User contexts (React Context API)
services/api.ts        # Axios instance + WooCommerce endpoint helpers
providers/AppProviders # Theme + context wrappers + Framer Motion
utils/format.ts        # currency + text helpers
```

## Deployment Notes
- Works on **Vercel/Netlify/Hostinger** – just configure environment variables in hosting dashboard
- `next.config.mjs` enables styled-components SWC transform + remote image domains (update `NEXT_PUBLIC_WP_MEDIA_DOMAIN` for your CDN)
- Tailwind + PostCSS config included; run `npm run lint` / `npm run build` for CI checks
- For production carts, ensure HTTPS + same-origin cookies if your WooCommerce instance enforces auth tokens

## Customization Checklist
- Replace placeholder media (Unsplash/video) inside `components/home` with brand assets in `public/`
- Update navigation links + footer content as needed
- Extend `WooCommerceAPI` for coupons, wishlists, subscriptions, etc.
- Hook analytics/telemetry inside `AppProviders`

Enjoy your new headless WooCommerce experience! ✨
