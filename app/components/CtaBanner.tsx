"use client";

import { motion } from "framer-motion";
import { ClipReveal } from "./AnimatedText";

const collageImages = [
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=400&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=400&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&q=70&auto=format&fit=crop",
];

export function CtaBanner() {
  return (
    <section className="bg-cream pb-12 pt-10">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
          }}
          className="relative grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[36px] bg-gradient-to-br from-[#7B3FE4] via-[#8a4dff] to-[#a06bff] p-10 md:grid-cols-2 md:gap-10 md:p-14 lg:p-16"
        >
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-[#ffd0a8]/15 blur-3xl" />

          <div className="relative z-10">
            <ClipReveal
              as="h2"
              inView
              text={"Start Earning From Your\nCreativity Today"}
              className="text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-tight text-white"
              style={{ fontFamily: "var(--font-display)" }}
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="mt-5 max-w-md text-[14px] leading-relaxed text-white/85"
            >
              Join thousands of creators getting paid instantly for the content they
              already love to make. No barriers, no delays — just real earnings, your way.
            </motion.p>
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}
              href="/signup"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0e0a1f] px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-black"
            >
              Get Started Now
            </motion.a>
          </div>

          {/* Image collage */}
          <div className="relative z-10 grid grid-cols-3 gap-3">
            {collageImages.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.2 + i * 0.08,
                }}
                className={`relative overflow-hidden rounded-2xl ring-2 ring-white/30 ${
                  i % 3 === 1 ? "translate-y-6" : ""
                }`}
                style={{ aspectRatio: "3 / 4" }}
              >
                <img
                  src={src}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
