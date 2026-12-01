import { useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { CookieBanner } from "@/components/site/CookieBanner";
import { FloatingSms } from "@/components/site/FloatingSms";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { AboutPage } from "@/pages/AboutPage";
import { AreasPage } from "@/pages/AreasPage";
import { ContactPage } from "@/pages/ContactPage";
import { FaqPage } from "@/pages/FaqPage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { OurWorkPage } from "@/pages/OurWorkPage";
import { PrivacyPolicyPage } from "@/pages/PrivacyPolicyPage";
import { ReviewsPage } from "@/pages/ReviewsPage";
import { ServiceDetailPage } from "@/pages/ServiceDetailPage";
import { ServicesIndexPage } from "@/pages/ServicesIndexPage";
import { TermsPage } from "@/pages/TermsPage";

export function App() {
  const { pathname } = useLocation();
  const initialPathRef = useRef(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);

  useEffect(() => {
    if (pathname !== initialPathRef.current) {
      setHasNavigated(true);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="overflow-x-clip">
        <div key={pathname} className={hasNavigated ? "animate-page-enter" : undefined}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/about" element={<Navigate to="/about-us" replace />} />
            <Route path="/services" element={<ServicesIndexPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/areas-we-serve" element={<AreasPage />} />
            <Route path="/our-work" element={<OurWorkPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </main>
      <Footer />
      <FloatingSms />
      <CookieBanner />
    </>
  );
}
