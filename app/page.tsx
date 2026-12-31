import Link from "next/link";
import PathList, { PathData } from "./_components/PathList";

const Routes: PathData[] = [
  {pathname: "Tailwind CSS 예제 모음", pathvalue: "/tailwind_exam", updateData: "2026.12.29 ~ 2026.12.31 am"},
  {pathname: "CSS Animation 예제 모음", pathvalue: "/animation_exam", updateData: "2026.12.31 pm ~ "},
];

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <PathList 
        parents_path=""
        pathdatas={Routes}
      />
    </div>
  );
};