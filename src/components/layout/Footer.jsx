import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../../animations/motionVariants";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaTwitter,
  FaYoutube,
  FaDribbble,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#001d4c] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('/world-map.png')] bg-center bg-cover pointer-events-none" />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-4 lg:px-8 py-16 relative z-10"
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-center border-b border-white/20 pb-8">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="logo" className="h-12" />
            <div>
              <h3 className="font-semibold text-lg leading-none">
                Kushel Digi
              </h3>
              <p className="text-[10px] tracking-[4px] text-white/80">
                SOLUTIONS
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-white/90">
            <div className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center">
              <FiMapPin />
            </div>
            <span>G-9, First Floor, Sector 63, Noida</span>
          </div>

          <div className="flex items-center gap-3 text-white/90">
            <div className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center">
              <FiMail />
            </div>
            <a href="mailto:shubham@kusheldigi.com">Shubham@Kusheldigi.Com</a>
          </div>

          <div className="flex items-center gap-3 text-white/90">
            <div className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center">
              <FiPhone />
            </div>
            <a href="tel:9045301702">9045301702</a>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-start  gap-10 items-center  pt-6 text-sm text-white/90">
          <div className="text-center lg:text-left">
            <p>© 2023 Kusheldigi. All Rights Reserved.</p>
            <p className="mt-3 flex flex-wrap justify-center lg:justify-start gap-2">
              <NavLink to="/about">About Us</NavLink>|
              <NavLink to="/insights">Insights</NavLink>|
              <NavLink to="/blog">Blog</NavLink>|
              <NavLink to="/privacy-policy">Privacy Policy</NavLink>|
              <NavLink to="/sitemap">Sitemap</NavLink>
            </p>
          </div>

          <div className="text-center  ml-0 lg:ml-7 lg:text-left">
            <p className="mb-3">Follow Us On</p>
            <div className="flex justify-center lg:justify-end gap-5 text-white/80 text-base">
              <a href="#" target="_blank" rel="noopener noreferrer">
                <FaDribbble />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaPinterestP />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaTwitter />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
