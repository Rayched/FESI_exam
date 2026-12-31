import { Product } from "../../../_data/products";

interface I_ProductItem {
    product_data: Product;
};

function ProductItem({product_data}: I_ProductItem){
    return (
        <li className="overflow-hidden rounded-xl bg-secondary_bgcolor shadow-md">
            <img 
                src={product_data.image}
                alt={product_data.name}
                className="aspect-video w-full object-cover"
            />
            <div className="flex-items-center justify-between p-4">
                <div>
                    <p className="font-bold">{product_data.name}</p>
                    <p className="">
                        {product_data.price.toLocaleString()}원
                    </p>
                </div>
                <button
                  type="button"
                  className="rounded-md border border-border px-4 py-2 hover:bg-muted bg-primary_bgcolor text-secondary_bgcolor"
                >
                  담기
                </button>
            </div>
        </li>
    );
};

export default ProductItem;