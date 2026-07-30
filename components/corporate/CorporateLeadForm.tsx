"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "w-full border border-gray-300 bg-white px-4 py-3 font-body text-black placeholder:text-gray-400 focus:outline-none focus:border-black transition-colors";

export function CorporateLeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/corporate-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMessage(json.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-gray-200 p-10 text-center">
        <Icon name="check" size={32} className="text-primary-deep mx-auto mb-4" />
        <h3 className="font-headline text-xl text-black mb-2">Request sent.</h3>
        <p className="font-body text-gray-600 max-w-sm mx-auto">
          Check your inbox for a confirmation — we'll follow up personally
          within a day or two.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Honeypot — hidden from real visitors, catches bots that fill every field. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] w-px h-px opacity-0"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          name="name"
          required
          placeholder="Your name"
          className={inputClasses}
        />
        <input
          type="text"
          name="company"
          placeholder="Company / organization (optional)"
          className={inputClasses}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="email"
          name="email"
          required
          placeholder="Email address"
          className={inputClasses}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone (optional)"
          className={inputClasses}
        />
      </div>

      <textarea
        name="details"
        required
        rows={4}
        placeholder="What are you looking for? Volume, occasion, timeline — whatever you've got."
        className={`${inputClasses} resize-none`}
      />

      {status === "error" && (
        <p className="font-body text-sm text-red-600">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full sm:w-auto bg-primary text-on-primary font-headline text-sm font-semibold tracking-wide px-10 py-4 hover:bg-primary-deep transition-colors disabled:opacity-50 disabled:pointer-events-none"
      >
        {status === "submitting" ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}
