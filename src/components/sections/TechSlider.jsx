import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiArrowLeft } from "react-icons/fi";
import { cardFadeUp, HoverBounce } from "../../animations/motionVariants";
import {
  SiReact,
  SiFlutter,
  SiKotlin,
  SiWordpress,
  SiPhp,
  SiLaravel,
  SiAndroid,
  SiApple,
} from "react-icons/si";

const TechSlider = () => {
  const sliderRef = useRef(null);

  useEffect(() => {
    const container = sliderRef.current;

    const autoSlide = setInterval(() => {
      if (!container) return;

      const cardWidth = 160;
      container.scrollBy({ left: cardWidth, behavior: "smooth" });

      if (
        container.scrollLeft + container.clientWidth >=
        container.scrollWidth - 10
      ) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(autoSlide);
  }, []);
  const scroll = (direction) => {
    const container = sliderRef.current;
    const cardWidth = 160;

    if (!container) return;

    container.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  //   const logos = [
  //     "/logos/react.png",
  //     "/logos/flutter.png",
  //     "/logos/kotlin.png",
  //     "/logos/wordpress.png",
  //     "/logos/php.png",
  //     "/logos/laravel.png",
  //     "/logos/android.png",
  //     "/logos/apple.png",
  //   ];

  const logos = [
    { icon: <SiReact className="text-[#61DAFB]" />, name: "React" },
    { icon: <SiFlutter className="text-[#02569B]" />, name: "Flutter" },
    { icon: <SiKotlin className="text-[#7F52FF]" />, name: "Kotlin" },
    { icon: <SiWordpress className="text-[#21759B]" />, name: "WordPress" },
    { icon: <SiPhp className="text-[#777BB4]" />, name: "PHP" },
    { icon: <SiLaravel className="text-[#FF2D20]" />, name: "Laravel" },
    { icon: <SiAndroid className="text-[#3DDC84]" />, name: "Android" },
    { icon: <SiApple className="text-black" />, name: "Apple" },
  ];
  const duplicateLogos = [...logos, ...logos];

  return (
    <section className="bg-[#f3f3f3] py-16 relative">
      <motion.div
        variants={cardFadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-6xl mx-auto px-4 text-center mb-10"
      >
        <h2 className="text-3xl font-semibold tracking-widest text-[#404040]">
          WE USE THIS PLATFORM
        </h2>
      </motion.div>

      <div className="relative max-w-6xl px-4 lg:px-8 mx-auto ">
        <div
          ref={sliderRef}
          className="flex gap-6   overflow-x-auto overflow-y-hidden scroll-smooth no-scrollbar px-14 py-8"
        >
          {duplicateLogos.map((item, index) => (
            <motion.div
              key={index}
              whileHover={HoverBounce.whileHover}
              transition={HoverBounce.transition}
              className="min-w-[140px] h-[120px] bg-white rounded shadow flex items-center justify-center text-5xl"
            >
              {item.icon}
            </motion.div>
          ))}
        </div>

        <div
          className="
  flex gap-4 justify-center mt-6
  lg:mt-0 lg:block
"
        >
          <button
            onClick={() => scroll("prev")}
            className="
    w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow

    lg:absolute lg:-left-3 lg:top-1/2 lg:-translate-y-1/2
  "
          >
            <FiArrowLeft />
          </button>
          <button
            onClick={() => scroll("next")}
            className="
    w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow

    lg:absolute lg:-right-3 lg:top-1/2 lg:-translate-y-1/2
  "
          >
            <FiArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TechSlider;
