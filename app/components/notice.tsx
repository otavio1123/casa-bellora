import { Info } from "lucide-react";

export function Notice({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p className={`flex max-w-[60ch] gap-3 border-l-2 border-gold-500 pl-4 leading-7 ${className}`}>
      <Info aria-hidden="true" className="mt-1 size-5 shrink-0 text-olive-900" />
      <span>{children}</span>
    </p>
  );
}
