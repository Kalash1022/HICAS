# Training 1 — Tech Online

React + TypeScript + Vite implementation of the six supplied Figma frames.

## Run locally

```bash
npm install
npm run dev
```

If PowerShell blocks `npm.ps1`, use `npm.cmd install` and `npm.cmd run dev` instead.

## Pages

- `/catalog` — catalog list view (`1:1523`)
- `/product/about` — product About Product tab (`2:2128`)
- `/product/details` — product Details tab (`2:2538`)
- `/product/specs` — product Specs tab (`2:2887`)
- `/cart` — collapsed cart summary (`2:3222`)
- `/cart/expanded` — expanded shipping and discount summary (`2:3510`)

The root route `/` also opens the catalog. All Figma image assets and Poppins font files used at runtime are stored locally in `public/assets`.
