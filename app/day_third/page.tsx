import Link from "next/link";
import HeaderPage from "./header/page";
import HomePage from "./(product)/home/page";

type PathDataType = {
  pathname: string, //바로가기 이름
  pathvalue: string //바로가기 주소
};

const ChildrenRoutes: PathDataType[] = [
    {pathname: "", pathvalue: "/"}
];

export default function DayThirdPage(){
    return (
        <div className="w-full h-full flex flex-col">
            <HomePage />
        </div>
    );
}