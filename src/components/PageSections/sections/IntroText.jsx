"use client";

import { motion } from "framer-motion";

// "narrow" = Contact page intro, "wide" = Supply Chain page intro.
export default function IntroText({ heading, text, layout = "narrow" }) {
  const wide = layout === "wide";
  return (
    <section
      className={
        wide
          ? "py-16 px-4 text-center  mx-auto app__container"
          : "py-16 px-4 text-center max-w-3xl mx-auto"
      }
    >
      {heading && (
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-semibold text-[#10797C] mb-4"
        >
          {heading}
        </motion.h3>
      )}
      {text && (
        <p
          className={
            wide
              ? "text-gray-700 text-lg text-left max-md:text-center whitespace-pre-line"
              : "text-gray-600 text-lg whitespace-pre-line"
          }
        >
          {text}
        </p>
      )}
    </section>
  );
}
