"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "submitting" | "success";
type FormErrors = Record<string, string>;

const textFields = [
  {
    id: "name",
    label: "Name",
    type: "text",
    autoComplete: "name",
    placeholder: "Your name",
    required: true,
  },
  {
    id: "company",
    label: "Company / Organization",
    type: "text",
    autoComplete: "organization",
    placeholder: "Company name",
    required: false,
  },
  {
    id: "email",
    label: "Email address",
    type: "email",
    autoComplete: "email",
    placeholder: "you@example.com",
    required: true,
  },
  {
    id: "phone",
    label: "Phone / WhatsApp",
    type: "tel",
    autoComplete: "tel",
    placeholder: "+1 (555) 000-0000",
    required: false,
  },
] as const;

const fieldBase =
  "w-full rounded-small border bg-background-secondary px-4 py-3 text-body-small text-foreground placeholder:text-foreground-muted transition-[border-color] duration-150 focus:border-brand-primary focus:outline-none focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60";

function FieldLabel({
  htmlFor,
  children,
  optional,
}: {
  htmlFor: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-caption font-semibold text-foreground-secondary"
    >
      {children}
      {optional ? (
        <span className="ml-1.5 font-normal text-foreground-muted">
          (optional)
        </span>
      ) : null}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-caption text-error">
      {message}
    </p>
  );
}

export function ContactForm() {
  const shouldReduceMotion = useReducedMotion();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "success") {
      successHeadingRef.current?.focus();
    }
  }, [status]);

  function clearError(field: string) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const projectDetails = String(data.get("projectDetails") ?? "").trim();

    const nextErrors: FormErrors = {};
    if (!name) nextErrors.name = "Please tell us your name.";
    if (!email) {
      nextErrors.email = "We need your email to reply.";
    } else if (!EMAIL_PATTERN.test(email)) {
      nextErrors.email = "That email doesn't look right — please check it.";
    }
    if (!projectDetails) {
      nextErrors.projectDetails = "Tell us a little about your project.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalid = Object.keys(nextErrors)[0];
      form
        .querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    setErrors({});
    setStatus("submitting");

    // No backend is wired yet: this simulates the async round-trip so the
    // submitting and success states are exercised. Replace with a server
    // action / email service call when the backend is configured.
    window.setTimeout(() => setStatus("success"), 1100);
  }

  const successContainer: Variants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 },
    show: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0.1 : 0.4,
        ease: EASE_OUT_EXPO,
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const successItem: Variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.1 } } }
    : {
        hidden: { opacity: 0, y: 8 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <div aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            variants={successContainer}
            initial="hidden"
            animate="show"
            className="flex flex-col items-start rounded-medium border border-border bg-background-secondary p-8 md:p-10"
          >
            <motion.span
              variants={successItem}
              aria-hidden="true"
              className="flex size-14 items-center justify-center rounded-pill bg-brand-soft text-brand-primary"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </motion.span>
            <motion.h2
              ref={successHeadingRef}
              tabIndex={-1}
              variants={successItem}
              className="mt-6 text-heading-3 font-bold leading-[1.1] tracking-[-0.02em] text-foreground focus:outline-none"
            >
              Inquiry received.
            </motion.h2>
            <motion.p
              variants={successItem}
              className="mt-3 max-w-[52ch] text-body font-normal leading-[1.7] text-foreground-secondary"
            >
              Thanks for reaching out — your message is on its way. We&apos;ll
              review the details and get back to you by email.
            </motion.p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            aria-label="Project inquiry form"
            noValidate
            initial={false}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.1 : 0.3,
              ease: EASE_OUT_EXPO,
            }}
            className="flex flex-col gap-5"
          >
            <fieldset
              disabled={status === "submitting"}
              className="contents"
            >
              {textFields.map((field) => {
                const error = errors[field.id];
                const errorId = `${field.id}-error`;
                return (
                  <div key={field.id}>
                    <FieldLabel htmlFor={field.id} optional={!field.required}>
                      {field.label}
                    </FieldLabel>
                    <input
                      id={field.id}
                      name={field.id}
                      type={field.type}
                      autoComplete={field.autoComplete}
                      placeholder={field.placeholder}
                      required={field.required}
                      aria-required={field.required || undefined}
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? errorId : undefined}
                      onChange={() => clearError(field.id)}
                      className={cn(
                        fieldBase,
                        error ? "border-error" : "border-border",
                      )}
                    />
                    <FieldError id={errorId} message={error} />
                  </div>
                );
              })}

              <div>
                <FieldLabel htmlFor="projectDetails">Project details</FieldLabel>
                <textarea
                  id="projectDetails"
                  name="projectDetails"
                  rows={5}
                  required
                  aria-required
                  aria-invalid={errors.projectDetails ? true : undefined}
                  aria-describedby={
                    errors.projectDetails ? "projectDetails-error" : undefined
                  }
                  onChange={() => clearError("projectDetails")}
                  placeholder="Tell us about what you want to build, your timeline, or any technical requirements..."
                  className={cn(
                    fieldBase,
                    "min-h-[140px] resize-y",
                    errors.projectDetails ? "border-error" : "border-border",
                  )}
                />
                <FieldError
                  id="projectDetails-error"
                  message={errors.projectDetails}
                />
              </div>
            </fieldset>

            <Button
              type="submit"
              size="large"
              isLoading={status === "submitting"}
              className="mt-1 w-full hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] motion-reduce:transform-none sm:w-auto"
            >
              {status === "submitting" ? "Sending…" : "Send inquiry"}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
