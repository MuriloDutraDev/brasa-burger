import { cn } from "../../utils/cn";

export default function Badge({ children, className }) {
  return <span className={cn("inline-flex rounded-full border border-brand-orange/25 bg-brand-orange/10 px-3 py-1 text-xs font-bold uppercase tracking-[.14em] text-brand-orange", className)}>{children}</span>;
}
