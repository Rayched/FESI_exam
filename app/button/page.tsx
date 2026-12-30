import { constants } from "buffer";
import clsx from "clsx";
import { cn } from "../_lib/cn";
import Button from "../_lib/_components/Button";
import { CVA_Button } from "../_lib/_components/cva-button";

export default function ButtonPage() {
  return (
    <main className="flex h-screen items-center justify-center gap-3">
      <CVA_Button>CVA Button</CVA_Button>
      <Button variant="primary" size_variants="md">Default</Button>
      <Button variant="secondary" size_variants="md">Secondary</Button>
      <Button variant="destructive" size_variants="lg">Destructive</Button>
      <Button variant="outline" size_variants="md">Outline</Button>
      <Button variant="ghost" size_variants="sm">Ghost</Button>
    </main>
  );
}
