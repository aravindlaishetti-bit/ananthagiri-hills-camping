import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whatsappLink } from "@/lib/whatsapp";

const FEEDBACK_WHATSAPP_MESSAGE =
  "Hello Ananthagirihills Amazing Camping! I recently visited and would like to share my genuine feedback about my experience.";

export function GuestReviews() {
  return (
    <section id="guest-feedback" className="section-pad overflow-hidden bg-[#FAF8F4] text-[#650B12]">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
          <SectionHeading
            eyebrow="Guest feedback"
            title="Share Your Experience"
            description="We value genuine feedback from our guests. If you have stayed with us, we would love to hear about your experience."
          />

          <Reveal>
            <div className="border border-[#650B12]/12 bg-[#F6E2CD]/35 p-5 sm:p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#650B12]/65">
                For guests who visited
              </p>
              <p className="mt-4 text-sm leading-7 text-[#650B12]/72">
                Your real experience helps future campers understand what to expect. Share your genuine feedback with
                the Ananthagirihills Amazing Camping team on WhatsApp.
              </p>

              <a
                href={whatsappLink(FEEDBACK_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share genuine guest feedback on WhatsApp (opens in a new tab)"
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-3 border border-[#650B12] bg-[#650B12] px-5 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#4f090f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#650B12] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Share Feedback on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <p className="mt-3 text-[11px] leading-6 text-[#650B12]/55">
                Opens WhatsApp with a message you can edit before sending.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.06}>
          <div className="mt-10 border border-[#650B12]/10 bg-[#FAF8F4] p-6 shadow-[0_10px_30px_-24px_rgba(101,11,18,0.25)] sm:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#650B12]/55">
              Genuine guest feedback
            </p>
            <h3 className="mt-4 max-w-2xl font-display text-2xl leading-tight text-[#650B12] sm:text-3xl">
              Real stories from real campers will appear here.
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#650B12]/72">
              We only publish feedback shared by actual guests and approved by the business. No ratings or
              testimonials are fabricated. If you have visited Ananthagirihills Amazing Camping, your genuine
              experience is welcome.
            </p>
            <div className="mt-6 border-t border-[#650B12]/10 pt-5">
              <a
                href={whatsappLink(FEEDBACK_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#650B12] underline decoration-[#650B12]/30 underline-offset-4 transition-colors hover:decoration-[#650B12]"
              >
                Send your feedback on WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
