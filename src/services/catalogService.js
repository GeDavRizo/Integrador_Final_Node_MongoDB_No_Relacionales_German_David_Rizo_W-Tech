import { BASE_URL } from "../utils";

const getData = async (path) => {
  const response = await fetch(`${BASE_URL}${path}`);
  const payload = await response.json();

  if (!response.ok || !payload.ok) {
    throw new Error(`No se pudo cargar ${path}`);
  }

  return payload.data;
};

export const getCatalog = async () => {
  const [products, categories] = await Promise.all([
    getData("/products"),
    getData("/categories"),
  ]);

  return {
    products: products.map((product) => ({
      ...product,
      id: product.id ?? product._id,
      category:
        typeof product.category === "string"
          ? product.category
          : product.category?.slug,
      currency: product.currency || "eTH",
      gradient: product.gradient || "card-grad-1",
    })),
    categories: categories.map((category) => ({
      value: category.slug,
      label: category.name,
    })),
  };
};
