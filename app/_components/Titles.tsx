/**
 * 예제 페이지 Title components
 */

export default function ExamTitles({children}: {children: React.ReactNode}){
    return (
        <h3 className="w-full p-3 text-lg font-bold">{children}</h3>
    );
}