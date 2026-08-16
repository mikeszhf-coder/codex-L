# B2B Inquiry Form Integration

The single React inquiry form lives in `src/InquiryPage.jsx` and is available at `/contact`. Homepage and product CTAs link to this route instead of duplicating form logic.

Product pages can pass a generic product slug with `/contact?product=product-slug`. Recognized categories preselect Product Interest; specific or unknown products are preserved in the Message field.

## Email delivery

The Sites worker handles `POST /api/inquiry` and sends validated leads through Resend. Configure these deployment environment variables:

- `RESEND_API_KEY` — required Resend API key.
- `INQUIRY_FROM_EMAIL` — required verified sender, for example `Forever Time Website <inquiry@yourdomain.com>`.
- `INQUIRY_TO_EMAIL` — optional recipient; defaults to `tracy@szhfwatch.com`.

Until the required email variables are configured, production submissions return a clear configuration error. Vite development mode also reports that delivery is not connected and never simulates a successful email.

## Optional Cloudflare Turnstile

Configure both values to enable the CAPTCHA widget and server verification:

- Build variable `VITE_TURNSTILE_SITE_KEY` — public Turnstile site key used by the React page.
- Worker secret `TURNSTILE_SECRET_KEY` — private Turnstile verification secret.

Do not configure only the worker secret; the browser also needs the matching public site key.

## Built-in spam protection

- Hidden honeypot field.
- Minimum completion-time check.
- Server-side length, email and international phone validation.
- Request body size limit and no-store JSON responses.
