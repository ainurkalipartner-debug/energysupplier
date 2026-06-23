import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHero({ crumbs = [], title, subtitle, meta }) {
  return (
    <div className="relative bg-graphite-900 noise overflow-hidden pt-32 md:pt-40 pb-14 md:pb-16">
      <div className="absolute inset-0 bg-tech-grid-sm opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <span className="orb orb-cyan w-[30rem] h-[30rem] -top-32 -right-20 opacity-40 pointer-events-none" />
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 flex-wrap mb-6 display-mono text-[10.5px]">
            <Link href="/" className="text-silver-500 hover:text-cyan-300 transition-colors">
              Главная
            </Link>
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight size={11} className="text-steel-600" />
                {c.href ? (
                  <Link href={c.href} className="text-silver-500 hover:text-cyan-300 transition-colors truncate max-w-[16rem]">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-cyan-400 truncate max-w-[20rem]">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <h1 className="headline text-white text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] max-w-3xl">
          {title}
        </h1>
        {subtitle && <p className="text-silver-400 mt-5 max-w-2xl text-base md:text-lg leading-relaxed">{subtitle}</p>}
        {meta && <div className="mt-6 flex flex-wrap items-center gap-4">{meta}</div>}
      </div>
    </div>
  );
}
