import Button from "@/app/(tailwind_exam)/_lib/_components/Button";
import { cn } from "@/app/(tailwind_exam)/_lib/cn";
import { clsx } from "clsx";

type Props = React.ComponentProps<"button">;

export function SaveButton({ children }: Props) {
  return <Button variant="primary">{children}</Button>;
}

export function SendButton({ className, ...props }: Props) {
  return (
    <button
      type="button"
      className={clsx(
        "rounded-md bg-primary px-4 py-2 text-primary-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function ShareButton({ className, ...props }: Props) {
  return (
    <button
      type="button"
      className={cn(
        className,
        "rounded-md bg-primary px-4 py-2 text-primary-foreground",
      )}
      {...props}
    />
  );
}
