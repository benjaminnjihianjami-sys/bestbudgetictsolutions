import { cn } from "@/lib/utils";

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center rounded-full bg-brand/10 px-2.5 py-1 text-xs font-bold text-brand", className)}>
      {children}
    </span>
  );
}
