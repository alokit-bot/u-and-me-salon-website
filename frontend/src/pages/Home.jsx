import React from "react";
import Header from "../components/salon/Header";
import Hero from "../components/salon/Hero";
import About from "../components/salon/About";
import Services from "../components/salon/Services";
import WhyUs from "../components/salon/WhyUs";
import Gallery from "../components/salon/Gallery";
import Testimonials from "../components/salon/Testimonials";
import VisitUs from "../components/salon/VisitUs";
import Footer from "../components/salon/Footer";

export default function Home() {
  return (
    <main data-testid="home-page" className="bg-[#fafaf7] min-h-screen">
      <Header />
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <VisitUs />
      <Footer />
    </main>
  );
}
