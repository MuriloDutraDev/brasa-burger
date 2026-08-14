export default function IconBox({ icon: Icon }) {
  return <span className="grid size-11 place-items-center rounded-2xl border border-brand-orange/20 bg-brand-orange/10 text-brand-orange"><Icon size={21} aria-hidden="true" /></span>;
}
