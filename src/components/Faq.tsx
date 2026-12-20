export function Faq({ items, dark = false }: { items: { q: string; a: string }[]; dark?: boolean }) {
  return (
    <div className={`mx-auto max-w-[860px] divide-y ${dark ? "divide-white/15" : "divide-navy/10"}`}>
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer items-center justify-between gap-6 text-[19px]">
            {f.q}
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition group-open:rotate-45 ${dark ? "border-white/30" : "border-navy/20"}`}>+</span>
          </summary>
          <p className={`mt-3 max-w-[720px] text-[16px] leading-relaxed ${dark ? "text-white/70" : "text-navy/65"}`}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
