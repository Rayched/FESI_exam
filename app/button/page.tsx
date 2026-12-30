import { constants } from "buffer";
import clsx from "clsx";
import { cn } from "../_lib/cn";
import Button from "../_lib/_components/Button";

export default function ButtonPage() {
  return (
    <main className="flex h-screen items-center justify-center gap-3">
      <Button variant="primary" size_variants="md" className="bg-btn_bgcolor">Default</Button>
      <Button variant="secondary" size_variants="md">Secondary</Button>
      <Button variant="destructive" size_variants="lg">Destructive</Button>
      <Button variant="outline" size_variants="md">Outline</Button>
      <Button variant="ghost" size_variants="sm">Ghost</Button>
    </main>
  );
}
