import { useEffect, useRef, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Download, Lock, Minus, Plus, ShieldCheck, ShoppingBag } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import AppScreenshots from "@/components/shop/AppScreenshots";
import nfcDevice from "@/assets/nfc-device.jpg";
import magnetFridge from "@/assets/magnet-fridge.jpg.asset.json";
import { Checkbox } from "@/components/ui/checkbox";
import { orderTotal } from "@/lib/commerce";
import { cardProductSchema } from "@/lib/schema";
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
  const [addMagnet, setAddMagnet] = useState(false);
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
      title: "The Detach Card for Detach Guardian",
      description:
        "The physical key that ends a block early. Keep it with the adult. Free worldwide shipping and a 30-day money-back guarantee.",
      path: "/shop",
      type: "website",
    });
    return () => {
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
        body: { quantity, magnetQuantity: addMagnet ? quantity : 0, affiliateCode },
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
                <h2 className="text-lg font-semibold tracking-tight mb-2">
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
            __html: JSON.stringify(cardProductSchema()),
          }}
        />
        <div className="max-w-5xl mx-auto">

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
              <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-3">
                Detach Card
              </p>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-3">
                The Detach Card for{" "}
                <span className="text-gradient">Detach Guardian</span>
              </h1>
              <p className="text-muted-foreground mb-5 leading-relaxed">
                The physical key that ends a block early. Keep it with the adult.
              </p>

              <div className="mb-5 flex items-baseline gap-3">
                <span className="text-5xl font-black tracking-tight">$14.99</span>
                <span className="text-sm text-muted-foreground">One-time purchase</span>
              </div>

              {/* Features */}
              <div className="space-y-2.5 mb-2">
                {[
                  "Free worldwide shipping",
                  "Works with iPhone (iOS 17+)",
                  "No battery, no charging",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-green-500 shrink-0" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-4">Buying for a school? [BULK ORDER CONTACT / LINK].</p>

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

              <label className="w-full flex items-center gap-3 text-left border border-foreground/40 rounded-2xl px-4 py-4 mb-6 cursor-pointer">
                <Checkbox
                  checked={addMagnet}
                  onCheckedChange={(checked) => setAddMagnet(checked === true)}
                  aria-label="Add a Magnet · $2"
                  className="w-5 h-5 shrink-0 rounded-md border-foreground/40 data-[state=checked]:bg-foreground data-[state=checked]:text-background data-[state=checked]:border-foreground"
                />
                <span className="flex-1">
                  <span className="block text-sm font-semibold">Add a Magnet · $2</span>
                  <span className="block text-xs text-muted-foreground mt-0.5">Put it on your fridge.</span>
                </span>
                <img src={magnetFridge.url} onError={(event) => { const image = event.currentTarget; if (!image.dataset.fallback) { image.dataset.fallback = "true"; image.src = "https://getdetach.app/__l5e/assets-v1/7eb8cbc8-0122-49dd-a7c6-330ec99e0cd4/magnet-fridge.jpg"; } }} alt="Detach card magnet on a stainless steel fridge" className="ml-auto shrink-0 w-28 h-[72px] object-cover rounded-lg border border-border/40" loading="lazy" />
              </label>

              {/* Buy Button */}
              <button
                onClick={handleCheckout}
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-white text-black px-8 py-4 rounded-full font-semibold text-base hover:bg-white/90 transition-all duration-150 cursor-pointer shadow-[0_0_25px_rgba(255,255,255,0.12)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-4.5 h-4.5" />
                {loading
                  ? "Redirecting…"
                  : `Buy Now · $${orderTotal(quantity, addMagnet)}`}
              </button>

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
