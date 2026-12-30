import { cva, VariantProps } from "class-variance-authority";
import { cn } from "../cn";

/**
 * 기존에 객체로 작성해뒀던 style 설정들을
 * 좀더 깔끔한 형태로 다듬어주는 편의 기능
 */
const buttonVariants = cva("rounded-md", {
    variants: {
        variant: {
            primary: "bg-celeste-green text-primary_color hover:opacity-80",
            secondary: "bg-secondary_bgcolor text-primary_bgcolor hover:opacity-50",
            destructive: "bg-destructive_bgcolor text-primary_color hover:opacity-80"
        },
        size: {
            sm: "px-2 py-1 text-sm",
            md: "px-4 py-2 text-base",
            lg: "px-6 py-3 text-lg",
            full: "w-full"
        }
    }
});

type ButtonProps = React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

export const CVA_Button = ({
    variant = "primary", size = "md", disabled, className, children
}: ButtonProps) => {
    return (
        <button
            className={
                cn(
                    "rounded-md",
                    buttonVariants({variant, size}),
                    disabled && "cursor-not-allowed opacity-40",
                    className
                )
            }
        >
            {children}
        </button>
    );
}