"use client";

import { useRef, useState } from "react";
import Button from "../../_components/Buttons";

const numbers = Array.from({ length: 1000 }, (_, index) => index + 1);

// 하나 재고 하나 바꾸기를 되풀이
function mixed(items: HTMLElement[]) {
  /** 
    * item 하나의 너비를 측정하고,
    * 너비값 - 10을 한 수치를 item width로 update한다.
    * 전체 item의 너비 값을 조정 완료할 때까지
    * 이를 반복한다.
  */
  items.forEach((item) => {
    const Width = item.offsetWidth;
    item.style.width = `${Width - 10}px`;
  })
}

// 모두 잰 다음에 모두 바꾸기
function separated(items: HTMLElement[]) {
  //전체 너비 측정 후, 업데이트
  const Widths = items.map((item) => item.offsetWidth);

  items.forEach((item, idx) => {
    item.style.width = `${Widths[idx] -10}px`;
  })
}

export default function ReflowPage() {
  const listRef = useRef<HTMLUListElement>(null);
  const [time, setTime] = useState(0);

  // 걸린 시간 재기
  function measure(work: (items: HTMLElement[]) => void) {
    const list = listRef.current;
    if (!list) return;

    const start = performance.now();
    work([...list.querySelectorAll("li")]);
    // 마지막 레이아웃까지 시간에 넣기
    void list.offsetHeight;
    setTime(performance.now() - start);
  }

  return (
    <main className="space-y-6 p-10">
      <div className="flex gap-3">
        <Button onClick={() => measure(mixed)}>섞어서 하기</Button>
        <Button onClick={() => measure(separated)}>나눠서 하기</Button>
      </div>
      <p className="text-2xl font-bold">
        {time.toFixed(1)}밀리초, 화면 {(time / 16.7).toFixed(1)}장을 그릴 시간
      </p>
      <ul ref={listRef} className="space-y-1">
        {numbers.map((number) => (
          <li key={number} className="w-160 bg-btn_hover_bgcolor px-4 py-1">
            {number}번 막대
          </li>
        ))}
      </ul>
    </main>
  );
}
