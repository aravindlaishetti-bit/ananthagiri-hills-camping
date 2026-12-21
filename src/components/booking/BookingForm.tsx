"use client";

import { MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { packageOptions } from "@/data/packages";
import type { PackageId } from "@/types";
import { buildEnquiryMessage, whatsappLink } from "@/lib/whatsapp";

interface BookingFormProps {
  id?: string;
  initialPackage?: PackageId;
  title?: string;
  description?: string;
  buttonLabel?: string;
}

type Errors = Partial<Record<"name" | "packageId" | "travelDate" | "guests", string>>;

export function BookingForm({
  id = "booking-enquiry",
  initialPackage = "normal",
  title = "Plan your camping trip",
  description = "Share a few details and your enquiry will open ready to send on WhatsApp.",
  buttonLabel = "Send enquiry on WhatsApp",
}: BookingFormProps) {
  const [name, setName] = useState("");
  const [packageId, setPackageId] = useState<PackageId>(initialPackage);
  const [travelDate, setTravelDate] = useState("");
  const [guests, setGuests] = useState("2");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Errors = {};

    if (name.trim().length < 2) nextErrors.name = "Please enter your name.";
    if (!packageId) nextErrors.packageId = "Please select a package.";
    if (!travelDate) nextErrors.travelDate = "Please choose your travel date.";
    const guestCount = Number(guests);
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 100) {
      nextErrors.guests = "Enter a guest count between 1 and 100.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setOpened(false);
      return;
    }

    const link = whatsappLink(
      buildEnquiryMessage({ name, packageId, travelDate, guests: guestCount, message }),
    );
    window.open(link, "_blank", "noopener,noreferrer");
    setOpened(true);
  }

  const labelClass = "block text-xs font-semibold uppercase tracking-[0.12em] text-ink";
  const errorClass = "mt-1.5 text-xs font-semibold text-ink";

  return (
    <form id={id} onSubmit={handleSubmit} noValidate className="surface-card p-6 sm:p-8">
      <h3 className="text-2xl text-ink sm:text-3xl">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-ink/65">{description}</p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={labelClass}>
            Your name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${id}-name`}
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name"
            className="field"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
            required
          />
          {errors.name ? (
            <p id={`${id}-name-error`} className={errorClass} role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${id}-package`} className={labelClass}>
            Camping package <span aria-hidden="true">*</span>
          </label>
          <select
            id={`${id}-package`}
            value={packageId}
            onChange={(event) => setPackageId(event.target.value as PackageId)}
            className="field"
            aria-invalid={Boolean(errors.packageId)}
            required
          >
            {packageOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${id}-date`} className={labelClass}>
            Travel date <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${id}-date`}
            type="date"
            value={travelDate}
            onChange={(event) => setTravelDate(event.target.value)}
            className="field"
            aria-invalid={Boolean(errors.travelDate)}
            aria-describedby={errors.travelDate ? `${id}-date-error` : undefined}
            required
          />
          {errors.travelDate ? (
            <p id={`${id}-date-error`} className={errorClass} role="alert">
              {errors.travelDate}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${id}-guests`} className={labelClass}>
            Number of guests <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${id}-guests`}
            type="number"
            min="1"
            max="100"
            inputMode="numeric"
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
            className="field"
            aria-invalid={Boolean(errors.guests)}
            aria-describedby={errors.guests ? `${id}-guests-error` : undefined}
            required
          />
          {errors.guests ? (
            <p id={`${id}-guests-error`} className={errorClass} role="alert">
              {errors.guests}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor={`${id}-message`} className={labelClass}>
          Additional message <span className="font-normal normal-case tracking-normal text-ink/45">(optional)</span>
        </label>
        <textarea
          id={`${id}-message`}
          rows={3}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Anything else you would like the team to know?"
          className="field"
        />
      </div>

      <button type="submit" className="btn mt-7 w-full">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        {buttonLabel}
      </button>

      <p className="mt-4 text-xs leading-5 text-ink/65" aria-live="polite">
        {opened
          ? "WhatsApp has opened with your enquiry ready to send. Your booking will be confirmed by the campsite team after availability and payment confirmation."
          : "Your booking will be confirmed by the campsite team after availability and payment confirmation."}
      </p>
    </form>
  );
}



