import "./animate.css";

function AnimatePage() {
  return (
    <main className="flex h-screen flex-col items-center justify-center gap-10">
      <div>
        <div className="ball" />
      </div>
      {/* 처리 중 */}
      <button
        type="button"
        disabled
        className="flex items-center gap-2 rounded-lg bg-muted px-4 py-2"
      >
        <span className="size-5 rounded-full animate-spin border-2 border-gray-300 border-t-brand" />
        처리 중
      </button>
      {/* 새 알림 */}
      <button
        type="button"
        className="relative rounded-lg border border-border px-4 py-2"
      >
        알림
        <span className="absolute -top-1 -right-1 size-3 animate-ping rounded-full bg-red-400" />
        <span className="absolute -top-1 -right-1 size-3 rounded-full bg-red-500" />
      </button>

      {/* 불러오는 중 */}
      <div className="flex items-center gap-4 animate-pulse">
        <div className="size-12 rounded-full bg-gray-200" />
        <div className="space-y-2">
          <div className="h-3 w-40 rounded-full bg-gray-200" />
          <div className="h-3 w-28 rounded-full bg-gray-200" />
        </div>
      </div>

      {/* 아래로 더 있음 */}
      <p className="text-2xl animate-bounce">↓</p>
    </main>
  );
}

export default AnimatePage;