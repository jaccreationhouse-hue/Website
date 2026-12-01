import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for JAC MediaLand IT Solutions (DREAM ZONE).",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-32 pb-24 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4">
          <Badge variant="dot">Legal & Compliance</Badge>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
            Last Updated: 2026 &bull; JAC MediaLand IT Solutions
          </p>
        </div>

        <div className="prose prose-invert max-w-none space-y-8 text-sm text-zinc-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white tracking-tight">
              1. Information We Collect
            </h2>
            <p>
              JAC MediaLand IT Solutions (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) collects information
              that you directly provide when using our official website (
              <a
                href="https://www.jacmedialand.com/"
                className="text-white underline"
              >
                www.jacmedialand.com
              </a>
              ) or submitting an enquiry through our contact channels. This information
              may include your name, email address, phone number, company name, and the
              content of your project enquiry.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white tracking-tight">
              2. How We Use Your Information
            </h2>
            <p>
              We use the collected information strictly for business communication
              purposes, including:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-400">
              <li>Responding to your project enquiries and service requests</li>
              <li>Providing technical consultations, quotations, and scope proposals</li>
              <li>Delivering requested services and project updates</li>
              <li>Complying with applicable legal and business record-keeping obligations</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white tracking-tight">
              3. Data Protection & Confidentiality
            </h2>
            <p>
              We treat client enquiries and project specifications with strict
              confidentiality. We do not sell, rent, or trade your personal or business
              information to third-party advertisers or data brokers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white tracking-tight">
              4. Third-Party Links & Services
            </h2>
            <p>
              Our website may contain links to external platforms, such as our
              demonstration portal (
              <a
                href="https://service.jacmedialand.com/"
                className="text-white underline"
              >
                service.jacmedialand.com
              </a>
              ) or WhatsApp messaging services. We are not responsible for the privacy
              practices of external third-party websites or services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white tracking-tight">
              5. Contact Us Regarding Privacy
            </h2>
            <p>
              If you have any questions regarding this Privacy Policy or wish to request
              the correction or deletion of your submitted contact details, please reach
              out via our{" "}
              <Link href="/contact" className="text-white underline">
                Contact Form
              </Link>{" "}
              or message us on WhatsApp at{" "}
              <a
                href="https://wa.me/917338891367"
                className="text-white underline"
              >
                +91 7338891367
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

