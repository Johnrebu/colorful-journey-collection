import { motion } from "framer-motion";
import React, { useRef, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import ContactSuccessMessage from "./ContactSuccessMessage";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

interface ContactFormProps {
  className?: string;
  cinematic?: boolean;
}

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }).max(50),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().optional(),
  subject: z.string().max(100, { message: "Subject must be 100 characters or fewer" }).optional(),
  message: z.string().min(10, { message: "Message must be at least 10 characters" }),
  // Honeypot – hidden from humans, must remain empty.
  website: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof formSchema>;

const ContactForm = ({ className, cinematic = false }: ContactFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const isDark = className?.includes("dark-theme");
  const isGoogle = className?.includes("google-theme");
  const mountedAt = useRef(Date.now());

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    shouldFocusError: true,
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsSubmitting(true);

    // Honeypot anti-spam check
    if (values.website && values.website.trim() !== "") {
      setSubmitted(true);
      setIsSubmitting(false);
      return;
    }

    let success = false;

    // 1. Try Supabase Edge Function if real URL configured
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
    const isSupabaseConfigured =
      Boolean(supabaseUrl) &&
      !supabaseUrl.includes("placeholder-project") &&
      !supabaseUrl.includes("placeholder");

    if (isSupabaseConfigured) {
      try {
        const { error } = await supabase.functions.invoke("send-contact-email", {
          body: {
            name: values.name,
            email: values.email,
            phone: values.phone || "",
            message: cinematic && values.subject ? `Subject: ${values.subject}\n\n${values.message}` : values.message,
            website: values.website ?? "",
            elapsedMs: Date.now() - mountedAt.current,
          },
        });

        if (!error) {
          success = true;
        }
      } catch (err) {
        console.warn("Supabase edge function call failed, falling back to direct endpoint", err);
      }
    }

    // 2. Direct API submission fallback to FormSubmit (delivers directly to johnchemist91@gmail.com)
    if (!success && !cinematic) {
      try {
        const res = await fetch("https://formsubmit.co/ajax/johnchemist91@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body: JSON.stringify({
            name: values.name,
            email: values.email,
            phone: values.phone || "Not provided",
            message: values.message,
            _subject: `New Portfolio Inquiry from ${values.name}`,
            _captcha: "false",
          }),
        });

        if (res.ok) {
          const data = await res.json().catch(() => null);
          if (res.status === 200 || (data && (data.success === "true" || data.success === true))) {
            success = true;
          }
        }
      } catch (err) {
        console.warn("Direct endpoint submission failed, initiating mailto fallback", err);
      }
    }

    // 3. Mailto link fallback if all API calls fail
    if (!success && !cinematic) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${values.name}`);
      const body = encodeURIComponent(
        `Name: ${values.name}\nEmail: ${values.email}\nPhone: ${values.phone || "Not provided"}\n\nMessage:\n${values.message}`
      );
      window.location.href = `mailto:johnchemist91@gmail.com?subject=${subject}&body=${body}`;
      success = true;
    }

    if (success) {
      toast.success("Message sent successfully!");
      setIsSubmitting(false);
      setSubmitted(true);
      form.reset();
      mountedAt.current = Date.now();
    } else {
      toast.error("Failed to send message. Please try again or email directly.");
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return <ContactSuccessMessage onSendAnother={() => setSubmitted(false)} />;
  }

  const darkInputClasses =
    "w-full bg-transparent border-b border-gray-500 py-3 text-white placeholder:text-gray-400 focus:border-white focus:outline-none transition-colors";

  const lightInputClasses =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20";

  const googleInputClasses =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm transition focus:border-[#4285F4] focus:ring-2 focus:ring-[#4285F4]/25";

  const inputClasses = isDark
    ? darkInputClasses
    : isGoogle
      ? googleInputClasses
      : lightInputClasses;

  const messageClassName = isDark ? "text-red-400" : "text-red-500";

  const { errors, touchedFields, dirtyFields } = form.formState;
  const fieldState = (n: keyof FormValues) => {
    if (errors[n]) return "error";
    if ((touchedFields as any)[n] && (dirtyFields as any)[n]) return "valid";
    return "idle";
  };
  const stateClasses = (n: keyof FormValues) => {
    const s = fieldState(n);
    if (s === "error") return "border-red-500 focus:border-red-500 focus:ring-red-500/20";
    if (s === "valid") return "border-[#34A853] focus:border-[#34A853] focus:ring-[#34A853]/20";
    return "";
  };
  // Keep the button enabled when invalid so submitting can move focus to the
  // first invalid field and announce the errors to screen readers.
  const isDisabled = isSubmitting;
  const errorCount = Object.keys(errors).filter((k) => k !== "website").length;
  const showErrorSummary = form.formState.submitCount > 0 && errorCount > 0;
  const labelClasses = cinematic ? "cine-form-label" : "sr-only";
  const msgProps = { role: "alert" as const, "aria-live": "assertive" as const };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={`space-y-5 ${className}`}>
        <div aria-live="polite" className="sr-only">
          {isSubmitting ? "Sending your message" : ""}
        </div>

        {showErrorSummary && (
          <p role="alert" className={`text-sm ${messageClassName}`}>
            {errorCount === 1
              ? "1 field needs your attention before sending."
              : `${errorCount} fields need your attention before sending.`}
          </p>
        )}

        {/* Honeypot field: visually hidden and skipped by assistive tech / tabbing */}
        <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...form.register("website")}
          />
        </div>

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className={labelClasses}>Full name</FormLabel>
              <FormControl>
                <input
                  placeholder="Full name"
                  autoComplete="name"
                  aria-required="true"
                  className={`${inputClasses} ${stateClasses("name")}`}
                  {...field}
                />
              </FormControl>
              <FormMessage className={messageClassName} {...msgProps} />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className={labelClasses}>Email address</FormLabel>
              <FormControl>
                <input
                  type="email"
                  placeholder="Email address"
                  autoComplete="email"
                  aria-required="true"
                  className={`${inputClasses} ${stateClasses("email")}`}
                  {...field}
                />
              </FormControl>
              <FormMessage className={messageClassName} {...msgProps} />
            </FormItem>
          )}
        />

        {cinematic ? <FormField control={form.control} name="subject" render={({ field }) => (
          <FormItem><FormLabel>Subject (optional)</FormLabel><FormControl><input placeholder="What would you like to build?" className={inputClasses} {...field} /></FormControl><FormMessage className={messageClassName} {...msgProps} /></FormItem>
        )} /> : <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel className={labelClasses}>Phone number (optional)</FormLabel>
              <FormControl>
                <input
                  type="tel"
                  placeholder="Phone number (optional)"
                  autoComplete="tel"
                  className={`${inputClasses} ${stateClasses("phone")}`}
                  {...field}
                />
              </FormControl>
              <FormMessage className={messageClassName} {...msgProps} />
            </FormItem>
          )}
        />}

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className={labelClasses}>Message</FormLabel>
              <FormControl>
                <textarea
                  placeholder="Tell me about your project, timeline, and goals"
                  rows={4}
                  aria-required="true"
                  className={`${inputClasses} ${stateClasses("message")} resize-none`}
                  {...field}
                />
              </FormControl>
              <FormMessage className={messageClassName} {...msgProps} />
              <p aria-live="polite" className={`mt-1 text-xs ${isDark ? "text-gray-400" : "text-slate-500"}`}>
                {(field.value?.length ?? 0)} characters
              </p>
            </FormItem>
          )}
        />

        <motion.button
          type="submit"
          className={`flex items-center justify-center rounded-full px-8 py-3 font-medium transition-all disabled:cursor-not-allowed disabled:opacity-50 ${
            isDark
              ? "border-2 border-white bg-transparent text-white hover:bg-white hover:text-[#1e2a4a]"
              : isGoogle
                ? "w-full bg-gradient-to-r from-[#4285F4] via-[#EA4335] to-[#34A853] text-white shadow-[0_12px_25px_rgba(66,133,244,0.28)] hover:shadow-[0_16px_28px_rgba(52,168,83,0.25)]"
                : "w-full bg-gradient-to-r from-primary to-portfolioPurple text-white shadow-md"
          }`}
          whileHover={isDisabled ? undefined : { scale: 1.02 }}
          whileTap={isDisabled ? undefined : { scale: 0.98 }}
          disabled={isDisabled}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <svg className="-ml-1 mr-2 h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sending...
            </>
          ) : (
            "Send Message"
          )}
        </motion.button>
      </form>
    </Form>
  );
};

export default ContactForm;
