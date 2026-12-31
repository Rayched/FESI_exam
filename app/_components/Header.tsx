/**
 * Root Layout Header
 * 
 * 강의와는 별개로 예제를 테스트할 때
 * Home 버튼이 없는 것이 불편하여
 * 
 * 새로 추가한 Header components
 */

import Link from "next/link";

export default function RootHeader(){
    return (
        <header className="w-full h-15 bg-primary_bgcolor">
            <button className="w-30 h-full text-secondary_bgcolor font-bold text-xl cursor-pointer">
                <Link href={"/"}>FESI 예제</Link>
            </button>
        </header>
    );
}