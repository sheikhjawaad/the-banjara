import { products } from "./products";
import { states } from "./states";

export const searchIndex = [
  // 🔹 PRODUCTS
  ...products.map((p) => ({
    id: `product-${p.id}`,
    title: p.name,
    type: "Product",
    keywords: [
      p.name,
      p.state,
      p.description,
      ...(p.features || []),
    ],
    route: `/products/${p.slug}`,
  })),

  // 🔹 STATES / CHAPTERS
  ...states.map((s) => ({
    id: `state-${s.id}`,
    title: s.name, // "Punjab Chapter"
    type: "Chapter",
    keywords: [
      s.name,           // Punjab Chapter
      s.slug,           // punjab
      ...(s.keywords || []),
      "chapter",
      "state",
      "craft",
    ],
    route: `/states#${s.slug}`,
  })),

  // 🔹 PAGES
  {
    id: "page-states",
    title: "States",
    type: "Page",
    keywords: ["states", "chapters", "crafts"],
    route: "/states",
  },
];
