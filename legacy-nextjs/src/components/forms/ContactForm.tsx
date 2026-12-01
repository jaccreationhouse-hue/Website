"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";

interface ContactFormProps {
  initialService?: string;
}

export function ContactForm({ initialService = "" }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: initialService,
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({
    type: "idle",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "idle", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setStatus({
        type: "success",
        message:
          "Thank you for contacting JAC MediaLand IT Solutions. Your enquiry has been received, and our team will get back to you shortly.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: initialService,
        subject: "",
        message: "",
      });
    } catch (err: any) {
      setStatus({
        type: "error",
        message: err.message || "An unexpected error occurred. Please try again or reach out on WhatsApp.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-black border border-zinc-800 rounded-xl p-6 sm:p-8">
      {status.type === "success" ? (
        <div className="py-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-full border border-white text-white flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            Enquiry Successfully Transmitted
          </h3>
          <p className="text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
            {status.message}
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setStatus({ type: "idle", message: "" })}
              className="font-mono text-xs uppercase tracking-wider"
            >
              Send Another Enquiry
            </Button>
            <a
              href="https://wa.me/917338891367"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 rounded text-xs font-mono uppercase tracking-wider font-semibold bg-white text-black hover:bg-zinc-200 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {status.type === "error" && (
            <div className="p-3.5 rounded bg-zinc-950 border border-white text-xs font-mono text-zinc-300">
              {status.message}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              id="name"
              name="name"
              label="Full Name *"
              required
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
            />
            <Input
              id="email"
              name="email"
              type="email"
              label="Email Address *"
              required
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              id="phone"
              name="phone"
              type="tel"
              label="Phone Number"
              placeholder="+91..."
              value={formData.phone}
              onChange={handleChange}
            />
            <Input
              id="company"
              name="company"
              label="Company Name"
              placeholder="Your Business or Organization"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="service"
                className="block text-xs font-mono font-medium uppercase tracking-wider text-zinc-400 mb-2"
              >
                Service of Interest
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full h-11 px-4 rounded bg-black border border-zinc-800 text-sm text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
              >
                <option value="">Select a Service</option>
                <option value="Website Development">Website Development</option>
                <option value="Mobile App Development">Mobile App Development</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="SEO">SEO (Search Engine Optimization)</option>
                <option value="Social Media Management">Social Media Management</option>
              </select>
            </div>

            <Input
              id="subject"
              name="subject"
              label="Subject"
              placeholder="Project Enquiry / Consultation"
              value={formData.subject}
              onChange={handleChange}
            />
          </div>

          <Textarea
            id="message"
            name="message"
            label="Your Message or Project Details *"
            required
            rows={5}
            placeholder="Tell us about your requirements, project scope, or questions..."
            value={formData.message}
            onChange={handleChange}
          />

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs font-mono text-zinc-500">
              * Required fields &bull; Direct WhatsApp: +91 7338891367
            </p>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={loading}
              className="w-full sm:w-auto font-mono text-xs uppercase tracking-widest"
              rightIcon={<ArrowUpRight className="w-4 h-4" />}
            >
              Submit Enquiry
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

