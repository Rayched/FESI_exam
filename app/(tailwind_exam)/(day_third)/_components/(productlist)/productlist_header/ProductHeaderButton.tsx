import { cn } from "@/app/(tailwind_exam)/_lib/cn";

const ButtonVariants = {
    LoginBtn: "border border-border hover:bg-muted",
    SignupBtn: "bg-primary text-white hover:opacity-90",
    SearchBtn: "bg-primary_bgcolor text-secondary_bgcolor shrink-0 opacity-90"
}

interface I_ProductHeaderButton {
    btnId: keyof typeof ButtonVariants
    children: React.ReactNode;
};

function ProductHeaderButton({btnId, children}: I_ProductHeaderButton){
    return (
        <button
            className={cn(
                "rounded-md px-4 py-2",
                ButtonVariants[btnId]
            )}
        >
            {children}
        </button>
    );
}

export default ProductHeaderButton;