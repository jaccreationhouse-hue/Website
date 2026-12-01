import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { RootLayout } from "@/layouts/RootLayout";

// Public Pages
import { HomePage } from "@/pages/HomePage";
import { AboutPage } from "@/pages/AboutPage";
import { ServicesPage } from "@/pages/ServicesPage";
import { WebsiteDevPage } from "@/pages/services/WebsiteDevPage";
import { MobileAppPage } from "@/pages/services/MobileAppPage";
import { UiUxPage } from "@/pages/services/UiUxPage";
import { DigitalMarketingPage } from "@/pages/services/DigitalMarketingPage";
import { SeoPage } from "@/pages/services/SeoPage";
import { SocialMediaPage } from "@/pages/services/SocialMediaPage";
import { PortfolioPage } from "@/pages/PortfolioPage";
import { ProgramsPage } from "@/pages/ProgramsPage";
import { ProcessPage } from "@/pages/ProcessPage";
import { ContactPage } from "@/pages/ContactPage";
import { CareersPage } from "@/pages/CareersPage";
import { OtherServicesPage } from "@/pages/OtherServicesPage";
import { PrivacyPolicyPage } from "@/pages/PrivacyPolicyPage";
import { TermsPage } from "@/pages/TermsPage";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Corporate Routes */}
          <Route path="/" element={<RootLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="services/website-development" element={<WebsiteDevPage />} />
            <Route path="services/mobile-app-development" element={<MobileAppPage />} />
            <Route path="services/ui-ux-design" element={<UiUxPage />} />
            <Route path="services/digital-marketing" element={<DigitalMarketingPage />} />
            <Route path="services/seo" element={<SeoPage />} />
            <Route path="services/social-media-management" element={<SocialMediaPage />} />
            <Route path="programs" element={<ProgramsPage />} />
            <Route path="portfolio" element={<PortfolioPage />} />
            <Route path="process" element={<ProcessPage />} />
            <Route path="careers" element={<CareersPage />} />
            <Route path="other-services" element={<OtherServicesPage />} />
            <Route path="more" element={<OtherServicesPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="terms-and-conditions" element={<TermsPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
