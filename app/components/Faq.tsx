"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ClipReveal } from "./AnimatedText";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "When do I get paid?",
    a: "Payouts are processed after your post is reviewed and verified.",
  },
  {
    q: "How are likes tracked?",
    a: "We track engagement directly from your post performance.",
  },
  {
    q: "Do I need followers?",
    a: "No. Content performance matters more than follower count.",
  },
  {
    q: "Can I do multiple tasks?",
    a: "Yes. You can take on multiple tasks at the same time.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-24">
      <div className="container-page max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-12"
        >
          <ClipReveal
            as="h2"
            inView
            text={"Questions"}
            className="text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[1.1] tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          />
        </motion.div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`overflow-hidden rounded-2xl border ${isOpen ? 'border-[#7B3FE4] bg-[#fdfcff] shadow-sm' : 'border-black/5 bg-white hover:border-black/10 transition-colors'}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className={`font-bold text-[17px] ${isOpen ? 'text-[#7B3FE4]' : 'text-[#0e0a1f]'}`}>
                    {faq.q}
                  </span>
                  <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
                    <ChevronDown className={`w-5 h-5 ${isOpen ? 'text-[#7B3FE4]' : 'text-[#888]'}`} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-[15px] text-[#5b5b62] leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
