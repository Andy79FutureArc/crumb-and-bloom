"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import {
  CUSTOM_CATEGORIES,
  CUSTOM_OCCASIONS,
  STORE_CONTACT,
} from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

interface SubmittedEnquiry {
  name: string;
  contact: string;
  occasion: string;
  category: string;
  preferredDate: string;
  servings: string;
  notes: string;
}

export function CustomEnquiryForm() {
  const searchParams = useSearchParams();
  const initialOccasion = searchParams.get("occasion") ?? "birthday";
  const initialCategory = searchParams.get("category") ?? "cake-designs";

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [occasion, setOccasion] = useState(initialOccasion);
  const [category, setCategory] = useState(initialCategory);
  const [preferredDate, setPreferredDate] = useState("");
  const [servings, setServings] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !contact.trim() || !preferredDate) {
      setError(
        "Please provide your name, phone or email contact, and preferred event date.",
      );
      return;
    }

    setError(null);
    setSubmitted({
      name: name.trim(),
      contact: contact.trim(),
      occasion,
      category,
      preferredDate,
      servings: servings.trim() || "TBD",
      notes: notes.trim() || "None provided",
    });
  };

  if (submitted) {
    return (
      <GlassCard variant="blur" className="p-7 sm:p-9">
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="mt-1 h-7 w-7 shrink-0 text-gold"
            aria-hidden="true"
          />
          <div>
            <span className="inline-block rounded-full border border-cream/30 bg-chocolate/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cream/90">
              Release A Prototype Preview
            </span>
            <h2 className="font-display-editorial mt-3 text-3xl font-semibold italic text-cream">
              Enquiry Captured Locally
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-cream/85">
              This prototype preview does not transmit data or confirm a bakery
              booking yet. Live enquiry submission, admin quotation, and
              Razorpay advance payments activate in Stage 9.
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-cream/20 bg-chocolate/35 p-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="text-cream/65">Name</dt>
                <dd className="mt-0.5 font-semibold text-cream">
                  {submitted.name}
                </dd>
              </div>
              <div>
                <dt className="text-cream/65">Contact</dt>
                <dd className="mt-0.5 font-semibold text-cream">
                  {submitted.contact}
                </dd>
              </div>
              <div>
                <dt className="text-cream/65">Occasion</dt>
                <dd className="mt-0.5 font-semibold capitalize text-cream">
                  {submitted.occasion}
                </dd>
              </div>
              <div>
                <dt className="text-cream/65">Category</dt>
                <dd className="mt-0.5 font-semibold text-cream">
                  {submitted.category}
                </dd>
              </div>
              <div>
                <dt className="text-cream/65">Preferred Date</dt>
                <dd className="mt-0.5 font-semibold text-cream">
                  {submitted.preferredDate}
                </dd>
              </div>
              <div>
                <dt className="text-cream/65">Quantity / Servings</dt>
                <dd className="mt-0.5 font-semibold text-cream">
                  {submitted.servings}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                variant="cream"
                size="md"
                onClick={() => setSubmitted(null)}
              >
                Edit Prototype Request
              </Button>
              <Button href="/" variant="glass" size="md">
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard variant="blur" className="p-6 sm:p-8">
      <div className="mb-6 rounded-2xl border border-cream/25 bg-chocolate/35 px-4 py-3 text-xs leading-relaxed text-cream/85">
        <strong>Prototype Notice (Stage 5):</strong> Enquiry validation and
        occasion prefilling are active for Release A preview. Backend storage,
        quotations, and advance payment links activate in Stage 9.
      </div>

      {error ? (
        <div
          role="alert"
          className="mb-5 rounded-2xl border border-gold/60 bg-chocolate-deep/80 px-4 py-3 text-sm text-cream"
        >
          {error}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="custom-name"
              className="block text-xs font-semibold uppercase tracking-wider text-cream/85"
            >
              Your Name *
            </label>
            <input
              id="custom-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="mt-2 min-h-[44px] w-full rounded-2xl border border-cream/30 bg-chocolate/35 px-4 py-2.5 text-sm text-cream placeholder:text-cream/45 focus:border-cream focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="custom-contact"
              className="block text-xs font-semibold uppercase tracking-wider text-cream/85"
            >
              Phone / WhatsApp or Email *
            </label>
            <input
              id="custom-contact"
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="[PLACEHOLDER] Phone or email"
              className="mt-2 min-h-[44px] w-full rounded-2xl border border-cream/30 bg-chocolate/35 px-4 py-2.5 text-sm text-cream placeholder:text-cream/45 focus:border-cream focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="custom-occasion"
              className="block text-xs font-semibold uppercase tracking-wider text-cream/85"
            >
              Occasion
            </label>
            <select
              id="custom-occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="mt-2 min-h-[44px] w-full rounded-2xl border border-cream/30 bg-chocolate px-4 py-2.5 text-sm text-cream focus:border-cream focus:outline-none"
            >
              {CUSTOM_OCCASIONS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label} [PLACEHOLDER]
                </option>
              ))}
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="custom-category"
              className="block text-xs font-semibold uppercase tracking-wider text-cream/85"
            >
              Bake Category
            </label>
            <select
              id="custom-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-2 min-h-[44px] w-full rounded-2xl border border-cream/30 bg-chocolate px-4 py-2.5 text-sm text-cream focus:border-cream focus:outline-none"
            >
              {CUSTOM_CATEGORIES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label} [PLACEHOLDER]
                </option>
              ))}
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="custom-date"
              className="block text-xs font-semibold uppercase tracking-wider text-cream/85"
            >
              Preferred Date *
            </label>
            <input
              id="custom-date"
              type="date"
              required
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="mt-2 min-h-[44px] w-full rounded-2xl border border-cream/30 bg-chocolate/35 px-4 py-2.5 text-sm text-cream focus:border-cream focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="custom-servings"
              className="block text-xs font-semibold uppercase tracking-wider text-cream/85"
            >
              Estimated Quantity / Servings
            </label>
            <input
              id="custom-servings"
              type="text"
              value={servings}
              onChange={(e) => setServings(e.target.value)}
              placeholder="e.g., 2 kg or 24 pieces [TBD]"
              className="mt-2 min-h-[44px] w-full rounded-2xl border border-cream/30 bg-chocolate/35 px-4 py-2.5 text-sm text-cream placeholder:text-cream/45 focus:border-cream focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="custom-notes"
            className="block text-xs font-semibold uppercase tracking-wider text-cream/85"
          >
            Flavour, Theme &amp; Dietary Notes
          </label>
          <textarea
            id="custom-notes"
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="[PLACEHOLDER] Share flavours, colours, allergies, or pickup/delivery preferences..."
            className="mt-2 w-full rounded-2xl border border-cream/30 bg-chocolate/35 px-4 py-3 text-sm text-cream placeholder:text-cream/45 focus:border-cream focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <Button type="submit" variant="cream" size="lg">
            <span>Preview Custom Enquiry</span>
            <Send className="h-4 w-4" aria-hidden="true" />
          </Button>

          <Button href={STORE_CONTACT.whatsappHref} variant="glass" size="md">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{STORE_CONTACT.whatsappLabel}</span>
          </Button>
        </div>
      </form>
    </GlassCard>
  );
}
