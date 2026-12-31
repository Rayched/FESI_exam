import Link from "next/link";

type PathDataType = {
  pathname: string, //바로가기 이름
  pathvalue: string //바로가기 주소
};

const ChildrenRoutes: PathDataType[] = [
    {pathname: "", pathvalue: "/"}
];

export default function DayThirdPage(){
    return (
        <div className="w-full h-full flex flex-col items-center">
            <h4 className="w-full p-3 text-lg font-bold">3일차 작업 물 / 2026.12.31 목요일</h4>
            <ul className="w-full flex flex-col items-center justify-center">
                {
                    ChildrenRoutes.map((data, idx) => {
                        return (
                            <li key={`route_${idx}`} className="p-2 bg-white-200 hover:bg-gray-100 hover:font-bold">
                                <Link href={data.pathvalue}>{data.pathname}</Link>
                            </li>
                        );
                    })
                }
            </ul>
        </div>
    );
}