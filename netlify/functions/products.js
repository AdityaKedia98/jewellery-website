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

exports.handler = async () => {
  try {
    const query = encodeURIComponent(productQuery);
    const url = `https://${sanityConfig.projectId}.api.sanity.io/v${sanityConfig.apiVersion}/data/query/${sanityConfig.dataset}?query=${query}`;
    const response = await fetch(url);

    if (!response.ok) {
      return {
        statusCode: response.status,
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ error: `Sanity returned ${response.status}` })
      };
    }

    const data = await response.json();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store"
      },
      body: JSON.stringify({ products: Array.isArray(data.result) ? data.result : [] })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ error: error.message })
    };
  }
};
