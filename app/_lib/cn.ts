import { clsx, ClassValue } from "clsx";
import { extendTailwindMerge, twMerge } from "tailwind-merge";

//Tailwind에서 classname 이용할때 사용할 때 함수
/**
 * tailwind class 값을 넘겨받으면 그중에서 중복된 부분을 제거해주는
 * utility function을 만든다.
 */

const customTwMerge = extendTailwindMerge({
    extend: {
        theme: {
            color: ["btn_bgcolor"]
        }
    }
});

export function cn(...inputs: ClassValue[]){
    return customTwMerge(clsx(inputs));
    /**
     * clsx => 조건부 스타일링을 적용하기 편하게 해주는 함수
     */
    /**
     * twMerge => Tailwind class 문자열을 합칠 때
     * 충돌하는 클래스를 자동 정리하고, 뒤에 온 클래스만 남기는 함수
     * 컴포넌트에 기본 스타일과 외부에서 받은 스타일(className: "p-3")를
     * 같이 넘길 때, 일반 문자열 조합만 하면 CSS 우선순위가 꼬이거나
     * 중복 클래스가 발생할 수도 있음
     * twMerge 함수는 같은 그룹(여백, 색상, 반응형/상태 접두사 등) 내의
     * 충돌을 미리 걸러주는 함수이다
     */
}