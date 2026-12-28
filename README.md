# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Productized services checkout

`/services` sells fixed-scope packs in INR. Checkout uses public environment variables only. Do not put Razorpay secret keys in this frontend.

Copy `.env.example` to `.env.local` and set:

- `VITE_RAZORPAY_KEY_ID` — Razorpay publishable key for Checkout
- `VITE_RAZORPAY_LINK_SEO_AUDIT`
- `VITE_RAZORPAY_LINK_SEO_BLOG_SOCIAL`
- `VITE_RAZORPAY_LINK_AD_TEARDOWN`
- `VITE_RAZORPAY_LINK_AD_TEARDOWN_MONTHLY`
- `VITE_RAZORPAY_LINK_SEO_MONITORING`

Payment Links are preferred in production because creating a Razorpay Order requires the secret key on a server. If a pack Payment Link is set, the intake form opens that link. If only `VITE_RAZORPAY_KEY_ID` is set, the form opens Razorpay Checkout in INR. If neither is set, the form falls back to a prefilled `mailto:info@socialbureau.in` message with a `[NEW ORDER]` subject and a copyable intake summary.

Add the same variables in the Vercel project settings before expecting live checkout on preview or production.

## Bureau Buddy

The global widget uses visitor interactions rather than route-specific prompts. Welcome is delayed 4 seconds; idle help follows 40 seconds without activity; scrolling past 50% and desktop exit intent can also prompt. On coarse-pointer devices, 120 seconds of inactivity replaces mouse exit intent. Desktop exit intent fires when the pointer moves upward within 20px of the viewport top. Each trigger type shows at most once per session, with a 30-second cooldown between automatic prompts. Enable debug logs with `localStorage.setItem("bureauBuddy:debug","1")`. The launcher remains available for manual use. Browser storage retains the welcome and session limits when available.

The PNG assets are in `public/assets/bureau-buddy/`. The widget uses `buddy_wave.png` for welcome, `buddy_thinking.png` for help, `buddy_introduce.png` for the default and pointing pose, and `buddy_celebrate.png` for an enquiry result while the panel is open. `buddy_thumbs_up.png` is also available for positive interactions. The guide and CTA images contain pre-rendered interface elements, so the standalone pointing pose is used instead. An unavailable pose falls back to the default image, then to an icon if that image also fails.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
