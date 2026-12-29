import { business } from "@/data/business";
import { formatInr, getPackage } from "@/data/packages";
import type { PackageId } from "@/types";

export interface BookingEnquiry {
  name: string;
  packageId: PackageId;
  travelDate: string;
  guests: number | string;
  message?: string;
}

function packagePriceSummary(packageId: PackageId): string {
  const selected = getPackage(packageId);

  if (selected.id === "budget") {
    return "Adult: ₹1,600, Child: ₹900";
  }

  if (selected.id === "normal") {
    return "Adult: ₹2,000, Child: ₹1,200";
  }

  return `${formatInr(selected.price)} per person`;
}

export function buildEnquiryMessage(enquiry: BookingEnquiry): string {
  const selected = getPackage(enquiry.packageId);
  const lines = [
    "Hello Ananthagirihills Amazing Camping!",
    "",
    "I would like to enquire about camping.",
    "",
    `Name: ${enquiry.name.trim()}`,
    `Package: ${selected.name} (${packagePriceSummary(selected.id)})`,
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
  if (packageId === "new-year") {
    const selected = getPackage("new-year");
    return whatsappLink(
      `Hello Ananthagirihills Amazing Camping! I would like to enquire about ${selected.name} 2027 at ${formatInr(selected.price)} per person. Please share availability, food menu and booking details.`,
    );
  }

  if (packageId === "new-year-grand") {
    return "https://wa.me/916305519393?text=Hello%20Ananthagirihills%20Amazing%20Camping!%20I%20would%20like%20to%20enquire%20about%20New%20Year%20Ananthagiri%20Hills%20Package%20(%E2%82%B92%2C599%20per%20person).%20Please%20share%20availability%2C%20inclusions%20and%20booking%20details.";
  }

  if (packageId === "budget") {
    return whatsappLink(
      "Hello Ananthagirihills Amazing Camping! I would like to enquire about Normal Camping. Adult: ₹1,600, Child: ₹900. Please share availability and booking details.",
    );
  }

  if (packageId === "normal") {
    return whatsappLink(
      "Hello Ananthagirihills Amazing Camping! I would like to enquire about Lake View Camping. Adult: ₹2,000, Child: ₹1,200. Please share availability and booking details.",
    );
  }

  const selected = getPackage(packageId);
  return whatsappLink(
    `Hello Ananthagirihills Amazing Camping! I would like to enquire about ${selected.name} (${packagePriceSummary(packageId)}). Please share availability, inclusions and booking details.`,
  );
}

export function genericEnquiryLink(topic: string): string {
  return whatsappLink(
    `Hello Ananthagirihills Amazing Camping! I would like to know more about ${topic}. Please share the details.`,
  );
}
