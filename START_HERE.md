# Start Here

The project is now set up for:

- Netlify website hosting
- Sanity product admin
- WhatsApp inquiries

## What Is Already Running

Storefront:

```text
http://localhost:3000
```

Sanity admin:

```text
http://127.0.0.1:3333
```

## What You Need To Do Next

1. Open `http://127.0.0.1:3333`.
2. Log in with the same Sanity account that owns project `yyuzk3cd`.
3. Create one `Product`.
4. Fill name, category, price, image, and turn on `Show on Website`.
5. Click `Publish`.
6. Open `http://localhost:3000` and check the product listing.

## If The Servers Are Not Running

Double-click:

```text
start-local.bat
```

Or run:

```powershell
npm start
```

And in another terminal:

```powershell
cd studio
npm run dev
```

## CORS Note

The site now uses `/api/products` as a proxy, so you should not need to touch Sanity CORS for this setup.
