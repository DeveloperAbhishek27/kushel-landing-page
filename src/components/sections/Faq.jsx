"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  fadeUp,
  staggerContainer,
  buttonAnimation,
} from "../../animations/motionVariants";
import { FiPlus, FiMinus } from "react-icons/fi";

const faqs = [
  {
    q: "How much does a website consultant cost?",
    a: "Costs vary based on scope, experience, and project complexity.",
  },
  {
    q: "How much should I pay for website design?",
    a: "Pricing depends on features, pages, and custom design needs.",
  },
  {
    q: "How much does a small website cost?",
    a: "A basic small website is usually more affordable with fewer pages.",
  },
  {
    q: "How much does a basic 5 page website cost?",
    a: "A standard 5 page site cost depends on design and functionality.",
  },
  {
    q: "How long does a website take to build?",
    a: "Timelines range from a few days to several weeks.",
  },
  {
    q: "Is maintaining the website is costly?",
    a: "Maintenance cost depends on hosting, updates, and support.",
  },
];

export default function Faq() {
  const [active, setActive] = useState(null);

  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="bg-[#f7f7fc] py-16"
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <motion.h2
          variants={fadeUp}
          className="text-center text-2xl md:text-3xl font-semibold text-[#2b2b2b] tracking-[4px]"
        >
          FREQUENTLY ASKED <span className="text-primary">QUESTION</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="text-center text-[#6b6b6b] mt-4 mb-8"
        >
          Here are some common queries and question that brands ask.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto ">
          {faqs.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-white rounded px-6 py-4 flex flex-col justify-center  shadow-sm"
            >
              <button
                onClick={() => setActive(active === i ? null : i)}
                className="flex items-center justify-between text-left"
              >
                <span className="text-[#2b2b2b] text-[17px]">{item.q}</span>

                <span className="w-9 h-9 flex items-center justify-center rounded-full bg-primary text-white">
                  {active === i ? <FiMinus /> : <FiPlus />}
                </span>
              </button>

              <AnimatePresence>
                {active === i && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-[#6b6b6b] mt-3 text-sm leading-relaxed"
                  >
                    {item.a}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUp} className="text-center mt-8">
          <h3 className="text-2xl text-[#2b2b2b] mb-6">
            Got More Questions On Your Mind?
          </h3>

          <motion.button
            whileHover={buttonAnimation.whileHover}
            whileTap={buttonAnimation.whileTap}
            transition={buttonAnimation.transition}
            className="bg-primary text-white px-10 py-4  text-[13px] font-medium shadow-md"
          >
            Ask Us a question →
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}
