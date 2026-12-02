import ProductListingView from "@/components/product/ProductListingView";

export const metadata = {
  title: "All Groceries — FreshCart",
};

export default function ProductsPage() {
  return <ProductListingView initialCategorySlug="all" />;
}
