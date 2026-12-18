"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Icon } from "@/components/Icon";
import { WA_MESSAGES, waLink } from "@/data/site";

const Stepper = dynamic(() => import("@/components/Stepper").then((m) => m.default), { ssr: false });
const Step = dynamic(() => import("@/components/Stepper").then((m) => m.Step), { ssr: false });

type Status = "idle" | "submitting" | "success" | "whatsapp" | "error";

const inputClasses =
  "field w-full";

const EMPTY_FORM = {
  website: "", // honeypot
  name: "",
  company: "",
  email: "",
  phone: "",
  details: "",
};

export function CorporateLeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fields, setFields] = useState(EMPTY_FORM);
  // Stepper collapses to just its checkmarks once a step completes, with no
  // way to reopen it from outside — bumping this key remounts it fresh
  // (back to step 1) so a failed submission can actually be retried.
  const [attempt, setAttempt] = useState(0);

  function setField(key: keyof typeof EMPTY_FORM, value: string) {
    setFields((prev) => ({ ...prev, [key]: value }));
  }

  function retry() {
    setStatus("idle");
    setErrorMessage("");
    setAttempt((a) => a + 1);
  }

  async function handleSubmit() {
    if (!fields.name.trim() || !fields.email.trim() || !fields.details.trim()) {
      setErrorMessage("Name, email, and details are required — go back and fill those in.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/corporate-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      // Our side failed, not the visitor: hand the enquiry to WhatsApp rather
      // than lose it. A link, because browsers block a window opened after a
      // network request.
      if (res.status >= 500) {
        setStatus("whatsapp");
        return;
      }
      const json = await res.json();
      if (!res.ok) {
        setErrorMessage(json.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
      setFields(EMPTY_FORM);
    } catch {
      setStatus("whatsapp");
    }
  }

  if (status === "whatsapp") {
    return (
      <div className="border border-gray-200 p-10 text-center" role="status">
        <h3 className="font-headline text-xl text-black mb-2">One more tap.</h3>
        <p className="font-body text-gray-600 max-w-sm mx-auto mb-6">
          Your enquiry has not been sent yet. Open WhatsApp and it will be
          filled in, ready for you to send.
        </p>
        <a
          href={waLink(WA_MESSAGES.corporateEnquiry(fields))}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          Send on WhatsApp
        </a>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="border border-gray-200 p-10 text-center">
        <Icon name="check" size={32} className="text-primary-deep mx-auto mb-4" />
        <h3 className="font-headline text-xl text-black mb-2">Request sent.</h3>
        <p className="font-body text-gray-600 max-w-sm mx-auto">
          Check your inbox for a confirmation — we&apos;ll follow up personally
          within a day or two.
        </p>
      </div>
    );
  }

  return (
    // Pulled out to cancel Stepper's own 2rem inner padding so the fields
    // line up with the text column above. The mobile pull is tied to the page
    // margin token (16px) because a hard -mx-6 over-pulled it and bled 8px
    // past each edge.
    <div className="-mx-margin-mobile md:-mx-10">
      {/* Honeypot — hidden from real visitors, catches bots that fill every field. */}
      <input
        type="text"
        value={fields.website}
        onChange={(e) => setField("website", e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] w-px h-px opacity-0"
        aria-hidden="true"
      />

      <Stepper key={attempt} onFinalStepCompleted={handleSubmit} backButtonText="Back" nextButtonText="Next">
        <Step>
          <h3 className="font-headline text-xs uppercase tracking-widest text-gray-600 mb-4">
            Who are we talking to?
          </h3>
          <div className="space-y-4">
            <input
              type="text"
              value={fields.name}
              onChange={(e) => setField("name", e.target.value)}
              placeholder="Your name"
              className={inputClasses}
            />
            <input
              type="text"
              value={fields.company}
              onChange={(e) => setField("company", e.target.value)}
              placeholder="Company / organization (optional)"
              className={inputClasses}
            />
          </div>
        </Step>

        <Step>
          <h3 className="font-headline text-xs uppercase tracking-widest text-gray-600 mb-4">
            How do we reach you?
          </h3>
          <div className="space-y-4">
            <input
              type="email"
              value={fields.email}
              onChange={(e) => setField("email", e.target.value)}
              placeholder="Email address"
              className={inputClasses}
            />
            <input
              type="tel"
              value={fields.phone}
              onChange={(e) => setField("phone", e.target.value)}
              placeholder="Phone (optional)"
              className={inputClasses}
            />
          </div>
        </Step>

        <Step>
          <h3 className="font-headline text-xs uppercase tracking-widest text-gray-600 mb-4">
            What are you looking for?
          </h3>
          <textarea
            value={fields.details}
            onChange={(e) => setField("details", e.target.value)}
            rows={4}
            placeholder="Volume, occasion, timeline — whatever you've got."
            className={`${inputClasses} resize-none`}
          />
        </Step>
      </Stepper>

      {status === "submitting" && (
        <p className="font-body text-sm text-gray-500 text-center mt-4">Sending…</p>
      )}
      {status === "error" && (
        <div className="text-center mt-4">
          <p className="font-body text-sm text-red-600 mb-2">{errorMessage}</p>
          <button
            type="button"
            onClick={retry}
            className="font-headline text-sm text-black underline underline-offset-2"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}
