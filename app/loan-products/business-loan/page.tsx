import { ProductPage } from "@/components/home/ProductPage";
import { products } from "@/lib/products";
export const metadata = { title: products["business-loan"].title };
export default function Page() {
  return <ProductPage {...products["business-loan"]} />;
}
