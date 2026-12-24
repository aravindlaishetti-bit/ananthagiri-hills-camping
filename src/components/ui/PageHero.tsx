import Image from "next/image";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/jsonld";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  path: string;
  crumbs: { label: string; href?: string }[];
  compact?: boolean;
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  path,
  crumbs,
  compact = false,
}: PageHeroProps) {
  const schemaItems = [
    { name: "Home", path: "/" },
    ...crumbs.map((crumb) => ({ name: crumb.label, path: crumb.href ?? path })),
  ];

  return (
    <section
      className={`border-b border-ink bg-paper ${
        compact ? "pt-24 sm:pt-28" : "pt-28 sm:pt-32 lg:pt-36"
      }`}
    >
      <JsonLd
        id={`breadcrumb-schema-${path.replace(/\//g, "-") || "home"}`}
        data={breadcrumbSchema(schemaItems)}
      />

      <div
        className={`container-page grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 ${
          compact ? "pb-10 sm:pb-12" : "pb-14 lg:pb-20"
        }`}
      >
        <div>
          <Breadcrumbs items={crumbs} />
          <span className={`eyebrow ${compact ? "mt-6" : "mt-10"}`}>{eyebrow}</span>
          <h1 className={`${compact ? "display-title" : "page-title"} mt-4 max-w-3xl`}>
            {title}
          </h1>
          <p
            className={`max-w-2xl leading-7 text-ink/65 sm:text-lg sm:leading-8 ${
              compact ? "mt-4 text-sm" : "mt-6 text-base"
            }`}
          >
            {description}
          </p>
        </div>

        <div
          className={`image-frame w-full ${
            compact ? "aspect-[16/9]" : "aspect-[16/10]"
          }`}
        >
          <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 46vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}



