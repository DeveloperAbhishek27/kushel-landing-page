"use client";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import {
  fadeUp,
  staggerContainer,
  buttonAnimation,
} from "../../animations/motionVariants";

export default function WeAreKnownFor() {
  const points = [
    "99.9% Uptime with web acceleration. Caching and compression enabled High-Traffic Websites & Apps development service to scale up sales and support hundreds of thousands of users in a fast, reliable manner.",
    "Clear terms and conditions, Robust data security to protect your customers' information. Providing Complete Ownership and Control your project. No Fake Commitment, Delivery on time",
    "Free Website Audit, Quick Review, 24x7 tech support. Easy to use complete Website Application end-to-end Analytics With Accelerated Mobile Pages (AMP)",
    "Use of Latest technologies like React Web Development, Vue JS Web Development, NodeJS Web Developers for web development & Website design service in India.",
    "Website UX Ui Design, Wireframing, Prototyping in figma before actually developing the webpages to make sure we’re heading towards the right direction.",
  ];

  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="bg-white py-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_400px] gap-12 items-center">
          <div>
            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl font-semibold text-[#333] mb-4"
            >
              WE ARE KNOW FOR
            </motion.h2>

            <div className="">
              {points.map((text, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  className="flex items-start gap-4"
                >
                  <FaCheckCircle className="text-green-500 text-[13px] mt-4 flex-shrink-0" />
                  <p className="text-[#444] text-[17px] mt-2 ">{text}</p>
                </motion.div>
              ))}
            </div>

            <motion.button
              variants={fadeUp}
              whileHover={buttonAnimation.whileHover}
              whileTap={buttonAnimation.whileTap}
              transition={buttonAnimation.transition}
              className="mt-6 bg-primary  text-white px-14 py-4 text-[15px] font-medium tracking-wide"
            >
              CALL NOW →
            </motion.button>
          </div>

          <motion.div
            variants={fadeUp}
            className="flex justify-center lg:justify-end items-center lg:items-start"
          >
            <div className="relative w-[360px] h-[360px]">
              <div className="absolute inset-0 rounded-full bg-[#d9d9d9]" />
              <div className="absolute inset-4 rounded-full border-[10px] border-white overflow-hidden">
                <img
                  src="/consultation-man.png"
                  alt="Consultant"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
