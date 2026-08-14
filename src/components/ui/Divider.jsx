import { cn } from "../../utils/cn";

export default function Divider({ className }) {
  return <div className={cn("h-px w-full bg-gradient-to-r from-transparent via-border to-transparent", className)} aria-hidden="true" />;
}
