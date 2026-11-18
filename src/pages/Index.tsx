import { useEffect } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import CommonQuestions from "@/components/landing/CommonQuestions";
import Product from "@/components/landing/Product";

import AppScreenshots from "@/components/shop/AppScreenshots";
import Comparison from "@/components/landing/Comparison";
import WhyDetach from "@/components/landing/WhyDetach";
import BestPractices from "@/components/landing/BestPractices";
import Privacy from "@/components/landing/Privacy";
import Reality from "@/components/landing/Reality";
import Footer from "@/components/landing/Footer";
import { homepageSchemas } from "@/lib/schema";
import logo from "@/assets/guardian-logo.png.asset.json";
import { setCanonical, setSocialMeta } from "@/lib/canonical";

const Index = () => {
  const { hash } = useLocation();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const ref = searchParams.get("ref");
    if (ref) {
      try {
        localStorage.setItem("detach_affiliate_ref", ref.toLowerCase().trim());
      } catch {}
    }
  }, [searchParams]);

  useEffect(() => {
    setCanonical("/");
    setSocialMeta({ title: "Detach Guardian | iPhone Parental Controls Kids Can't Undo", description: "Parental controls for iPhone that hold. Block apps, games and adult sites, run school and bedtime schedules, and end blocks only with the Detach card.", path: "/" });
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [hash]);
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageSchemas(logo.url)) }}
      />
      <Navbar />
      <Hero />
      <Comparison />
      <Product />
      <AppScreenshots />
      <Reality />
      <WhyDetach />
      <BestPractices />
      <Features />
      <HowItWorks />
      <CommonQuestions />
      <Footer />
    </div>
  );
};

export default Index;
