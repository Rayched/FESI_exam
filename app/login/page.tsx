interface InputFormProps {
    titleText: string;
    inputType?: string;
    defaultValue?: string;
};

const InputForm = ({titleText, defaultValue, inputType}: InputFormProps) => {
    return (
        <div className="flex flex-col items-start justify-center w-3/5 h-2/12 my-2 px-1">
            <h4 className="text-lg font-bold my-2">{titleText}</h4>
            <input 
                type={inputType ? inputType : "text"}
                placeholder={defaultValue ? defaultValue : ""}
                autoComplete="off"
                required
                className="w-full h-6/12 px-2 bg-gray-50 border-gray-200 border-3 rounded-md focus:outline-blue-500"
            />
        </div>
    );
};

export default function LoginPage(){
    return (
        <div className="w-full h-full flex items-center justify-center">
            <form className="w-3/5 h-3/5 flex flex-col items-center justify-center">
                <InputForm 
                    titleText="이메일"
                    defaultValue="abcd@example.com"
                />
                <InputForm 
                    titleText="비밀번호"
                    inputType="password"
                />
                <div key="login_remember" className="w-3/5 h-1/12 flex items-center justify-start my-2">
                    <input 
                        type="checkbox"
                        className="w-[20px] h-[20px] mx-2"
                    />
                    <label className="font-bold text-[0.9rem]">
                        로그인 상태 유지
                    </label>
                </div>
                <button 
                    type="submit" 
                    disabled
                    className="w-3/5 h-1/12 bg-blue-600 text-white font-bold rounded-md cursor-pointer hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed">
                    로그인
                </button>
            </form>
        </div>
    );
}