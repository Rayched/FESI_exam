import Link from "next/link";

export default function AnimationExamPage(){
    return (
        <div>
            <ul>
                <li>
                    <Link href={"/animation_exam/reflow"}>reflow</Link>
                </li>
                <li>
                    <Link href={"/animation_exam/busy"}>busy</Link>
                </li>
            </ul>
        </div>
    );
}