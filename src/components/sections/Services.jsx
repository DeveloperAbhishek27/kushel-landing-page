import React from "react";
import { motion } from "framer-motion";
import {
  fadeUp,
  staggerContainer,
  cardFadeUp,
  buttonAnimation,
} from "../../animations/motionVariants";
import {
  FiArrowRight,
  FiPenTool,
  FiShoppingCart,
  FiCode,
} from "react-icons/fi";

const Services = () => {
  const services = [
    {
      title: "UI/UX DESIGN",
      desc: "An ordinary solution can dominate the Industry with significant design which is why, We at Kushel Digi make sure to provide you with innovative and user-friendly designs. User interface and User Experience design is an integral part of any digital marketing strategy and online enterprise.",
      icon: <FiPenTool />,
      color: "text-pink-500",
      bg: "bg-pink-50",
      borderColor: "border-pink-400",
    },
    {
      title: "E-COMMERCE DEVELOPMENT",
      desc: "The growth of any business requires the use of e-commerce as a channel and instrument. Everything is now easy to reach and merely a click away. E-commerce solutions have made the relationship between the client and the consumer more effective and user-friendly.",
      icon: <FiShoppingCart />,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      borderColor: "border-emerald-400",
    },
    {
      title: "WEBSITE & APP DEVELOPMENT",
      desc: "Our team of experts strives to develop the ideal website in accordance with your needs and expectations. Having a website for your business increases your credibility and awareness among the audiences.",
      icon: <FiCode />,
      color: "text-blue-600",
      bg: "bg-blue-50",
      borderColor: "border-blue-400",
    },
  ];

  return (
    <section className=" pb-10 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 ">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-semibold text-[#404040]">
            OUR SERVICES
          </h2>
          <p className="text-gray-600 mt-1 text-2xl">We are expert in</p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardFadeUp}
              transition={{ duration: 0.3 }}
              className="bg-transparent border group border-gray-400/30 rounded px-4 py-6 shadow-sm hover:shadow transition-all duration-300"
            >
              <div
                className={`w-16 h-16 mb-6 group-hover:rotate-12 transition-transform duration-300 flex items-center justify-center rounded-full text-3xl border-2 border-dotted ${service.borderColor} ${service.bg} ${service.color}`}
              >
                {service.icon}
              </div>

              <h3 className="font-semibold text-lg mb-4 text-primary">
                {service.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {service.desc}
              </p>

              <div className="flex items-center gap-2 text-sm font-medium cursor-pointer ">
                <span className="text-gray-700 hover:text-primary transition">
                  LEARN MORE
                </span>
                <FiArrowRight className="hover:translate-x-2 transition-transform duration-300 text-primary" />
              </div>
            </motion.div>
          ))}
        </motion.div>
        <div className=" flex items-center mt-10 justify-center">
          {" "}
          <motion.button
            {...buttonAnimation}
            className="bg-primary flex items-center gap-1 justify-center w-52 text-white px-8 py-4  shadow"
          >
            Get Started <FiArrowRight />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Services;
