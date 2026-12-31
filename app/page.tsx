import Link from "next/link";

type PathDataType = {
  pathname: string, //바로가기 이름
  pathvalue: string //바로가기 주소
  build_date: string
};

const ExamPathDatas: PathDataType[] = [
  {pathname: "프로필", pathvalue: "/profile", build_date: "20261229"},
  {pathname: "뱃지", pathvalue: "/badge", build_date: "20261229"},
  {pathname: "카드", pathvalue: "/card", build_date: "20261229"},
  {pathname: "로그인", pathvalue: "/login", build_date: "20261229"},
  {pathname: "Fix Card", pathvalue: "/design_token/fix-card", build_date: "20261229"},
  {pathname: "Plan", pathvalue: "/design_token/plan", build_date: "20261229"},
  {pathname: "Brand", pathvalue: "/brand", build_date: "20261229"},
  {pathname: "버튼", pathvalue: "/button", build_date: "20261230"},
  {pathname: "반응형 디자인", pathvalue: "/responsive_design", build_date: "20261230"},
  {pathname: "상품 목록", pathvalue: "/productlist", build_date: "20261231"},
  {pathname: "Modal", pathvalue: "/modal", build_date: "20261231"}
];

export default function Home() {
  return (
    <div className="flex flex-col w-screen">
      <h3 className="flex items-center w-full p-2 text-lg font-bold">Tailwind CSS 예제</h3>
      <ul className="flex-col my-2 px-2">
        <h4 className="font-bold">{"1일차 / 2026.12.29"}</h4>
        {
          ExamPathDatas.map((data) => {
            if(data.build_date !== "20261229") return null;

            return (
              <li key={`${data.build_date}_${data.pathname}`} className="p-2 bg-white-200 hover:bg-gray-100 hover:font-bold">
                <Link href={data.pathvalue}>{data.pathname}</Link>
              </li>
            );
          })
        }
      </ul>
      <ul className="flex-col my-2 px-2">
        <h4 className="font-bold">{"2일차 / 2026.12.30"}</h4>
        {
          ExamPathDatas.map((data) => {
            if(data.build_date !== "20261230") return null;

            return (
              <li key={`${data.build_date}_${data.pathname}`} className="p-2 bg-white-200 hover:bg-gray-100 hover:font-bold">
                <Link href={data.pathvalue}>{data.pathname}</Link>
              </li>
            );
          })
        }
      </ul>
      <ul className="flex-col my-2 px-2">
        <h4 className="font-bold">{"3일차 / 2026.12.31"}</h4>
        {
          ExamPathDatas.map((data) => {
            if(data.build_date !== "20261231") return null;

            return (
              <li key={`${data.build_date}_${data.pathname}`} className="p-2 bg-white-200 hover:bg-gray-100 hover:font-bold">
                <Link href={data.pathvalue}>{data.pathname}</Link>
              </li>
            );
          })
        }
      </ul>
    </div>
  );
};