import { useEffect, useRef, useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Download, Lock, Minus, Plus, ShieldCheck, ShoppingBag } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import AppScreenshots from "@/components/shop/AppScreenshots";
import nfcDevice from "@/assets/nfc-device.jpg";
import { orderTotal } from "@/lib/commerce";
import { breadcrumbSchema, cardProductSchema, SHOP_DESCRIPTION } from "@/lib/schema";
import { Breadcrumbs } from "@/components/geo/GeoBlocks";
import { setCanonical, resetCanonical, setSocialMeta, resetSocialMeta } from "@/lib/canonical";

const Shop = () => {
  const [searchParams] = useSearchParams();
  const isSuccess = searchParams.get("success") === "true";
  const sessionId = searchParams.get("session_id");
  const navigate = useNavigate();

  useEffect(() => {
    const ref = searchParams.get("ref");
    if (ref && searchParams.get("success") !== "true") {
      navigate(`/?ref=${encodeURIComponent(ref)}`, { replace: true });
    }
  }, [searchParams, navigate]);

  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [orderCode, setOrderCode] = useState<{ code: string; qrImageUrl: string } | null>(null);
  const qrLandingRef = useRef<HTMLParagraphElement>(null);
  const hasPositionedSuccess = useRef(false);

  useEffect(() => {
    if (!isSuccess || !orderCode || hasPositionedSuccess.current || !window.matchMedia("(max-width: 767px)").matches) return;
    const frame = requestAnimationFrame(() => {
      const target = qrLandingRef.current;
      if (!target) return;
      hasPositionedSuccess.current = true;
      window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top - 84, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [isSuccess, orderCode]);

  useEffect(() => {
    const ref = searchParams.get("ref");
    if (ref) {
      try {
        localStorage.setItem("detach_affiliate_ref", ref.toLowerCase().trim());
      } catch {}
    }
  }, [searchParams]);

  useEffect(() => {
    if (isSuccess && sessionId && !emailSent) {
      setEmailSent(true);
      supabase.functions.invoke("send-order-confirmation", {
        body: { sessionId },
      }).catch((err) => console.error("Order confirmation email error:", err));
      supabase.functions.invoke("get-order-code", { body: { sessionId } })
        .then(({ data }) => { if (data?.code) setOrderCode(data); })
        .catch((err) => console.error("Order code error:", err));
    }
  }, [isSuccess, sessionId, emailSent]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setCanonical("/shop");
    setSocialMeta({
      title: "Detach Card: Physical Key for iPhone Parental Controls | $14.99",
      description: SHOP_DESCRIPTION,
      path: "/shop",
      type: "website",
    });
    const breadcrumbScript = document.createElement("script");
    breadcrumbScript.type = "application/ld+json";
    breadcrumbScript.id = "shop-breadcrumb-schema";
    breadcrumbScript.textContent = JSON.stringify(breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Shop", path: "/shop" },
    ]));
    document.head.appendChild(breadcrumbScript);
    return () => {
      breadcrumbScript.remove();
      resetCanonical();
      resetSocialMeta();
    };
  }, []);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      let affiliateCode: string | null = null;
      try { affiliateCode = localStorage.getItem("detach_affiliate_ref"); } catch {}
      const { data, error } = await supabase.functions.invoke("create-checkout", {
        body: { quantity, affiliateCode },
      });
      if (error) throw error;
      if (data?.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      console.error("Checkout error:", err);
    } finally {
      setLoading(false);
    }
  };

  const downloadQr = async () => {
    if (!orderCode?.qrImageUrl) return;
    try {
      const res = await fetch(orderCode.qrImageUrl);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `detach-qr-${orderCode.code}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch {
      window.open(orderCode.qrImageUrl, "_blank");
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="min-h-screen flex items-center justify-center px-4 py-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-4xl text-center"
          >
            <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
              <Check className="w-7 h-7 text-green-500" />
            </div>
            <h1 className="text-3xl font-black mb-2">Order Confirmed!</h1>
            <p className="text-muted-foreground mb-6">
              Your Detach card is on its way. You'll receive a shipping confirmation email soon.
            </p>
            <div className="grid gap-4 md:grid-cols-2 mb-6 items-stretch">
              <div className="w-full bg-card/50 border border-border/60 rounded-[1.75rem] px-6 py-6 text-left shadow-2xl flex flex-col">
                <h2 className="text-lg font-semibold tracking-tight mb-2 text-center">
                  Want an extra Detach card?
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  If you leave us a review, send an email to{" "}
                  <a
                    href="mailto:getdetach@gmail.com"
                    className="text-foreground underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground transition-colors"
                  >
                    getdetach@gmail.com
                  </a>{" "}
                  with a screenshot or confirmation of your review. We'll include an extra Detach card
                  in your envelope as a thank you!
                </p>
              </div>
            </div>
            <a
              href="/"
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-white/90 transition-colors"
            >
              Back to Home
            </a>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 pb-10 px-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(cardProductSchema(nfcDevice)),
          }}
        />
        <div className="max-w-5xl mx-auto">
          <Breadcrumbs current="Shop" />
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/40 bg-card">
                <img
                  src={nfcDevice}
                  alt="Detach card app blocker device"
                  className="w-full object-cover"
                />
              </div>
            </motion.div>

            {/* Product Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="pt-2"
            >
              <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-3 text-center">
                Detach Card
              </p>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-3 text-center">
                <span className="text-gradient">Detach Guardian</span> Card
              </h1>
              <p className="font-semibold mb-3 text-center">Their phone. Your rules.</p>
              <p className="text-muted-foreground mb-5 leading-relaxed text-center">
                Give your child a healthier relationship with their phone, while you stay in control. You set the rules, you keep the card, and you decide when their apps unlock.
              </p>

              <div className="mb-5 flex flex-wrap items-baseline gap-3">
                <span className="text-5xl font-black tracking-tight">$14.99</span>
                <span className="text-sm text-muted-foreground">One-time purchase · 30-day money-back guarantee</span>
              </div>

              {/* Features */}
              <div className="space-y-2.5 mb-2">
                {[
                  "One tap starts or ends a block",
                  "Blocks start on their own with schedules. Only your card ends them early.",
                  "Blocks adult websites, all the time or only during blocks",
                  "Detach Guardian can’t be deleted to get around a block",
                  "No new apps without your OK, when you turn on Block App Installs",
                  "No subscription, batteries or charging",
                  "Free worldwide shipping",
                  "Works with iPhone and iPad (iOS 17+)",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-green-500 shrink-0" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground italic mb-4">Lost your card? Your private admin code can still end a block.</p>
              <p className="text-sm text-muted-foreground mb-4">Buying for a school or organization? <Link to="/contact" className="text-foreground underline">Contact us</Link>.</p>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm font-medium">Quantity</span>
                <div className="flex items-center gap-2 border border-border rounded-full px-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Buy Button */}
              <button
                onClick={handleCheckout}
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-white text-black px-8 py-4 rounded-full font-semibold text-base hover:bg-white/90 transition-all duration-150 cursor-pointer shadow-[0_0_25px_rgba(255,255,255,0.12)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-4.5 h-4.5" />
                {loading
                  ? "Redirecting…"
                  : `Buy Now · $${orderTotal(quantity)}`}
              </button>

              <p className="mt-4 text-sm text-muted-foreground italic">Try it for 30 days. If it’s not right for your family, get 100% of your money back.</p>

              <div className="mt-4 flex items-center justify-center gap-x-8 gap-y-3">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck
                    className="w-5 h-5 shrink-0 text-muted-foreground"
                    strokeWidth={1.5}
                  />
                  <span>
                    <span className="block text-xs font-semibold text-foreground">
                      30-Day Money-Back
                    </span>
                    <span className="block text-[11px] text-muted-foreground">100% Guarantee</span>
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Lock className="w-5 h-5 shrink-0 text-muted-foreground" strokeWidth={1.5} />
                  <span>
                    <span className="block text-xs font-semibold text-foreground">
                      Secure Checkout
                    </span>
                    <span className="block text-[11px] text-muted-foreground">
                      Powered by Stripe
                    </span>
                  </span>
                </div>
              </div>

            </motion.div>
          </div>
        </div>
      </section>

      <AppScreenshots />

      <Footer />
    </div>
  );
};

export default Shop;
