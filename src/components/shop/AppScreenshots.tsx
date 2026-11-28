import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import home from "@/assets/guardian-01-home.png.asset.json";
import appsLocked from "@/assets/guardian-03-apps-locked.png.asset.json";
import adminCode from "@/assets/guardian-current-admin-access.png.asset.json";
import modes from "@/assets/guardian-current-modes.png.asset.json";
import schedule from "@/assets/guardian-current-schedules.png.asset.json";
import timer from "@/assets/guardian-current-timer.png.asset.json";
import settings from "@/assets/guardian-current-settings.png.asset.json";
import cardLock from "@/assets/guardian-current-settings-card.png.asset.json";

const screenshots = [
  { src: home.url, alt: "Detach Guardian home screen with focus mode blocking apps and websites" },
  { src: appsLocked.url, alt: "Detach Guardian active block keeping distracting apps locked" },
  { src: adminCode.url, alt: "Detach Guardian admin access screen with 6-digit admin code" },
  { src: modes.url, alt: "Detach Guardian modes for focus and school blocking" },
  { src: schedule.url, alt: "Detach Guardian schedule editor for automatic daily blocking" },
  { src: timer.url, alt: "Detach Guardian timer allowing free time before apps lock" },
  { src: settings.url, alt: "Detach Guardian settings with rules that stay on between sessions" },
  { src: cardLock.url, alt: "Detach Guardian Card Lock linking the app to one Detach card" },
];

const AppScreenshots = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 220;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="pt-6 pb-16 px-6">
      <div className="max-w-5xl mx-auto">

        <div className="relative">
          <button
            onClick={() => scroll("left")}
            className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-card border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer hidden md:flex"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {screenshots.map((shot, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="shrink-0 snap-start"
              >
                <div className="w-[180px] md:w-[200px] rounded-2xl overflow-hidden border border-border/40 bg-card shadow-sm">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <button
            onClick={() => scroll("right")}
            className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-card border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer hidden md:flex"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default AppScreenshots;
