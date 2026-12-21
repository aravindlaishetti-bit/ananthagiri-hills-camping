import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Clock3, Users } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { campingPackages } from "@/data/packages";
import { packageWhatsappLink } from "@/lib/whatsapp";

export function PackagesSection() {
  return (
    <section id="packages" className="section-pad bg-white">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#171717]/55">
              FIND YOUR ESCAPE
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-tight tracking-tight text-[#171717] sm:text-5xl">
              Choose your camping experience.
            </h2>
            <p className="mt-4 text-sm text-[#171717]/60">
              Five ways to experience the beauty of Ananthagiri Hills.
            </p>
          </div>

          <Link
            href="/packages"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#171717] underline underline-offset-8"
          >
            Explore packages <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {campingPackages.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <article className="group flex h-full flex-col bg-white">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#171717]/5">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {item.badge && (
                    <span className="absolute left-4 top-4 bg-white px-4 py-2 text-[9px] font-bold uppercase tracking-widest text-[#171717]">
                      {item.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col border border-t-0 border-[#171717]/15 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-medium leading-snug text-[#171717] sm:text-2xl">
                      {item.name}
                    </h3>
                    <div className="shrink-0 text-right">
                      <p className="font-display text-2xl text-[#171717]">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                      <p className="text-[9px] uppercase tracking-widest text-[#171717]/55">
                        Per person
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-[#171717]/65">
                    {item.description}
                  </p>

                  <div className="mt-5 space-y-3 border-y border-[#171717]/10 py-4">
                    <div className="flex items-center gap-2 text-xs text-[#171717]/75">
                      <Clock3 className="h-4 w-4 shrink-0" />
                      <span>{item.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#171717]/75">
                      <Users className="h-4 w-4 shrink-0" />
                      <span>Group size: {item.groupSize}</span>
                    </div>
                  </div>

                  {item.included.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.included.slice(0, 3).map((feature) => (
                        <span
                          key={feature}
                          className="border border-[#171717]/15 px-3 py-2 text-[10px] font-medium text-[#171717]/70"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  )}

                  <a
                    href={packageWhatsappLink(item.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto mt-7 inline-flex min-h-12 items-center justify-center gap-2 bg-[#171717] px-5 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#333333]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Book now on WhatsApp
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
