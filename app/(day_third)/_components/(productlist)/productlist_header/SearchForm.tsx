
export default function ProductSearchForm(){
    return (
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
    );
}