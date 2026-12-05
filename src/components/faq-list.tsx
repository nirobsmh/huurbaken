import { Plus } from "lucide-react";

type Item = { q: string; a: string };

/** Questions as native <details>: keyboard and screen-reader friendly, and no JavaScript. */
export function FaqList({ items, className = "" }: { items: Item[]; className?: string }) {
  return (
    <div className={`divide-y divide-navy/10 border-y border-navy/10 ${className}`}>
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {item.q}
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white ring-1 ring-navy/10 transition-transform group-open:rotate-45">
              <Plus aria-hidden="true" className="size-4" />
            </span>
          </summary>
          <p className="-mt-1 max-w-2xl pr-14 pb-6 text-slate">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
