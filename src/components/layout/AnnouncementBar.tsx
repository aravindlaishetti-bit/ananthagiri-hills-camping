
import { business } from "@/data/business";

export function AnnouncementBar() {
  if (!business.announcement.enabled) return null;

  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-9 items-center justify-center border-b border-ink bg-paper px-4 text-center text-[0.68rem] font-medium tracking-[0.08em] text-ink sm:text-xs">
      <span>{business.announcement.text}</span>
    </div>
  );
}
