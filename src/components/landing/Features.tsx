import { motion } from "framer-motion";
import { KeyRound, CreditCard, Smartphone } from "lucide-react";

const secondary = [
  {
    icon: KeyRound,
    title: "Admin code",
    description: "Rules, schedules and modes are behind a 6-digit code only adults hold.",
  },
  {
    icon: CreditCard,
    title: "How the card works",
    description: "Tap the card on the back of the iPhone to end a block. A code can be overheard or guessed. A card in your wallet can’t.",
  },
  {
    icon: Smartphone,
    title: "Nothing on your phone",
    description: "No app to install on your own phone and no Family Sharing needed. Everything is set on the child’s iPhone.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-10 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight !leading-tight max-w-lg mx-auto">
            Built for adults{" "}
            <span className="text-gradient">to control</span>
          </h2>
        </motion.div>

        {/* Secondary features: compact 3-col grid, minimal cards */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border/30 rounded-xl overflow-hidden"
        >
          {secondary.map((f) => (
            <div
              key={f.title}
              className="bg-background p-6 hover:bg-card transition-colors duration-200 cursor-default group"
            >
              <f.icon className="w-4 h-4 text-muted-foreground mb-3 group-hover:text-foreground transition-colors duration-200" />
              <h3 className="text-sm font-semibold mb-1.5 text-foreground">{f.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{f.description}</p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Features;
