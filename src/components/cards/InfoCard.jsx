import IconBox from "../ui/IconBox";

export default function InfoCard({ icon, title, children }) {
  return <article className="rounded-3xl border border-border bg-card p-6"><IconBox icon={icon} /><h3 className="mt-5 font-bold">{title}</h3><div className="mt-2 leading-7 text-text-secondary">{children}</div></article>;
}
