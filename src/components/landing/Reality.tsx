import { motion } from "framer-motion";

const Reality = () => {
  return (
    <section className="py-10 px-6 border-t border-border/30">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight !leading-tight mb-6">
            What Detach Guardian blocks on your child’s{" "}
            <span className="text-gradient">iPhone</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed mb-10">
            Choose apps, websites and whole categories with Apple's Screen Time.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/20 rounded-xl overflow-hidden text-left">
            {[
              { stat: "Social media and YouTube", label: "Pre-selected from day one." },
              { stat: "Games", label: "Block game apps and game websites." },
              { stat: "Adult content", label: "On by default, all the time." },
              { stat: "Any app you choose", label: "Pick apps and categories with Screen Time." },
            ].map((item) => (
              <div key={item.stat} className="bg-background p-5 md:p-6">
                <p className="text-xl md:text-2xl font-black text-foreground mb-1">{item.stat}</p>
                <p className="text-sm md:text-base text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Reality;
