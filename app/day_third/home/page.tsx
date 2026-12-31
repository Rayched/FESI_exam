import { products } from "../_data/products";

export default function HomePage() {
  return (
    <div>
      <header className="flex items-center justify-between border-b border-border p-4">
        <form className="flex gap-2">
          <input
            aria-label="검색어"
            placeholder="검색어를 입력하세요"
            className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900"
          />
          <button
            type="submit"
            className="shrink-0 rounded-md bg-primary px-4 py-2 text-white hover:opacity-90"
          >
            검색
          </button>
        </form>
        <div className="flex gap-2">
          <button
            type="button"
            className="rounded-md border border-border px-4 py-2 hover:bg-muted"
          >
            로그인
          </button>
          <button
            type="button"
            className="rounded-md bg-primary px-4 py-2 text-white hover:opacity-90"
          >
            회원가입
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl p-6">
        <h1 className="text-2xl font-bold">인기 상품</h1>
        <ul className="mt-6 grid grid-cols-3 gap-4">
          {products.map((product) => (
            <li
              key={product.id}
              className="overflow-hidden rounded-xl border border-border"
            >
              <img
                src={product.image}
                alt={product.name}
                className="aspect-video w-full object-cover"
              />
              <div className="flex items-center justify-between p-4">
                <div>
                  <p>{product.name}</p>
                  <p className="font-bold">
                    {product.price.toLocaleString()}원
                  </p>
                </div>
                <button
                  type="button"
                  className="rounded-md border border-border px-4 py-2 hover:bg-muted"
                >
                  담기
                </button>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
