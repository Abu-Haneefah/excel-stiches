// import React from "react";

import ConsultationSection from "./components/Consultation";
import Footer from "./components/Footer";
import HeroSection from "./components/Hero";
import MeetMonsuroh from "./components/MeetAjoke";
import ServicesSection from "./components/Services";
import TestimonialsSection from "./components/Testimonials";

function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <MeetMonsuroh />
      <TestimonialsSection />
      <ConsultationSection />
      <Footer />
    </>
  );
}

export default HomePage;
