import React from "react";
import { motion } from "framer-motion";
import {
  fadeUp,
  staggerContainer,
  cardFadeUp,
  HoverBounce,
  buttonAnimation,
} from "../../animations/motionVariants";

const About = () => {
  return (
    <section className=" py-16 bg-white  overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h1 className="  text-8xl font-bold text-gray-200 opacity-60  leading-relaxed select-none pointer-events-none hidden lg:block">
              ABOUT US
            </h1>
            <h3 className="text-xl text-gray-700 ">Hire Top Website</h3>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Designers & Developers
            </h2>

            <p className="text-gray-600  text-[16px] max-w-lg leading-relaxed mb-8">
              If you’re looking to hire expert website designers and developers,
              you've come to the right place to construct a website that stands
              out in aesthetics and functionality. We have the ability to offer
              a wide range of services. As we have a comprehensive understanding
              of website design and exposure across sectors all over the world,
              we also build websites that provide customers with the best first
              impression on digital platforms. Here’s what we look for when
              hiring web designers to revitalize your company’s online presence.
            </p>

            <motion.button
              {...buttonAnimation}
              className="bg-[#2a3855] w-52 text-white px-8 py-4 rounded shadow-md"
            >
              QUICK ENQUIRY
            </motion.button>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {[
              {
                title: "Great UI / UX",
                desc: "Our designs have great UI which results in great UX as well.",
              },
              {
                title: "SEO Friendly",
                desc: "Our websites are built with features to help your website rank higher.",
              },
              {
                title: "Clean Coding",
                desc: "Coding is kept clean and optimised as per industry standard.",
              },
              {
                title: "Responsive Design",
                desc: "Our Designs are device friendly across all platforms and screen sizes.",
              },
            ].map((item, index) => (
              <motion.div key={index} variants={cardFadeUp} className="h-full">
                <motion.div
                  key={index}
                  whileHover={HoverBounce.whileHover}
                  transition={HoverBounce.transition}
                  className="border border-primary rounded p-5  h-full text-center bg-white shadow "
                >
                  <h4 className="text-primary text-lg font-semibold mb-3">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 text-sm ">{item.desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
