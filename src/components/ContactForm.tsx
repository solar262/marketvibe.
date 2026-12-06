"use client";

import { useState } from "react";
import { inputClass } from "@/lib/ui";

export function ContactForm({ offer }: { offer: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const enquiryLabel =
    offer === "property-research"
      ? "UK property research"
      : offer === "agency-partner"
        ? "Agency Partner"
        : offer === "data-licence"
          ? "Data Licence"
          : "General enquiry";

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const formElement = event.currentTarget;
    const form = new FormData(formElement);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form.entries())),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(result?.error || "Your message could not be sent. Please try again.");
      }

      formElement.reset();
      setStatus("sent");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Your message could not be sent. Please try again.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={submit} className="mt-7 grid gap-4 rounded-lg border border-stone-200 bg-[#FFFEFA] p-5 shadow-sm">
      <input type="hidden" name="offer" value={offer} />
      {offer !== "general" && (
        <p className="rounded-md bg-[#F0E5DC] p-3 text-sm font-semibold text-[#6F3F2F]">
          Enquiry type: {enquiryLabel}
        </p>
      )}
      <label className="grid gap-1 text-sm font-medium">
        Name
        <input required name="name" className={inputClass} />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Company
        <input name="company" className={inputClass} />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Email
        <input required type="email" name="email" className={inputClass} />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Message
        <textarea required name="message" rows={5} className={inputClass} />
      </label>
      <button
        disabled={status === "sending"}
        className="rounded-md bg-[#142B26] px-4 py-3 text-sm font-semibold text-[#18231F] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "sent" && (
        <p className="rounded-md bg-[#E7EFE4] p-3 text-sm text-[#315B45]">Message sent.</p>
      )}
      {status === "error" && (
        <p className="rounded-md bg-red-50 p-3 text-sm text-red-800">{errorMessage}</p>
      )}
    </form>
  );
}