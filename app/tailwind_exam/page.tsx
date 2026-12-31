import PathList, { PathData } from "../_components/PathList";
import ExamTitles from "../_components/Titles";
import styles from "../_styles/page.module.css"

const TailwindExams: PathData[] = [
  {pathname: "프로필", pathvalue: "/profile", updateData: "2026.12.29"},
  {pathname: "뱃지", pathvalue: "/badge", updateData: "2026.12.29"},
  {pathname: "카드", pathvalue: "/card", updateData: "2026.12.29"},
  {pathname: "로그인", pathvalue: "/login", updateData: "2026.12.29"},
  {pathname: "Fix Card", pathvalue: "/design_token/fix-card", updateData: "2026.12.29"},
  {pathname: "Plan", pathvalue: "/design_token/plan", updateData: "2026.12.29"},
  {pathname: "Brand", pathvalue: "/brand", updateData: "2026.12.29"},
  {pathname: "버튼", pathvalue: "/button", updateData: "2026.12.30"},
  {pathname: "반응형 디자인", pathvalue: "/responsive_design", updateData: "2026.12.30"},
  {pathname: "상품 목록", pathvalue: "/productlist", updateData: "2026.12.31"},
  {pathname: "Modal", pathvalue: "/modal", updateData: "2026.12.31"},
];

export default function TailwindExamPage(){
    return (
        <div className={styles.exam_page_wrapper}>
            <ExamTitles>Tailwind CSS 예제 모음</ExamTitles>
            <PathList 
                parents_path="/tailwind_exam"
                pathdatas={TailwindExams}
            />
        </div>
    );
}