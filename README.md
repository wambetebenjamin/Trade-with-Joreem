# Trade with Joreem

Trading education and mentorship for Forex, crypto, stocks and indices, focused on market understanding and disciplined risk management. Trading involves significant risk. This site provides education only, not financial advice.

## Contact

- Email: hello@tradewithjoreem.com
- Phone and WhatsApp: +256 756 434 145
- Telegram: https://t.me/tradewithjoreem
- Location: Kampala, Uganda

## Local setup

Use Node.js 24 or newer:

```sh
nvm use
npm ci
cp .env.example .env.local
npm run dev
```

Set provider values only when the corresponding integration is configured. The contact form requires `GOOGLE_SCRIPT_WEBAPP_URL`, reCAPTCHA v3 site/secret keys, and v2 site/secret keys for the low-score fallback. Never commit `.env.local` or secrets. Private member access is not launch-ready. Checkout is disabled and should remain disabled until access, delivery, refund, support and security workflows are verified.

## Validation

```sh
npm run typecheck
npm run build
npm run lint
npm audit --audit-level=high
```

## Design and content rules

The source design is `monoline-v1.0.0.zip`. Preserve its type, palette, layout system and animations. Keep copy factual and concise. Do not invent credentials, student outcomes, testimonials, prices, course availability or service features. Trading education does not assure results.

## Deployment

Deploy only after required environment variables and production access controls are verified. The production Vercel project and custom-domain setup must be confirmed by the site owner before creating or changing projects. See `image-credits.md` for image provenance status.
