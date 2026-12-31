// S02 코드 3의 배지에 종류를 더하고, 색을 S05의 토큰으로 바꿔 둠

import { cn } from "@/app/(tailwind_exam)/_lib/cn";
import { cva } from "class-variance-authority";

const Variants = cva(
  "rounded-md", {
    variants: {
      variant: {
        primary: "bg-primary_bgcolor text-primary_color",
        secondary: "bg-secondary_bgcolor text-primary_bgcolor",
        destructive: "bg-destructive_bgcolor text-primary_color",
        outline: "border border-btn_border"
      },
    }
  }
)
const badgeVariant = {
  /*
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  destructive: "bg-destructive text-destructive-foreground",
  outline: "border border-border",
  */
  primary: "bg-primary_bgcolor text-primary_color",
  secondary: "bg-secondary_bgcolor text-primary_bgcolor",
  destructive: "bg-destructive_bgcolor text-primary_color",
  outline: "border border-btn_border"
};

type BadgeProps = React.ComponentProps<"span"> & {
  variant?: keyof typeof badgeVariant;
};

export function Badge({ variant = "primary", children, className }: BadgeProps) {
  return (
    <span 
      className={cn(
        "rounded-xl px-3 py-1",
        badgeVariant[variant],
        className 
      )}
    >
      {children}
    </span>
  );
}
