# Netlify + Sanity Setup

This website reads products from Sanity through `/api/products` and sends inquiries to WhatsApp.

## Current Settings

- Sanity project ID: `yyuzk3cd`
- Dataset: `production`
- WhatsApp number used by the website: `917792807693`

The number includes India's `91` country code because WhatsApp links require an international number without `+`, spaces, or hyphens.

## Sanity Studio Admin

The admin CMS is in:

```text
studio/
```

To run it locally:

```powershell
cd studio
npm install
npm run dev
```

This project pins Sanity Studio to a Node-18-compatible version because this machine is currently using Node `18.17.1`.

To deploy the Sanity admin panel:

```powershell
cd studio
npm run deploy
```

Sanity will ask you to choose a Studio hostname. After deployment, your client can use that Studio URL to add products.

## Product Fields

The Studio already includes a `product` document type with these fields:

- `name` - string, required
- `category` - string, one of `rings`, `necklaces`, `earrings`, `bracelets`, `bridal`
- `material` - string
- `price` - number
- `description` - text
- `image` - image, required
- `available` - boolean, default `true`
- `sortOrder` - number, optional

## Sanity CORS

The current setup uses a same-origin `/api/products` proxy, so normal website visitors do not call Sanity directly from the browser. This avoids Sanity CORS issues for local preview and Netlify.

If you later remove the proxy and fetch Sanity directly from browser JavaScript, add these origins under API/CORS:

```text
http://localhost:3000
http://localhost:8888
https://YOUR-NETLIFY-SITE.netlify.app
https://YOUR-DOMAIN.com
```

Allow credentials is not needed for public product reads.

## Netlify Hosting

This can be hosted as a static site.

Build command:

```text
npm run build
```

Publish directory:

```text
dist
```

The website output is copied into `dist/`, so Netlify only publishes the frontend files.

## Local Storefront Preview

From the project root:

```powershell
npm start
```

Then open:

```text
http://localhost:3000
```

If Sanity has no products yet, the website shows sample fallback products.
