"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import images from "@/assets";
import ContactSection from "@/components/PageSections/sections/ContactSection";

// Built-in Contact Us page, used when no sections are set in Sanity (Pages → Contact Us).
export default function ContactPage() {
  return (
    <>
      <div className="w-full">
        {/* Banner */}
        <header className="relative w-full max-md:h-[300px]">
          <Image
            src={images.AboutHeader}
            alt="Contact"
            className="w-full max-md:h-full object-cover"
          />
          <div className="absolute bottom-10 left-20 max-md:left-5 max-md:bottom-7">
            <h1 className="text-6xl max-md:text-3xl font-semibold text-white">Contact Us</h1>
          </div>
        </header>

        {/* Intro */}
        <section className="py-16 px-4 text-center max-w-3xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-semibold text-[#10797C] mb-4"
          >
            Let’s Connect
          </motion.h3>
          <p className="text-gray-600 text-lg">
            Whether you have a query, partnership idea, or business proposal — we’re here to help. Fill the form below and we’ll get back to you promptly.
          </p>
        </section>

        <ContactSection />
      </div>
    </>
  );
}
