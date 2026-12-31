export default function RespDesignPage(){
    return (
        <div className="w-full h-full flex flex-col items-center justify-center">
            <p className="text-2xl font-bold">
                <span className="sm:hidden">기본</span>
                <span className="hidden sm:inline md:hidden">Small</span>
                <span className="hidden md:inline lg:hidden">Midium</span>
                <span className="hidden lg:inline">Large</span>
            </p>
        </div>
    );
}