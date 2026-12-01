import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and Conditions for JAC MediaLand IT Solutions (DREAM ZONE).",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="pt-32 pb-24 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4">
          <Badge variant="dot">Terms of Service</Badge>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">
            Terms and Conditions
          </h1>
          <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
            Last Updated: 2026 &bull; JAC MediaLand IT Solutions &bull; DREAM ZONE
          </p>
        </div>

        <div className="prose prose-invert max-w-none space-y-8 text-sm text-zinc-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white tracking-tight">
              1. Agreement to Terms
            </h2>
            <p>
              By accessing the website of JAC MediaLand IT Solutions (&quot;we&quot;, &quot;our&quot;,
              &quot;us&quot;) at{" "}
              <a
                href="https://www.jacmedialand.com/"
                className="text-white underline"
              >
                www.jacmedialand.com
              </a>{" "}
              or any of its affiliated portals, you agree to comply with and be bound by
              these Terms and Conditions. If you do not agree with any part of these terms,
              you should discontinue use of our site.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white tracking-tight">
              2. Professional Services & Quotations
            </h2>
            <p>
              JAC MediaLand IT Solutions provides technology and digital services including
              Website Development, Mobile App Development, UI/UX Design, Digital Marketing,
              SEO, and Social Media Management. Specific deliverables, project milestones,
              timelines, and payment structures are defined in mutual project agreements or
              official quotations provided to clients.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white tracking-tight">
              3. Intellectual Property
            </h2>
            <p>
              All branding, logos, trademarks, and content published directly by JAC
              MediaLand IT Solutions are the intellectual property of JAC MediaLand IT
              Solutions. Project-specific deliverables created for clients are transferred
              in accordance with the agreed contractual terms upon receipt of full payment.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white tracking-tight">
              4. Demonstration Portal & External Resources
            </h2>
            <p>
              Our portfolio links may direct users to our live demonstration portal (
              <a
                href="https://service.jacmedialand.com/"
                className="text-white underline"
              >
                service.jacmedialand.com
              </a>
              ) or external communication tools. Content hosted on demonstration portals is
              for illustrative and functional testing purposes only.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white tracking-tight">
              5. Limitation of Liability
            </h2>
            <p>
              In no event shall JAC MediaLand IT Solutions be liable for any indirect,
              incidental, special, consequential, or punitive damages arising out of your
              use of our website, materials, or communications, to the fullest extent
              permitted by applicable law.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white tracking-tight">
              6. Governing Law & Enquiries
            </h2>
            <p>
              These Terms and Conditions shall be governed by and construed in accordance
              with applicable laws. For enquiries regarding these terms, please contact us
              via our{" "}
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

