import { business } from "@/data/business";
import { getPackage } from "@/data/packages";
import type { PackageId } from "@/types";

export interface BookingEnquiry {
  name: string;
  packageId: PackageId;
  travelDate: string;
  guests: number | string;
  message?: string;
}

export function buildEnquiryMessage(enquiry: BookingEnquiry): string {
  const selected = getPackage(enquiry.packageId);
  const lines = [
    "Hello Ananthagiri Hills Camping!",
    "",
    "I would like to enquire about camping.",
    "",
    `Name: ${enquiry.name.trim()}`,
    `Package: ${selected.name} (â‚¹${selected.price.toLocaleString("en-IN")} per person)`,
    `Travel Date: ${enquiry.travelDate.trim() || "Not specified"}`,
    `Guests: ${enquiry.guests}`,
  ];

  if (enquiry.message?.trim()) {
    lines.push("", `Additional message: ${enquiry.message.trim()}`);
  }

  lines.push(
    "",
    "Please share availability, package inclusions and booking/payment details.",
    "Your booking will be confirmed by the campsite team after availability and payment confirmation.",
  );

  return lines.join("\n");
}

export function whatsappLink(message?: string): string {
  if (!message) return business.whatsappBase;
  return `${business.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function bookingWhatsappLink(enquiry: BookingEnquiry): string {
  return whatsappLink(buildEnquiryMessage(enquiry));
}

export function packageWhatsappLink(packageId: PackageId): string {
  return whatsappLink(
    `Hello Ananthagiri Hills Camping! I would like to enquire about ${getPackage(packageId).name} (â‚¹${getPackage(packageId).price.toLocaleString("en-IN")} per person). Please share availability, inclusions and booking details.`,
  );
}

export function genericEnquiryLink(topic: string): string {
  return whatsappLink(
    `Hello Ananthagiri Hills Camping! I would like to know more about ${topic}. Please share the details.`,
  );
}

