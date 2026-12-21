import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GallerySection() {
  return (
    <section id="gallery" className="section-pad bg-paper">
      <div className="container-page">
        <SectionHeading
          eyebrow="Experience gallery"
          title={<>A closer look at life outdoors.</>}
          description="Photographs supplied in the client brochure. Select an image to view it full-screen."
        />
        <div className="mt-10">
          <GalleryGrid />
        </div>
      </div>
    </section>
  );
}



