"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { AnimatedSection } from "@/components/ui/animated-section";

interface FormData {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Fullständigt namn krävs";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Namnet måste vara minst 2 tecken";
    }

    if (!formData.email.trim()) {
      newErrors.email = "E-postadress krävs";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Ange en giltig e-postadress";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Ämne krävs";
    } else if (formData.subject.trim().length < 3) {
      newErrors.subject = "Ämnet måste vara minst 3 tecken";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Meddelande krävs";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Meddelandet måste vara minst 10 tecken";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitStatus("success");
      setFormData({
        fullName: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    field: keyof FormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 bg-background"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center">
            <h2
              id="contact-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground"
            >
              Kontakta Oss
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Redo att boka en inspektion? Har du frågor? 
              Fyll i formuläret nedan så återkommer vi inom 24 timmar.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <form
            onSubmit={handleSubmit}
            className="mt-12 space-y-6"
            noValidate
            aria-label="Kontaktformulär"
          >
            {/* Full Name */}
            <div className="space-y-2">
              <Label
                htmlFor="fullName"
                className="text-sm font-medium text-foreground"
              >
                Fullständigt Namn <span className="text-destructive" aria-hidden="true">*</span>
                <span className="sr-only">(obligatoriskt)</span>
              </Label>
              <Input
                id="fullName"
                type="text"
                value={formData.fullName}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
                className={`w-full border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring ${
                  errors.fullName ? "border-destructive" : ""
                }`}
                placeholder="Anna Andersson"
                aria-required="true"
                aria-invalid={errors.fullName ? "true" : "false"}
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
              />
              {errors.fullName && (
                <p
                  id="fullName-error"
                  className="text-sm text-destructive"
                  role="alert"
                >
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-sm font-medium text-foreground"
              >
                E-postadress <span className="text-destructive" aria-hidden="true">*</span>
                <span className="sr-only">(obligatoriskt)</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className={`w-full border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring ${
                  errors.email ? "border-destructive" : ""
                }`}
                placeholder="anna@exempel.se"
                aria-required="true"
                aria-invalid={errors.email ? "true" : "false"}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p
                  id="email-error"
                  className="text-sm text-destructive"
                  role="alert"
                >
                  {errors.email}
                </p>
              )}
            </div>

            {/* Subject */}
            <div className="space-y-2">
              <Label
                htmlFor="subject"
                className="text-sm font-medium text-foreground"
              >
                Ämne <span className="text-destructive" aria-hidden="true">*</span>
                <span className="sr-only">(obligatoriskt)</span>
              </Label>
              <Input
                id="subject"
                type="text"
                value={formData.subject}
                onChange={(e) => handleInputChange("subject", e.target.value)}
                className={`w-full border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring ${
                  errors.subject ? "border-destructive" : ""
                }`}
                placeholder="Förfrågan om takinspektion"
                aria-required="true"
                aria-invalid={errors.subject ? "true" : "false"}
                aria-describedby={errors.subject ? "subject-error" : undefined}
              />
              {errors.subject && (
                <p
                  id="subject-error"
                  className="text-sm text-destructive"
                  role="alert"
                >
                  {errors.subject}
                </p>
              )}
            </div>

            {/* Message */}
            <div className="space-y-2">
              <Label
                htmlFor="message"
                className="text-sm font-medium text-foreground"
              >
                Meddelande <span className="text-destructive" aria-hidden="true">*</span>
                <span className="sr-only">(obligatoriskt)</span>
              </Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                className={`w-full min-h-[150px] border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring resize-y ${
                  errors.message ? "border-destructive" : ""
                }`}
                placeholder="Berätta om dina inspektionsbehov..."
                aria-required="true"
                aria-invalid={errors.message ? "true" : "false"}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && (
                <p
                  id="message-error"
                  className="text-sm text-destructive"
                  role="alert"
                >
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-6 text-base font-medium bg-foreground text-background hover:bg-background hover:text-foreground border-2 border-foreground transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Skickar...
                </span>
              ) : (
                "Skicka Meddelande"
              )}
            </Button>

            {/* Status Messages */}
            {submitStatus === "success" && (
              <div
                className="p-4 bg-green-50 border border-green-200 text-green-800"
                role="alert"
              >
                <p className="font-medium">Meddelandet har skickats!</p>
                <p className="text-sm mt-1">
                  Vi återkommer inom 24 timmar.
                </p>
              </div>
            )}

            {submitStatus === "error" && (
              <div
                className="p-4 bg-red-50 border border-red-200 text-red-800"
                role="alert"
              >
                <p className="font-medium">Kunde inte skicka meddelandet</p>
                <p className="text-sm mt-1">
                  Försök igen eller kontakta oss direkt.
                </p>
              </div>
            )}
          </form>
        </AnimatedSection>
      </div>
    </section>
  );
}
