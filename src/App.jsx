import React from "react";
import Navbar from "./Sections/Navbar";
import Hero from "./Sections/Hero";
import ServiceSummary from "./Sections/ServiceSummary";
import Services from "./Sections/Services";
import ReactLenis from "lenis/react";

const App = () => {
  return (
    <ReactLenis root className="relative w-full min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <ServiceSummary />
      <Services/>
      {/* <section className="min-h-screen" />
      <section className="min-h-screen" />
      <section className="min-h-screen" />
      <section className="min-h-screen" />
      <section className="min-h-screen" />
      <section className="min-h-screen" /> */}
    </ReactLenis>
  );
};

export default App;
