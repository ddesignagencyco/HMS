import { cn } from "@/lib/utils";

/* Brand mark: KamAsaan — a rounded house outline enclosing an electric plug,
   representing reliable home & electrical maintenance services. */
export function BrandMark({ className, tone = "navy" }: { className?: string; tone?: "navy" | "light" }) {
  const dark = tone === "navy";
  return (
    <span
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-[10px]",
        dark ? "bg-[#eef7f3] text-[#16795A] ring-1 ring-[#16795A]/20" : "bg-white text-[#16795A]",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        {/* House outline with opening at bottom-left for the plug cord */}
        <path d="M5.5 13.5 16 5.2l10.5 8.3v10.2a2.3 2.3 0 0 1-2.3 2.3H16v-4.2" />
        <path d="M5.5 13.5v10.2A2.3 2.3 0 0 0 7.8 26H12" />
        {/* Electric plug inside */}
        <path d="M12.2 17.2h7.6v1.6a3.8 3.8 0 0 1-7.6 0v-1.6z" />
        <path d="M14.2 13.8v3.4M17.8 13.8v3.4" />
      </svg>
    </span>
  );
}
