import styles from "../_styles/page.module.css";
import PathItem from "@/app/_components/PathItem";
import ExamTitles from "../_components/Titles";

interface I_PathItem {
    pathname: string;
    pathvalue: string;
}

const AnimateExams: I_PathItem[] = [
    {pathname: "Busy", pathvalue: "/busy"},
    {pathname: "Reflow", pathvalue: "/reflow"},
    {pathname: "Transition", pathvalue: "/transition"},
    {pathname: "Transform", pathvalue: "/transform"},
    {pathname: "Animate", pathvalue: "/animate"}
]

export default function AnimationExamPage(){
    return (
        <div className={styles.exam_page_wrapper}>
            <ExamTitles>CSS Animation 예제 모음</ExamTitles>
            <ul className="w-full flex flex-col gap-3">
                {
                    AnimateExams.map((data, idx) => {
                        return (
                            <PathItem key={`path_${idx}`} pathvalue={`/animation_exam/${data.pathvalue}`}>
                                {data.pathname}
                            </PathItem>
                        );
                    })
                }
            </ul>
        </div>
    );
}