"use client";
import { motion } from "framer-motion";
import {
  fadeUp,
  staggerContainer,
  buttonAnimation,
} from "../../animations/motionVariants";

export default function ConsultationSection() {
  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="bg-[#002b48]  py-16 text-center"
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-8 ">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-white text-2xl md:text-3xl font-bold mb-4"
        >
          Get Free Consultation
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-[#c5ddeb] text-lg md:text-xl mb-10"
        >
          Book An Appointment With Our Team Through Google Meet / Zoom Call
        </motion.p>

        <motion.button
          variants={fadeUp}
          whileHover={buttonAnimation.whileHover}
          whileTap={buttonAnimation.whileTap}
          transition={buttonAnimation.transition}
          className="bg-primary text-white px-8 py-4 rounded-full text-[16px] font-medium shadow-md"
        >
          Schedule a meeting →
        </motion.button>
      </div>
    </motion.section>
  );
}
