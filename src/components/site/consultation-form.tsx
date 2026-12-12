import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Translate } from "@/i18n";

export interface ConsultationFormProps {
  defaultCompany?: string;
  defaultMessage?: string;
  submitLabel?: string;
  idPrefix?: string;
}

export function ConsultationForm({
  defaultCompany = "",
  defaultMessage = "",
  submitLabel = "Request a consultation",
  idPrefix = "contact",
}: ConsultationFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const statusId = `${idPrefix}-status`;

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean };
      if (!response.ok || !result.ok) {
        throw new Error("We couldn't submit your request. Please try again.");
      }
      form.reset();
      setStatus("success");
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Something went wrong. Please try again.",
      );
      setStatus("error");
    }
  }

  return (
    <Translate>
      <form onSubmit={onSubmit} className="space-y-5" aria-describedby={statusId}>
        <div className="grid gap-5 sm:grid-cols-2">
          <ConsultationField
            idPrefix={idPrefix}
            label="Your name"
            name="name"
            autoComplete="name"
            required
          />
          <ConsultationField
            idPrefix={idPrefix}
            label="Work email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <ConsultationField
          idPrefix={idPrefix}
          label="Organisation"
          name="company"
          autoComplete="organization"
          defaultValue={defaultCompany}
        />
        <div>
          <label
            htmlFor={`${idPrefix}-message`}
            className="mb-2 block text-xs font-medium text-white/80"
          >
            What would you like to change?
          </label>
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            required
            minLength={1}
            maxLength={4000}
            rows={5}
            defaultValue={defaultMessage}
            className="w-full resize-y border border-white/15 bg-[#090d16]/70 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#38bdf8] focus:ring-1 focus:ring-[#38bdf8]"
            placeholder="Share a little about the challenge or opportunity."
          />
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-12 w-full items-center justify-center gap-3 bg-[#38bdf8] px-6 text-sm font-semibold text-[#090d16] transition-colors hover:bg-[#7dd3fc] disabled:cursor-wait disabled:opacity-60 sm:w-auto cursor-pointer"
        >
          {status === "sending" ? "Sending request…" : submitLabel}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </button>
        <p
          id={statusId}
          role="status"
          aria-live="polite"
          className={`min-h-6 text-sm ${status === "error" ? "text-rose-300" : "text-[#7dd3fc]"}`}
        >
          {status === "success"
            ? "Thank you. Your request has been submitted."
            : status === "error"
              ? error
              : "We’ll use your details to respond to this enquiry."}
        </p>
      </form>
    </Translate>
  );
}

function ConsultationField({
  idPrefix,
  label,
  name,
  type = "text",
  autoComplete,
  defaultValue,
  required = false,
}: {
  idPrefix: string;
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  defaultValue?: string;
  required?: boolean;
}) {
  const id = `${idPrefix}-${name}`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-medium text-white/80">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-[#7dd3fc]">
            *
          </span>
        )}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        required={required}
        maxLength={name === "email" ? 255 : 150}
        className="min-h-12 w-full border border-white/15 bg-[#090d16]/70 px-4 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#38bdf8] focus:ring-1 focus:ring-[#38bdf8]"
      />
    </div>
  );
}
