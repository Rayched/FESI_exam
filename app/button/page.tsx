import { constants } from "buffer";
import clsx from "clsx";
import { cn } from "../_lib/cn";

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

/*
  버튼 토큰: S03에서 만든 버튼 세 개의 색을 토큰으로 바꾸고, 두 개를 더하기
  | 이름        | 배경    | 글자    |
  | primary     | #0f172a | #ffffff |
  | secondary   | #f1f5f9 | #0f172a |
  | destructive | #ef4444 | #ffffff |

  - border: #e2e8f0 (Outline의 테두리)
  - muted: #f1f5f9 (Outline과 Ghost에 마우스를 올렸을 때 배경)
  - Default, Secondary, Destructive는 마우스를 올리면 조금 투명해짐
*/

const Button = ({variant, disabled, size_variants, className, children}: ButtonProps) => {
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

export default function ButtonPage() {
  return (
    <main className="flex h-screen items-center justify-center gap-3">
      <Button variant="primary" size_variants="md" className="bg-highlight-color">Default</Button>
      <Button variant="secondary" size_variants="md">Secondary</Button>
      <Button variant="destructive" size_variants="lg">Destructive</Button>
      <Button variant="outline" size_variants="md">Outline</Button>
      <Button variant="ghost" size_variants="sm">Ghost</Button>
    </main>
  );
}
