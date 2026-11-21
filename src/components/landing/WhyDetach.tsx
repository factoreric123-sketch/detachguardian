import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Link } from "react-router-dom";

type CellValue = true | false | string;

const columns = ["Detach Guardian", "Apple Screen Time alone"];

const features: { label: string; values: [CellValue, CellValue] }[] = [
  { label: "Rules behind an admin code", values: [true, true] },
  { label: "Physical card needed to end a block early", values: [true, false] },
  { label: "Child can’t ask for more time", values: [true, false] },
  { label: "Automatic schedules", values: [true, true] },
  { label: "Adult websites blocked by default", values: [true, false] },
];

const CellContent = ({ value }: { value: CellValue }) => {
  if (value === true) return <Check className="w-5 h-5 text-green-500 mx-auto" />;
  if (value === false) return <X className="w-5 h-5 text-muted-foreground/40 mx-auto" />;
  return <span className="text-muted-foreground text-sm">{value}</span>;
};

const WhyDetach = () => {
  return (
    <section className="py-14 px-6 border-t border-border/30">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight !leading-tight">
            Detach Guardian vs Apple Screen Time{" "}
            <span className="text-gradient">alone</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="overflow-x-auto"
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/40">
                <th className="text-left py-4 pr-4 w-2/5" />
                {columns.map((col, i) => (
                  <th
                    key={col}
                    className={`py-4 px-3 text-center font-semibold ${
                      i === 0 ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    <span className={i === 0 ? "text-gradient" : ""}>{col}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {features.map((f) => (
                <tr key={f.label} className="border-b border-border/20">
                  <td className="py-5 pr-4 text-muted-foreground font-medium">{f.label}</td>
                  {f.values.map((v, i) => (
                    <td key={i} className="py-5 px-3 text-center">
                      <CellContent value={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
        <p className="mt-6 text-center text-sm"><Link to="/vs/apple-screen-time" className="text-foreground underline underline-offset-4">See the full comparison</Link></p>
      </div>
    </section>
  );
};

export default WhyDetach;
