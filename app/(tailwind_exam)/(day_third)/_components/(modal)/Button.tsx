import { cn } from "@/app/(tailwind_exam)/_lib/cn";

const buttonVariants = {
  primary: "bg-primary_bgcolor text-primary_color hover:opacity-80",
  secondary: "bg-secondary_bgcolor text-primary_bgcolor hover:opacity-80",
  destructive: "bg-destructive_bgcolor text-primary_color hover:opacity-80",
  outline: "border border-btn_border text-gray-900 hover:bg-btn_hover_bgcolor",
  ghost: "hover:btn_hover_bgcolor",
};

const buttonSizes = {
  sm: "px-3 py-1 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

type ButtonProps = React.ComponentProps<"button"> & {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
};

function ModalButton({
    variant = "primary", 
    size = "md", 
    disabled, 
    className, 
    ...props
}: ButtonProps){
    return (
        <button
            className={cn(
                "rounded-md",
                buttonSizes[size],
                buttonVariants[variant],
                size == "md" && variant == "destructive" ? "shadow-lg" : "",
                disabled && "cursor-not-allowed opacity-40",
                className,
            )}
        {...props}
        />
    );
}

export default ModalButton;