import ProductDetailsClient from "./ProductDetailsClient";

// Required for Next.js static export build checklist
export function generateStaticParams() {
  return [{ id: "1" }];
}

export default function ProductDetailsPage() {
  return <ProductDetailsClient />;
}
