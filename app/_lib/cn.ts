import { clsx, ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

//Tailwind에서 classname 이용할때 사용할 때 함수
/**
 * tailwind class 값을 넘겨받으면 그중에서 중복된 부분을 제거해주는
 * utility function을 만든다.
 */
export function cn(...inputs: ClassValue[]){

    return twMerge(clsx(inputs));
}