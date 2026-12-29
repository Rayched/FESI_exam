import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h4>Hello World</h4>
      <ul className="flex-col my-2 px-2">
        <li className="p-2 bg-white-200 hover:bg-gray-100 hover:font-bold">
          <Link href="/profile">프로필</Link>
        </li>
        <li className="p-2 bg-white-200 hover:bg-gray-100 hover:font-bold">
          <Link href={"/badge"}>뱃지</Link>
        </li>
        <li className="p-2 bg-white-200 hover:bg-gray-100 hover:font-bold">
          <Link href={"/card"}>카드</Link>
        </li>
        <li className="p-2 bg-white-200 hover:bg-gray-100 hover:font-bold">
          <Link href={"/login"}>로그인 form</Link>
        </li>
        <li className="p-2 bg-white-200 hover:bg-gray-100 hover:font-bold">
          <Link href={"/design_token/fix-card"}>Fix Card</Link>
        </li>
        <li className="p-2 bg-white-200 hover:bg-gray-100 hover:font-bold">
          <Link href={"/design_token/plan"}>Plan</Link>
        </li>
        <li className="p-2 bg-white-200 hover:bg-gray-100 hover:font-bold">
          <Link href={"/brand"}>Brand</Link>
        </li>
      </ul>
    </div>
  );
};