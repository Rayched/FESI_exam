import { cn } from "../cn";

const ButtonVariants = {
  primary: "bg-primary_bgcolor text-primary_color hover:opacity-80",
  secondary: "bg-secondary_bgcolor text-primary_bgcolor hover:opacity-50",
  destructive: "bg-destructive_bgcolor text-primary_color hover:opacity-80",
  outline: "border border-btn_border px-4 py-2 text-gray-900 hover:bg-btn_hover_bgcolor",
  ghost: "hover:bg-btn_hover_bgcolor"
};

const SizeVariants = {
  sm: "px-2 py-1 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg"
};

interface ButtonProps extends React.ComponentProps<"button">{
  variant: keyof typeof ButtonVariants;
  size_variants?: keyof typeof SizeVariants;
  children: React.ReactNode;
};

export default function Button({variant, disabled, size_variants, className, children}: ButtonProps){
  return (
    <button 
      className={cn(
        "rounded-md",
        ButtonVariants[variant],
        size_variants && SizeVariants[size_variants],
        disabled && "opacity-80",
        className
        )
      }>
        {children}
    </button>
  );
};