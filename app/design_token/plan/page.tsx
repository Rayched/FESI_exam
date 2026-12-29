const features = ["프로젝트 무제한", "팀원 10명까지", "이메일 지원"];

export default function PlanPage() {
  return (
    <main className="flex h-screen items-center justify-center">
      <article className="w-80 rounded-xl border-2 border-primary bg-white p-8 shadow-md">
        <h2 className="text-lg font-semibold">프로 요금제</h2>
        <p className="mt-2 text-3xl font-bold text-primary">월 12,000원</p>
        <ul className="mt-6 space-y-2 text-gray-600">
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <button
          type="button"
          className="mt-8 w-full rounded-lg bg-primary py-3 font-medium text-white"
        >
          시작하기
        </button>
      </article>
    </main>
  );
}
