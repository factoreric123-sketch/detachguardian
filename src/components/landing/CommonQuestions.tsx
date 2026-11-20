import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const questions = [
  {
    question: "What is Detach Guardian?",
    answer:
      "Detach Guardian is an iPhone parental control app. It blocks apps and websites on your child's iPhone, and only an adult can end a block, using a physical Detach card or a 6-digit admin code.",
  },
  {
    question: "Do I need to install anything on my own phone?",
    answer:
      "No. Detach Guardian is set up on your child's iPhone. You don't need to install an app on your phone or use Family Sharing.",
  },
  {
    question: "Can my child delete the app?",
    answer: "Not while a block is running. Detach Guardian can't be deleted mid-block.",
  },
  {
    question: "What if I lose the Detach card?",
    answer:
      "Adults can still end blocks from the Admin area with the 6-digit admin code while you order a replacement.",
  },
  {
    question: "How much does it cost?",
    answer:
      "The app is free to download. The Detach card is $14.99, one time, with free worldwide shipping and a 30-day money-back guarantee.",
  },
];

const CommonQuestions = () => {
  return (
    <section className="py-10 px-6 border-t border-border/30">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight !leading-tight">
            Common questions
          </h2>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-3">
          {questions.map((item, i) => (
            <AccordionItem
              key={item.question}
              value={`common-question-${i}`}
              className="glass-card px-6 border-none"
            >
              <AccordionTrigger
                headingLevel="h3"
                className="text-left font-semibold hover:no-underline"
              >
                {item.question}
              </AccordionTrigger>
              <AccordionContent forceMount className="text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-8 text-center">
          <Link
            to="/detach-faq"
            className="text-sm text-foreground underline decoration-foreground/40 underline-offset-4 transition-colors hover:text-foreground/80"
          >
            See all questions
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CommonQuestions;
