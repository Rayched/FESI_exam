import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h4>Hello World</h4>
      <Link href="/profile">프로필</Link>
    </div>
  );
};