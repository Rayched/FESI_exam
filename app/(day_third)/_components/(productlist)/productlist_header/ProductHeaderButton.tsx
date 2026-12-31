import { cn } from "@/app/_lib/cn";
import { cva } from "class-variance-authority";

function ProductHeaderButton({children, className, ...props}: React.ComponentProps<"button">){
    return (
        <button
            className={cn(
                "rounded-md px-4 py-2",
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}

export default ProductHeaderButton;