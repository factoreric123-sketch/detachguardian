import { motion } from "framer-motion";

const practices = [
  {
    number: "1",
    title: "Keep the card with the adult",
    description:
      "The card ends a block early. If the child can reach it, so can the rule.",
  },
  {
    number: "2",
    title: "Use schedules, not arguments",
    description:
      "Set school hours and bedtime once. Blocks start on their own, every day.",
  },
  {
    number: "3",
    title: "Keep the admin code private",
    description:
      "Anyone with the code can change the rules. Don't write it down near the phone.",
  },
];

const BestPractices = () => {
  return (
    <section className="py-10 px-6 border-t border-border/30">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="section-label mb-3">Practical tips</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight !leading-tight max-w-lg mx-auto">
            Tips for parents{" "}
            <span className="text-gradient">and schools</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-px bg-border/20 rounded-xl overflow-hidden">
          {practices.map((p, i) => (
            <motion.div
              key={p.number}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-background p-6 hover:bg-card transition-colors duration-200 group cursor-default"
            >
              <span className="text-[2.5rem] font-black text-white/40 leading-none block mb-3 group-hover:text-white/60 transition-colors duration-200">
                {p.number}
              </span>
              <h3 className="text-base font-semibold mb-2 text-foreground">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BestPractices;
