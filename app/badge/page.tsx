/**또 다른 solution */
const badgeColors = {
    alert: "bg-rose-500",
    progress: "bg-lime-500"
}

interface BadgeProps {
    colorname: keyof typeof badgeColors;
    children: React.ReactNode;
};

const Badge = ({colorname, children}: BadgeProps) => {
    //colorname-color_app_value를 붙여서 하는 것은 안됐음
    //그래서 개별로 분리해서 전달하는 식으로 우회
    /**
     * <div className={`bg-${colorname}-${color_app_value}`}>
     */
    return (
        <div className={`flex px-3 py-2 mx-1 ${badgeColors[colorname]} font-medium`}>
            {children}
        </div>
    );

};

export default function BadgePage(){
    return (
        <div className="flex gap-4 p-4">
            <Badge colorname="alert">마감</Badge>
            <Badge colorname="progress">모집 중</Badge>
        </div>
    );
}