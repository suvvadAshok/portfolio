"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import {
  contactFormSchema,
  PROJECT_TIMELINES,
  PROJECT_TYPES,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function ContactForm() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service");

  const defaultProjectType = PROJECT_TYPES.includes(
    preselectedService as (typeof PROJECT_TYPES)[number]
  )
    ? (preselectedService as (typeof PROJECT_TYPES)[number])
    : PROJECT_TYPES[0];

  const [submitState, setSubmitState] = React.useState<SubmitState>({
    status: "idle",
  });
  const loadedAtRef = React.useRef<number | undefined>(undefined);

  React.useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting: formIsSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      businessName: "",
      projectType: defaultProjectType,
      timeline: PROJECT_TIMELINES[1],
      description: "",
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (submitState.status === "submitting") return;

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          formLoadedAt: loadedAtRef.current,
        }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setSubmitState({
          status: "error",
          message:
            data.error ||
            "Could not send your message right now. Please try again.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message:
          data.message ||
          "Thanks for reaching out! I've received your message and will get back to you soon.",
      });
      reset();
      loadedAtRef.current = Date.now();
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending your message. Please check your connection and try again.",
      });
    }
  };

  if (submitState.status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Message received
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {submitState.message}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-5"
              onClick={() => setSubmitState({ status: "idle" })}
            >
              Send another note
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const isSubmitting = submitState.status === "submitting" || formIsSubmitting;

  return (
    <form
      onSubmit={(event) => {
        void handleSubmit(onSubmit)(event);
      }}
      noValidate
      className="space-y-6"
      aria-label="Project enquiry form"
    >
      {submitState.status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-destructive"
            aria-hidden="true"
          />
          <span>{submitState.message}</span>
        </div>
      )}

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">
            Your Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-xs text-destructive">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="email">
            Email Address <span className="text-destructive">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="businessName">
          Company / Business{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Input
          id="businessName"
          type="text"
          autoComplete="organization"
          placeholder="Your company, startup, or team"
          aria-invalid={Boolean(errors.businessName)}
          aria-describedby={
            errors.businessName ? "businessName-error" : undefined
          }
          {...register("businessName")}
        />
        {errors.businessName && (
          <p id="businessName-error" className="mt-1.5 text-xs text-destructive">
            {errors.businessName.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="projectType">
            What are we building? <span className="text-destructive">*</span>
          </Label>
          <Select
            id="projectType"
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={
              errors.projectType ? "projectType-error" : undefined
            }
            {...register("projectType")}
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
          {errors.projectType && (
            <p
              id="projectType-error"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.projectType.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="timeline">
            Expected Timeline <span className="text-destructive">*</span>
          </Label>
          <Select
            id="timeline"
            aria-invalid={Boolean(errors.timeline)}
            aria-describedby={errors.timeline ? "timeline-error" : undefined}
            {...register("timeline")}
          >
            {PROJECT_TIMELINES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
          {errors.timeline && (
            <p id="timeline-error" className="mt-1.5 text-xs text-destructive">
              {errors.timeline.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="description">
          Project Details <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="description"
          placeholder="Share a quick overview of what you need, what's currently in place, and any links or context..."
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description ? "description-error" : undefined
          }
          {...register("description")}
        />
        {errors.description && (
          <p id="description-error" className="mt-1.5 text-xs text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send project details</span>
            </>
          )}
        </Button>

        <p className="text-xs text-muted-foreground">
          Usually replies within 1–2 business days.
        </p>
      </div>
    </form>
  );
}
