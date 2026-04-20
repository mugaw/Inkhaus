import { brands } from "@/data/brands";
import BrandPageClient from "./BrandPageClient";

export function generateStaticParams() {
  return brands.map((brand) => ({
    id: brand.id,
  }));
}

export default function BrandPage({ params }: { params: Promise<{ id: string }> }) {
  return <BrandPageClient params={params} />;
}
