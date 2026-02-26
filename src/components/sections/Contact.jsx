import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  cardFadeUp,
  fadeUp,
  buttonAnimation,
} from "../../animations/motionVariants";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";

const Contact = () => {
  const [activeTab, setActiveTab] = useState("address");

  return (
    <section className="bg-[#f3f3f3] py-16">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-12">
        <motion.div
          variants={cardFadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-semibold text-[#1f2d3d]">Contact Us</h2>
          <p className="text-gray-500 mt-1 mb-8">
            Please Complete The Below Form. We Will Get In Touch With You
          </p>

          <form className="space-y-6  pr-0 lg:pr-16">
            <div className="grid md:grid-cols-2 gap-5">
              <input className="input" placeholder="Name*" />
              <input className="input" placeholder="Phone Number*" />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <input className="input" placeholder="Email Address*" />
              <input className="input" placeholder="Location" />
            </div>

            <input className="input" placeholder="Business Name" />

            <textarea className="input h-32" placeholder="Message" />

            <div className="bg-white rounded shadow-sm p-4 w-fit">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border" />
                <span className="text-sm">I’m Not A Robot</span>
              </div>
            </div>

            <motion.button
              {...buttonAnimation}
              className="bg-primary text-white px-10 py-3 w-full sm:w-fit shadow"
            >
              Submit →
            </motion.button>
          </form>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex gap-8 border-b-2 mb-8">
            <button
              onClick={() => setActiveTab("address")}
              className={`pb-2 ${
                activeTab === "address"
                  ? "text-blue-600 border-b-2 text-2xl border-blue-600"
                  : "text-gray-500 text-2xl"
              }`}
            >
              Address
            </button>
            <button
              onClick={() => setActiveTab("map")}
              className={`pb-2 ${
                activeTab === "map"
                  ? "text-blue-600 border-b-2   text-2xl border-blue-600"
                  : "text-gray-500 text-2xl"
              }`}
            >
              Google Maps
            </button>
          </div>

          {activeTab === "address" ? (
            <div className="space-y-10">
              <InfoItem
                icon={<FiMapPin />}
                title="OUR LOCATION"
                text="G-9, First Floor, Sector 63, Noida"
              />
              <InfoItem
                icon={<FiMail />}
                title="SEND US MAIL"
                text="info@kusheldigi.com"
              />
              <InfoItem
                icon={<FiPhone />}
                title="CALL US"
                text="+91 9045301702"
              />
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full h-[300px] rounded-lg overflow-hidden shadow"
            >
              <iframe
                title="map"
                src="https://www.google.com/maps?q=G-9,First%20Floor,Sector%2063,Noida&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

const InfoItem = ({ icon, title, text }) => (
  <div className="flex items-start  mt-10 gap-4">
    <div className="w-14 h-14 bg-white rounded-full shadow flex items-center justify-center text-blue-600 text-xl">
      {icon}
    </div>
    <div>
      <h4 className="font-semibold text-[#1f2d3d]">{title}</h4>
      <p className="text-gray-600">{text}</p>
    </div>
  </div>
);

export default Contact;
