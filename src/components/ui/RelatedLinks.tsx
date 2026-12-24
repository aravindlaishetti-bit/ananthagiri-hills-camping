import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface RelatedLink {
  label: string;
  href: string;
}

interface RelatedLinksProps {
  links: RelatedLink[];
  title?: string;
}

export function RelatedLinks({
  links,
  title = "Plan your stay",
}: RelatedLinksProps) {
  return (
    <section aria-label={title} className="border-t border-ink/10 bg-cream">
      <div className="container-page flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-ink/55">
          {title}
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
            >
              {link.label}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
