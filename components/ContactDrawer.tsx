"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Mail, Send, X } from "lucide-react";
import { profile } from "@/data/portfolio";
import { FERRARI_EASE } from "./MotionPrimitives";

interface ContactDrawerProps {
  open: boolean;
  onClose: () => void;
}

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  message: "",
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please add a short message (at least 10 characters).";
  }
  return errors;
}

export function ContactDrawer({ open, onClose }: ContactDrawerProps) {
  const prefersReduced = useReducedMotion();
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDraftUrl, setSubmittedDraftUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => nameInputRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedDraftUrl) {
      setSubmittedDraftUrl(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const subject = encodeURIComponent(`Inquiry from ${values.name.trim()}`);
    const body = encodeURIComponent(
      `Hi ${profile.name},\n\n${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`
    );
    const mailtoUrl = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmittedDraftUrl(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedDraftUrl(null);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Send an inquiry"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={prefersReduced ? { opacity: 1 } : { x: "100%" }}
            animate={{ x: 0, opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: prefersReduced ? 0 : 0.32, ease: FERRARI_EASE }}
            className="relative z-10 flex h-full w-full max-w-[460px] flex-col border-l border-hairline border-t-2 border-t-rosso bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-rosso">
                  Direct Contact
                </p>
                <h2 className="mt-1 font-display text-[24px] font-bold uppercase tracking-[0.04em] text-ink">
                  Start a Conversation
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact drawer"
                className="flex h-9 w-9 items-center justify-center border border-hairline bg-surface-alt text-ink transition-colors hover:border-rosso hover:text-rosso"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <p className="text-[14px] leading-relaxed text-ink-muted">
                Write a short note below to prepare an email draft directly to{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="font-semibold text-rosso hover:text-rosso-hover"
                >
                  {profile.email}
                </a>
                .
              </p>

              {submittedDraftUrl ? (
                <div className="mt-6 border border-hairline border-l-2 border-l-rosso bg-surface-alt p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-rosso" strokeWidth={1.75} />
                    <div>
                      <h3 className="font-display text-[19px] font-bold uppercase tracking-[0.04em] text-ink">
                        Email draft ready
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">
                        This form does not store messages on a server — it hands your note off to your email app. If nothing opened, use the button below.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        <a
                          href={submittedDraftUrl}
                          className="inline-flex items-center gap-2 bg-rosso px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-rosso-hover"
                        >
                          <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                          <span>Open email app</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="border border-hairline-strong bg-surface px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink hover:border-rosso"
                        >
                          Write another
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink"
                    >
                      Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => handleFieldChange("name", e.target.value)}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      className={`mt-2 w-full border bg-surface-alt px-4 py-3 text-[14.5px] text-ink placeholder:text-ink-subtle transition-colors focus:bg-surface ${
                        errors.name ? "border-rosso" : "border-hairline focus:border-rosso"
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" role="alert" className="mt-1.5 text-[12px] font-medium text-rosso">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      className={`mt-2 w-full border bg-surface-alt px-4 py-3 text-[14.5px] text-ink placeholder:text-ink-subtle transition-colors focus:bg-surface ${
                        errors.email ? "border-rosso" : "border-hairline focus:border-rosso"
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" role="alert" className="mt-1.5 text-[12px] font-medium text-rosso">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => handleFieldChange("message", e.target.value)}
                      placeholder="Tell me about the competition, project, or collaboration you have in mind."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      className={`mt-2 w-full resize-none border bg-surface-alt px-4 py-3 text-[14.5px] leading-relaxed text-ink placeholder:text-ink-subtle transition-colors focus:bg-surface ${
                        errors.message ? "border-rosso" : "border-hairline focus:border-rosso"
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="mt-1.5 text-[12px] font-medium text-rosso">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2.5 bg-rosso px-6 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-rosso-hover"
                  >
                    <Send className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>Prepare Email Draft</span>
                  </button>
                </form>
              )}
            </div>

            <div className="border-t border-hairline px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-subtle">
              {profile.location}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
