const fs = require("fs/promises");
const http = require("http");
const path = require("path");

const PORT = Number(process.env.PORT || 3000);
const ROOT = __dirname;

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml"
};

const routes = new Map([
  ["/", "index.html"],
  ["/index.html", "index.html"],
  ["/styles.css", "styles.css"],
  ["/script.js", "script.js"]
]);

const sanityConfig = {
  projectId: "yyuzk3cd",
  dataset: "production",
  apiVersion: "2025-07-06"
};

const productQuery = `
  *[_type == "product" && defined(name)] | order(coalesce(sortOrder, 9999) asc, _createdAt desc) {
    _id,
    name,
    category,
    material,
    price,
    description,
    available,
    "imageUrl": image.asset->url
  }
`;

async function fetchProducts() {
  const query = encodeURIComponent(productQuery);
  const url = `https://${sanityConfig.projectId}.api.sanity.io/v${sanityConfig.apiVersion}/data/query/${sanityConfig.dataset}?query=${query}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Sanity returned ${response.status}`);
  }

  const data = await response.json();
  return Array.isArray(data.result) ? data.result : [];
}

async function serveProducts(response) {
  const products = await fetchProducts();
  response.writeHead(200, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify({ products }));
}

async function serveFile(response, pathname) {
  const route = routes.get(pathname);

  if (!route) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  const filePath = path.join(ROOT, route);
  const extension = path.extname(filePath).toLowerCase();
  const contentType = contentTypes[extension] || "application/octet-stream";
  const data = await fs.readFile(filePath);

  response.writeHead(200, { "Content-Type": contentType });
  response.end(data);
}

http
  .createServer((request, response) => {
    const url = new URL(request.url, `http://${request.headers.host}`);

    if (url.pathname === "/api/products") {
      serveProducts(response).catch((error) => {
        response.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
        response.end(JSON.stringify({ error: error.message }));
      });
      return;
    }

    serveFile(response, decodeURIComponent(url.pathname)).catch((error) => {
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      response.end(error.message);
    });
  })
  .listen(PORT, () => {
    console.log(`Static preview running at http://localhost:${PORT}`);
  });
