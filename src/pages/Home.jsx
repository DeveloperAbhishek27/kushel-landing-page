import React from "react";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Services from "../components/sections/Services";
import TechSlider from "../components/sections/TechSlider";
import Contact from "../components/sections/Contact";
import ConsultationSection from "../components/sections/ConsultationSection";
import Faq from "../components/sections/Faq";
import WeAreKnownFor from "../components/sections/WeAreKnownFor";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <TechSlider />
      <WeAreKnownFor />
      <Faq />
      <ConsultationSection />
      <Contact />
    </>
  );
};

export default Home;
