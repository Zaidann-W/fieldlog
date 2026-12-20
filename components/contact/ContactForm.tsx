"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { FormField } from "@/components/contact/FormField";
import { Button } from "@/components/ui/Button";

type FieldName = "name" | "email" | "subject" | "message";

type Values = Record<FieldName, string> & { _gotcha: string };
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "error";

type ContactFormProps = {
  endpoint: string;
};

const initialValues: Values = {
  name: "",
  email: "",
  subject: "",
  message: "",
  _gotcha: "",
};

const fieldOrder: FieldName[] = ["name", "email", "subject", "message"];

const inputClass = (hasError: boolean) =>
  `h-10 w-full rounded-md border bg-surface-2 px-3 text-base text-text transition-colors duration-150 placeholder:text-text-muted focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none ${
    hasError ? "border-danger" : "border-border-strong"
  }`;

const textareaClass = (hasError: boolean) =>
  `min-h-[120px] w-full resize-y rounded-md border bg-surface-2 px-3 py-2.5 text-base leading-[1.65] text-text transition-colors duration-150 placeholder:text-text-muted focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none ${
    hasError ? "border-danger" : "border-border-strong"
  }`;

function validate(values: Values): Errors {
  const errors: Errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2 || name.length > 80) {
    errors.name = "Nama harus 2–80 karakter.";
  }

  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    errors.email = "Masukkan alamat email yang valid.";
  }

  if (subject.length > 120) {
    errors.subject = "Subjek maksimal 120 karakter.";
  }

  if (message.length < 20) {
    errors.message = "Pesan minimal 20 karakter.";
  } else if (message.length > 2000) {
    errors.message = "Pesan maksimal 2000 karakter.";
  }

  return errors;
}

export function ContactForm({ endpoint }: ContactFormProps) {
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  function handleChange(field: FieldName) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setValues((current) => ({ ...current, [field]: value }));
      if (errors[field]) {
        setErrors((current) => ({ ...current, [field]: undefined }));
      }
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setServerError("");

    const firstError = fieldOrder.find((field) => nextErrors[field]);
    if (firstError) {
      setStatus("idle");
      document.getElementById(`contact-${firstError}`)?.focus();
      return;
    }

    if (values._gotcha.trim() !== "") {
      setStatus("success");
      return;
    }

    if (!endpoint) {
      setStatus("error");
      setServerError(
        "Form kontak belum dikonfigurasi. Coba lagi nanti atau gunakan tautan sosial di samping.",
      );
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setServerError(
        "Pesan belum terkirim. Periksa koneksi lalu coba lagi beberapa saat lagi.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-lg border border-accent-dim bg-accent-soft p-6 min-[640px]:p-7"
      >
        <CheckCircle2 className="h-6 w-6 text-accent" aria-hidden="true" />
        <h2 className="mt-4 text-xl leading-snug font-medium tracking-[-0.015em] text-text">
          Pesan terkirim
        </h2>
        <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.7] text-text-secondary">
          Terima kasih. Saya akan membalas dalam 1–3 hari.
        </p>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-5">
      <FormField id="contact-name" label="Nama" error={errors.name}>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={handleChange("name")}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={inputClass(Boolean(errors.name))}
        />
      </FormField>

      <FormField id="contact-email" label="Email" error={errors.email}>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange("email")}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className={inputClass(Boolean(errors.email))}
        />
      </FormField>

      <FormField
        id="contact-subject"
        label="Subjek"
        optional
        error={errors.subject}
      >
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={handleChange("subject")}
          aria-invalid={errors.subject ? true : undefined}
          aria-describedby={
            errors.subject ? "contact-subject-error" : undefined
          }
          className={inputClass(Boolean(errors.subject))}
        />
      </FormField>

      <FormField id="contact-message" label="Pesan" error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange("message")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          className={textareaClass(Boolean(errors.message))}
        />
      </FormField>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-gotcha">Jangan diisi</label>
        <input
          id="contact-gotcha"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values._gotcha}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              _gotcha: event.target.value,
            }))
          }
        />
      </div>

      {status === "error" && serverError ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 border-l-2 border-danger pl-3 text-[13px] leading-[1.6] text-danger"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Button
          type="submit"
          variant="accent"
          loading={submitting}
          aria-busy={submitting}
        >
          {submitting ? (
            "Mengirim…"
          ) : (
            <>
              Kirim Pesan
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
        <p className="font-mono text-[11.5px] leading-[1.6] text-text-muted">
          {"// data hanya dipakai untuk membalas pesan"}
        </p>
      </div>
    </form>
  );
}
