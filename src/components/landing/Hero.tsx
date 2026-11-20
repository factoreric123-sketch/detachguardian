import { motion } from "framer-motion";

import heroImage from "@/assets/hero-image.jpg";
import StoreBadges from "@/components/StoreBadges";

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden px-6 pt-24 pb-16 md:pt-28">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Detach Guardian"
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/85 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_28%,hsl(var(--primary)/0.14),transparent)]" />
        <div className="absolute left-1/2 top-[18%] h-64 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">


        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="text-[clamp(2.5rem,8vw,5.5rem)] font-black tracking-[-0.03em] !leading-[1.18] mb-6 text-balance"
        >
          Screen time rules your kids{" "}
          <span className="text-gradient">can’t undo.</span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="text-base md:text-lg text-muted-foreground max-w-md md:max-w-xl mx-auto mb-6 leading-relaxed text-pretty"
        >
          Block apps and websites on your child’s iPhone. Rules sit behind your admin code, the app can’t be deleted mid-block, and only an adult can end a block early, with a tap of the Detach card or the admin code.
        </motion.p>
        <p className="text-xs text-muted-foreground/70 max-w-sm md:max-w-lg mx-auto mb-9 pt-5 border-t border-border/40 leading-relaxed text-pretty">
          Detach Guardian is an iPhone parental control app. Only an adult can end a block, using a physical Detach card or a 6-digit admin code.
        </p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col items-center justify-center gap-3"
        >
          <StoreBadges className="justify-center" />
          <a
            href="/shop"
            className="inline-flex items-center justify-center gap-2 border border-black/10 bg-white px-4 py-2.5 rounded-xl text-center font-semibold text-sm text-black no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-black/20 hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Order the card
          </a>
          <p className="text-xs text-muted-foreground max-w-xs md:max-w-md mx-auto pt-1 leading-relaxed text-pretty">
            Free to download. The Detach card is $14.99, one time.
          </p>
          <p className="text-xs text-muted-foreground max-w-xs md:max-w-2xl mx-auto pt-1 leading-relaxed text-pretty">
            No accounts, no ads, no{" "}
            <a
              href="/detach-guardian-privacy-policy"
              className="text-foreground underline decoration-foreground/40 underline-offset-2 transition-colors hover:text-foreground/80"
            >
              tracking
            </a>
            . Your app choices stay on the device.
          </p>
        </motion.div>


      </div>
    </section>
  );
};

export default Hero;
