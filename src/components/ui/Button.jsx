import { cn } from "../../utils/cn";

const variants = {
  primary: "bg-brand-orange text-white hover:bg-orange-500 shadow-[0_10px_30px_rgba(244,106,31,.16)]",
  secondary: "border border-border bg-card text-text-primary hover:border-brand-orange/60",
  ghost: "text-text-primary hover:bg-white/5",
  whatsapp: "bg-[#25D366] text-[#07150b] hover:bg-[#43df7c]",
};

const sizes = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-12 px-5 text-sm",
  lg: "min-h-14 px-7 text-base",
};

export default function Button({ variant = "primary", size = "md", href, target, rel, icon: Icon, children, className, ...props }) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition duration-300 hover:-translate-y-0.5 hover:scale-[1.015] active:translate-y-0 active:scale-[.985] disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange",
    variants[variant],
    sizes[size],
    className,
  );

  if (href) {
    return <a className={classes} href={href} target={target} rel={rel}>{Icon && <Icon aria-hidden="true" size={18} className="transition-transform duration-200 group-hover:translate-x-[3px]" />}{children}</a>;
  }

  return <button className={classes} type="button" {...props}>{Icon && <Icon aria-hidden="true" size={18} className="transition-transform duration-200 group-hover:translate-x-[3px]" />}{children}</button>;
}
