import ProductItem from "../_components/(productlist)/organisms/ProductItem";
import ProductTemplate from "../_components/(productlist)/template/Template";
import { products } from "../_data/products";

export default function HomePage() {
  return (
    <ProductTemplate>
      <main className="mx-auto max-w-5xl p-6">
        <h1 className="text-2xl font-bold">인기 상품</h1>
        <ul className="mt-6 grid grid-cols-3 gap-4">
          {
            products.map((product) => {
              return (
                <ProductItem 
                  key={product.name}
                  product_data={product}
                />
              );
            })
          }
        </ul>
      </main>
    </ProductTemplate>
  );
}
