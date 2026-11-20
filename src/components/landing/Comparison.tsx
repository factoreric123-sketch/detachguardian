import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const audiences = [
  { name: "Parents & guardians", description: "Bedtime, homework and weekend rules your child can't switch off." },
  { name: "Schools", description: "School-hours blocking on student iPhones, run by staff." },
  { name: "What your child sees", description: "A calm block screen with a quote. No way to ask for more time." },
];

const Comparison = () => {
  return (
    <section className="py-14 px-6 border-t border-border/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight !leading-tight">
            Who Detach Guardian is <span className="text-gradient">for</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="overflow-x-auto"
        >
          <div className="grid md:grid-cols-3 gap-px bg-border/20 rounded-xl overflow-hidden">
            {audiences.map((audience) => (
              <div key={audience.name} className="bg-background p-6">
                <h3 className="text-base font-semibold mb-2 text-foreground">{audience.name === "Schools" ? <Link to="/contact" className="hover:underline">Schools</Link> : audience.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{audience.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <p className="mt-6 text-center text-sm"><Link to="/parental-controls-iphone" className="text-foreground underline underline-offset-4">Read the iPhone parental controls guide</Link></p>
      </div>
    </section>
  );
};

export default Comparison;
