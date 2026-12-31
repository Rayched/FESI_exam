import ProductHeaderButton from "../productlist_header/ProductHeaderButton";
import ProductSearchForm from "../productlist_header/SearchForm";

function ProductHeader(){
    return (
      <header className="flex items-center justify-between border-b border-border p-4">
        <ProductSearchForm />
        <div className="flex gap-2">
          <ProductHeaderButton className="border border-border hover:bg-muted">
            로그인
          </ProductHeaderButton>
          <ProductHeaderButton className="bg-primary text-white hover:opacity-90">
            회원가입
          </ProductHeaderButton>
        </div>
      </header>
    );
};

export default ProductHeader;