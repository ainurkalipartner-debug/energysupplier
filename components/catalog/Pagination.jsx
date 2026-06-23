import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ basePath, sub, page, totalPages }) {
  if (totalPages <= 1) return null;

  const hrefFor = (p) => {
    const params = new URLSearchParams();
    if (sub) params.set("sub", sub);
    if (p > 1) params.set("page", String(p));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  const pages = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) pages.push(p);
    else if (pages[pages.length - 1] !== "…") pages.push("…");
  }

  return (
    <nav className="flex items-center justify-center gap-1.5 mt-10" aria-label="Пагинация">
      <Link
        href={hrefFor(Math.max(1, page - 1))}
        aria-disabled={page === 1}
        className={`chip-light !px-2.5 ${page === 1 ? "pointer-events-none opacity-40" : ""}`}
      >
        <ChevronLeft size={14} />
      </Link>
      {pages.map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className="px-2 text-[#8993a8] text-sm">
            …
          </span>
        ) : (
          <Link key={p} href={hrefFor(p)} className={`chip-light !px-3.5 ${p === page ? "active" : ""}`}>
            {p}
          </Link>
        )
      )}
      <Link
        href={hrefFor(Math.min(totalPages, page + 1))}
        aria-disabled={page === totalPages}
        className={`chip-light !px-2.5 ${page === totalPages ? "pointer-events-none opacity-40" : ""}`}
      >
        <ChevronRight size={14} />
      </Link>
    </nav>
  );
}
