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
}

export function PageHero({ eyebrow, title, description, image, imageAlt, path, crumbs }: PageHeroProps) {
  const schemaItems = [
    { name: "Home", path: "/" },
    ...crumbs.map((crumb) => ({ name: crumb.label, path: crumb.href ?? path })),
  ];

  return (
    <section className="border-b border-ink bg-paper pt-28 sm:pt-32 lg:pt-36">
      <JsonLd
        id={`breadcrumb-schema-${path.replace(/\//g, "-") || "home"}`}
        data={breadcrumbSchema(schemaItems)}
      />

      <div className="container-page grid items-center gap-10 pb-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-20">
        <div>
          <Breadcrumbs items={crumbs} />
          <span className="eyebrow mt-10">{eyebrow}</span>
          <h1 className="page-title mt-5 max-w-3xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-ink/65 sm:text-lg sm:leading-8">{description}</p>
        </div>

        <div className="image-frame aspect-[16/10] w-full">
          <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 46vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}



