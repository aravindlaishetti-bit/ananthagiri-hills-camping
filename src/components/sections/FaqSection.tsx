import { Plus } from "lucide-react";
import { faqs } from "@/data/faqs";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection({ limit }: { limit?: number }) {
  const items = limit ? faqs.slice(0, limit) : faqs;

  return (
    <section id="faq" className="section-pad bg-paper">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Questions, answered"
            title={<>Everything you need to know before you go.</>}
            description="Clear answers about pricing, activities, meals, timings and how booking works."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="divide-y divide-ink/20 border-y border-ink/20">
            {items.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left text-base font-semibold text-ink marker:hidden sm:text-lg">
                  <span>{item.question}</span>
                  <Plus
                    className="mt-0.5 h-4 w-4 shrink-0 text-ink transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/65">{item.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}



