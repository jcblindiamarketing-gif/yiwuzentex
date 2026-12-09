"use client";

import { motion } from "framer-motion";
import CmsImage from "../CmsImage";

// Same markup as the Supply Chain Management alternating sections.
export default function ImageText({ heading, text, image, imagePosition = "left", grayBackground }) {
  const right = imagePosition === "right";
  return (
    <section
      className={`flex flex-col ${right ? "md:flex-row-reverse" : "md:flex-row"}  gap-12 px-6 md:px-20 py-12${
        grayBackground ? " bg-gray-50" : ""
      }`}
    >
      {image?.asset?.url && (
        <motion.div
          initial={{ opacity: 0, x: right ? 40 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="md:w-1/2"
        >
          <CmsImage image={image} alt={heading || ""} />
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, x: right ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="md:w-1/2"
      >
        {heading && (
          <h4 className="text-4xl max-md:text-2xl font-semibold text-[#10797C] mb-4">{heading}</h4>
        )}
        {text && <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">{text}</p>}
      </motion.div>
    </section>
  );
}
