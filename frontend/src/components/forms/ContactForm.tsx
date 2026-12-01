import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { api } from "@/services/api";
import { Send, CheckCircle2, MessageCircle, ArrowUpRight } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(10, "Please share a few details about your required outcome."),
});

type ContactFormData = z.infer<typeof contactSchema>;

interface ContactFormProps {
  initialService?: string;
}

export function ContactForm({ initialService = "" }: ContactFormProps) {
  const [serverStatus, setServerStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({
    type: "idle",
    message: "",
  });
  const [lastWaUrl, setLastWaUrl] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: initialService,
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormData) => {
    setServerStatus({ type: "idle", message: "" });

    // Prepare WhatsApp Message
    const waText = `Hello JAC MediaLand,\n\n*New Project Enquiry*\n• Name: ${values.name}\n• Email: ${values.email}\n• Phone: ${values.phone || "Not provided"}\n• Service of Interest: ${values.service || "General Enquiry"}\n• Outcome Needed:\n${values.message}`;
    const waUrl = `https://wa.me/917338891367?text=${encodeURIComponent(waText)}`;
    setLastWaUrl(waUrl);

    try {
      await api.post("/inquiries", {
        name: values.name,
        email: values.email,
        phone: values.phone,
        company: "WhatsApp Enquiry",
        service: values.service || "General Project Enquiry",
        subject: `Enquiry from ${values.name}`,
        message: values.message,
      });

      // Launch WhatsApp in new tab
      window.open(waUrl, "_blank", "noopener,noreferrer");

      setServerStatus({
        type: "success",
        message:
          "Your details have been securely saved and your WhatsApp enquiry has been prepared.",
      });
      reset();
    } catch (err: any) {
      // Even if server is offline or errored, proceed to WhatsApp directly
      window.open(waUrl, "_blank", "noopener,noreferrer");
      setServerStatus({
        type: "success",
        message:
          "Your WhatsApp enquiry has been prepared. If WhatsApp did not open automatically, click below to proceed.",
      });
    }
  };

  return (
    <div className="bg-white dark:bg-[#121214] border border-zinc-200/90 dark:border-zinc-800 rounded-3xl p-7 sm:p-10 shadow-xs">
      <div className="mb-8">
        <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-zinc-500 dark:text-zinc-400 block mb-2">
          PROJECT ENQUIRY
        </span>
        <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-[1.06]">
          Tell us what you're
          <br />
          working on.
        </h2>
        <p className="text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed">
          Your details are securely saved and used to prepare your WhatsApp enquiry.
        </p>
      </div>

      {serverStatus.type === "success" ? (
        <div className="py-10 text-center space-y-4">
          <div className="w-14 h-14 rounded-full border border-emerald-500 text-emerald-500 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-heading font-extrabold text-black dark:text-white tracking-tight">
            Enquiry Prepared
          </h3>
          <p className="text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
            {serverStatus.message}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            {lastWaUrl && (
              <a
                href={lastWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-xs font-sans uppercase tracking-wider font-semibold bg-black dark:bg-white text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Continue to WhatsApp</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => setServerStatus({ type: "idle", message: "" })}
              className="inline-flex items-center justify-center px-5 py-3 rounded-2xl text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors border border-zinc-200 dark:border-zinc-800"
            >
              Send Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Row 1: Full Name + Email Address */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="name"
                className="block text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2"
              >
                FULL NAME *
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your name"
                {...register("name")}
                className="w-full h-12 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60 text-sm text-black dark:text-white placeholder:text-zinc-400 focus:outline-none focus:border-black dark:focus:border-white focus:bg-white dark:focus:bg-zinc-900 transition-all"
              />
              {errors.name && (
                <p className="text-xs text-red-500 font-sans mt-1.5">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2"
              >
                EMAIL ADDRESS *
              </label>
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                {...register("email")}
                className="w-full h-12 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60 text-sm text-black dark:text-white placeholder:text-zinc-400 focus:outline-none focus:border-black dark:focus:border-white focus:bg-white dark:focus:bg-zinc-900 transition-all"
              />
              {errors.email && (
                <p className="text-xs text-red-500 font-sans mt-1.5">{errors.email.message}</p>
              )}
            </div>
          </div>

          {/* Row 2: Phone Number + Service of Interest */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="phone"
                className="block text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2"
              >
                PHONE NUMBER
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                {...register("phone")}
                className="w-full h-12 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60 text-sm text-black dark:text-white placeholder:text-zinc-400 focus:outline-none focus:border-black dark:focus:border-white focus:bg-white dark:focus:bg-zinc-900 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="service"
                className="block text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2"
              >
                SERVICE OF INTEREST *
              </label>
              <select
                id="service"
                {...register("service")}
                className="w-full h-12 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60 text-sm text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white focus:bg-white dark:focus:bg-zinc-900 transition-all cursor-pointer"
              >
                <option value="">Select a Service or Program</option>
                <optgroup label="Engineering & Digital Services">
                  <option value="Website Development">Website Development</option>
                  <option value="Mobile App Development">Mobile App Development</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="SEO">SEO (Search Engine Optimization)</option>
                  <option value="Social Media Management">Social Media Management</option>
                </optgroup>
                <optgroup label="Academic & Career Programs">
                  <option value="Software Engineering Internship">Software Engineering Internship</option>
                  <option value="In-Plant Training (IPT)">In-Plant Training (IPT)</option>
                  <option value="Full-Stack Bootcamp">Full-Stack Bootcamp</option>
                  <option value="UI/UX Design Bootcamp">UI/UX Design Bootcamp</option>
                  <option value="Mobile App Bootcamp">Mobile App Bootcamp</option>
                  <option value="AI & Cloud Backend">AI & Cloud Backend</option>
                </optgroup>
                <optgroup label="Upcoming Ventures">
                  <option value="JAC Construction">JAC Construction</option>
                  <option value="JAC Cars">JAC Cars</option>
                  <option value="Other Services">Other Services Consultation</option>
                </optgroup>
              </select>
            </div>
          </div>

          {/* Row 3: What Outcome Do You Need? */}
          <div>
            <label
              htmlFor="message"
              className="block text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2"
            >
              WHAT OUTCOME DO YOU NEED? *
            </label>
            <textarea
              id="message"
              rows={4}
              placeholder="Share your goal, current challenge, timeline, or anything useful for our first conversation."
              {...register("message")}
              className="w-full p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60 text-sm text-black dark:text-white placeholder:text-zinc-400 focus:outline-none focus:border-black dark:focus:border-white focus:bg-white dark:focus:bg-zinc-900 transition-all resize-y"
            />
            {errors.message && (
              <p className="text-xs text-red-500 font-sans mt-1.5">{errors.message.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 sm:h-[50px] px-8 rounded-full sm:rounded-2xl bg-black dark:bg-white text-white dark:text-black font-sans font-bold text-sm tracking-wide hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:shadow-md active:scale-[0.99] group mt-2"
          >
            <span>{isSubmitting ? "Submitting..." : "Submit"}</span>
            <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </form>
      )}
    </div>
  );
}