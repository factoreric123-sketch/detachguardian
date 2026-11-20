import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Marcus T.",
    rating: 5,
    title: "Finally, something that works",
    body: "I've tried every screen time app out there. Detach is the first one I haven't been able to bypass in 30 seconds. The card lives on my desk and Instagram stays gone until I tap it.",
  },
  {
    name: "Priya S.",
    rating: 5,
    title: "Got my mornings back",
    body: "I keep the card in another room overnight. No more doomscrolling in bed. Worth every penny.",
  },
  {
    name: "Elena R.",
    rating: 5,
    title: "Better than any subscription app",
    body: "Paid once, no monthly fee, no account, no nonsense. I block TikTok and Twitter during work hours and my focus has genuinely improved.",
  },
  {
    name: "Sam W.",
    rating: 5,
    title: "The physical card is the trick",
    body: "Software-only blockers never worked because I'd just disable them. With Detach you have to physically find the card. Game changer.",
  },
];

const Reviews = ({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) => {
  const Heading = headingLevel;
  return (
    <section id="reviews" className="py-16 px-6 border-t border-border/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-7 h-7 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-2xl md:text-3xl font-black tracking-tight">5/5</span>
          </div>
          <Heading className="text-4xl md:text-5xl font-black tracking-tight !leading-tight">
            What our <span className="text-gradient">customers say</span>
          </Heading>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {reviews.map((r, idx) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-2xl border border-border/40 bg-card/40 p-6 backdrop-blur-sm"
            >
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <h3 className="font-semibold text-base mb-2">{r.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{r.body}</p>
              <p className="text-xs text-muted-foreground/70 font-medium">{r.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
