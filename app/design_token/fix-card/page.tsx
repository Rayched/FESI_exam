/* eslint-disable */
// 일부러 고장 내 둔 코드라 검사를 꺼 둠
import "./fix.css";

/*
  화면이 이상한 곳은 네 군데. 오류는 나오지 않음
  1. "인기" 배지에 청록색 배경이 없음
  => 'teal'이라는 색상이 내부적으로 설정된 것이 없음
      globals.css 파일로 들어와서
      @theme에 내부에 같은 변수를 추가하였음
      '--color-teal: #00897B;'
  => 객체를 통해서 해결하는 방법도 있었음.

  2. 카드 안쪽 여백을 p-6으로 줄였는데 그대로임 
  => fix.css에 .notice_card {...} style을 설정해둔 상태임
     이렇게되면 컴포넌트에서 개별 설정을 해도 적용이 안됨.
     해당 css 코드를 @layer components {} 내부에 넣어서 해결

  3. 카드에 파란 테두리를 넣었는데 안 보임
  => 'border' 속성이 누락됨, 'border-2 (border-width: 2px)' 추가
  
  4. 버튼에 마우스를 올려도 진해지지 않음
  => 'style={{background: 'colorvalue'}}' 부분이 문제였음
      해당 부분을 delete하고, background color 코드를 tailwind 쪽으로 이관
*/

function Badge({ color, children }: { color: string; children: string }) {
  return (
    <span className={`rounded-full ${color} px-3 py-1 text-white`}>
      {children}
    </span>
  );
}

export default function FixPage() {
  return (
    <main className="flex h-screen items-center justify-center bg-gray-100">
      <article className="notice-card border-brand border-2 p-6">
        <Badge color="bg-teal-600">인기</Badge>
        <h2 className="mt-4 text-lg font-semibold">프로 요금제</h2>
        <p className="mt-2 text-price font-bold text-brand">월 12,000원</p>
        <button
          type="button"
          className="mt-6 w-full rounded-lg py-3 text-white bg-[#0052cc] hover:bg-blue-900"
        >
          시작하기
        </button>
      </article>
    </main>
  );
}
