import Link from "next/link";

export default function Tailwind_Sample_Seven_Page(){
    return (
        <div>
            <ul>
                <li>
                    <Link href="/tailwind_s07/badge">Badge</Link>
                </li>
                <li>
                    <Link href="/tailwind_s07/cards">cards</Link>
                </li>
                <li>
                    <Link href="/tailwind_s07/fix-button">fix-button</Link>
                </li>
                <li>
                    <Link href="/tailwind_s07/login">login</Link>
                </li>
            </ul>
        </div>
    );
}