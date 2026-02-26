import { motion } from "framer-motion";
import {
  fadeUp,
  fadeDown,
  staggerContainer,
  cardFadeUp,
  buttonAnimation,
} from "../../animations/motionVariants";
import { FiPhone } from "react-icons/fi";

const Hero = () => {
  return (
    <section className="w-full bg-[#ebf2f9] py-24  relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12  place-content-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-4 w-full md:text-left text-center"
          >
            <div>
              <motion.p
                variants={fadeDown}
                className="text-gray-600 text-lg mb-2"
              >
                Welcome to Kushel Digi
              </motion.p>

              <motion.h1
                variants={fadeUp}
                className="text-3xl lg:text-[38px] font-semibold text-black leading-[1.2]"
              >
                Revolutionising your business through Technology.
              </motion.h1>
            </div>

            <motion.p
              variants={fadeUp}
              className="text-gray-800  font-semibold   max-w-xl"
            >
              We are a leading company, which has been offering technology
              solutions across the globe for almost 5 years.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col w-full sm:flex-row items-center md:justify-start justify-center gap-4 pt-6"
            >
              <motion.button
                {...buttonAnimation}
                className="bg-[#2a3855] w-56 rounded shadow-md text-white px-5 py-4 font-medium"
              >
                QUICK ENQUIRY
              </motion.button>

              <motion.a
                href="tel:9045301702"
                {...buttonAnimation}
                className="bg-primary w-56 rounded shadow-md text-white px-5 py-4 font-medium flex items-center justify-center gap-2"
              >
                <FiPhone className="text-lg" />
                9045301702
              </motion.a>
            </motion.div>

            <motion.ul
              variants={fadeUp}
              className="flex flex-wrap lg:justify-start justify-center gap-4  pt-4 font-semibold text-gray-900"
            >
              <li>• UI/UX DESIGN</li>
              <li>• WEBSITE & APP DEVELOPMENT</li>
              <li>• E-COMMERCE DEVELOPMENT</li>
            </motion.ul>
          </motion.div>

          <div className="w-full flex  lg:justify-end ">
            {" "}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="relative w-full max-w-md  mx-auto lg:mx-0"
            >
              <div className="bg-[#252a2d] text-white px-4 py-6 shadow-xl relative z-10">
                <h2 className="text-base text-center font-semibold mb-1">
                  Hire A Top Global Talent To Grow Your Business !
                </h2>

                <p className="mb-5 text-gray-200 text-center text-sm ">
                  Get Free Quote
                </p>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  <motion.input
                    variants={cardFadeUp}
                    type="text"
                    placeholder="Your Name*"
                    className="p-2.5 bg-gray-100 text-black text-sm placeholder:text-xs placeholder:text-gray-500 "
                  />

                  <motion.input
                    variants={cardFadeUp}
                    type="text"
                    placeholder="Phone Number*"
                    className="p-2.5 bg-gray-100 text-black text-sm placeholder:text-xs placeholder:text-gray-500 "
                  />

                  <motion.input
                    variants={cardFadeUp}
                    type="email"
                    placeholder="Email Address"
                    className="p-2.5 bg-gray-100 text-black text-sm placeholder:text-xs placeholder:text-gray-500 "
                  />

                  <motion.select
                    variants={cardFadeUp}
                    className="p-2.5 bg-gray-100 text-black text-sm "
                  >
                    <option>Services</option>
                  </motion.select>

                  <motion.h3
                    variants={cardFadeUp}
                    className="md:col-span-2 text-white text-base  mt-3"
                  >
                    Additional Details
                  </motion.h3>

                  <motion.input
                    variants={cardFadeUp}
                    type="text"
                    placeholder="Select Budget"
                    className="p-2.5 bg-gray-100 text-black text-sm placeholder:text-xs placeholder:text-gray-500 "
                  />

                  <motion.input
                    variants={cardFadeUp}
                    type="text"
                    placeholder="Best Start Date"
                    className="p-2.5 bg-gray-100 text-black text-sm placeholder:text-xs placeholder:text-gray-500 "
                  />
                </motion.div>

                <button className="w-full absolute left-0   mt-6 py-6 bg-[#3c83cb]  text-sm font-medium  hover:bg-[#3c84cbe0] transition">
                  Send a Message
                </button>
              </div>

              <div className="absolute -bottom-16 -right-10 w-[450px] h-[450px] bg-[#b7d1ec] rounded-full opacity-80 "></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
