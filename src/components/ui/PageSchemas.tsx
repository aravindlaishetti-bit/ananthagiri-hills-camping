import { JsonLd } from "@/components/ui/JsonLd";
import { webPageSchema } from "@/lib/jsonld";

interface PageSchemasProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}

export function PageSchemas(props: PageSchemasProps) {
  return <JsonLd id="webpage-schema" data={webPageSchema(props)} />;
}
