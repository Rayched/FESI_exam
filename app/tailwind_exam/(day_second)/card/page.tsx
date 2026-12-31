const Card = () => {
    /**
     * bg-amber-300
     * bg-amber-700
     */
    return (
        <div 
            className="flex flex-col items-center justify-start w-5/12 h-5/12 max-w-[400px] max-h-[390px] rounded-md py-0 shadow-md overflow-hidden"
        >
            <article className="w-full flex flex-col rounded-md">
                <img 
                    src={"/s03-card.svg" } 
                    className="flex w-full h-4/5 rounded-t-md"
                />
                <div className="w-full flex flex-col items-start justify-center w-full h-2/5">
                    <h4 className="flex flex-col items-start w-full h-1/5 font-bold text-lg px-2 py-3 my-1">오늘의 기술 소식</h4>
                    <p className="flex items-center w-full h-3/5 text-md px-2 text-gray-400">
                        새로 나온 도구를 어떻게 고르고 익힐까요? <br/>
                        직접 써 본 개발자들의 이야기를 모았습니다.
                    </p>
                    <button type="button" className="bg-blue-600 text-white p-2 rounded-md mx-2 font-medium hover:bg-blue-500 cursor-pointer">
                        더 보기
                    </button>
                </div>
            </article>
        </div>
    );
};

export default function CardPage(){
    return (
        <div className="w-screen h-screen flex items-center justify-center">
            <Card />
        </div>
    );
}