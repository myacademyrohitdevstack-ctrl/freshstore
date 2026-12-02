import ProductListingView from "@/components/product/ProductListingView";

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  return <ProductListingView initialCategorySlug={slug || "all"} />;
}
