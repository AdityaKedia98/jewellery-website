export default {
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Product Name",
      type: "string",
      validation: (Rule) => Rule.required()
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Rings", value: "rings" },
          { title: "Necklaces", value: "necklaces" },
          { title: "Earrings", value: "earrings" },
          { title: "Bracelets", value: "bracelets" },
          { title: "Bridal", value: "bridal" }
        ]
      },
      validation: (Rule) => Rule.required()
    },
    {
      name: "material",
      title: "Material",
      type: "string"
    },
    {
      name: "price",
      title: "Price",
      type: "number",
      validation: (Rule) => Rule.min(0)
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      rows: 3
    },
    {
      name: "image",
      title: "Product Image",
      type: "image",
      options: {
        hotspot: true
      },
      validation: (Rule) => Rule.required()
    },
    {
      name: "available",
      title: "Show on Website",
      type: "boolean",
      initialValue: true
    },
    {
      name: "sortOrder",
      title: "Sort Order",
      type: "number",
      description: "Lower numbers appear first."
    }
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "category",
      media: "image"
    }
  }
};
