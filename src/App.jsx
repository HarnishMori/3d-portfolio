import React from "react";
import Navbar from "./Sections/Navbar";
import Hero from "./Sections/Hero";
import ServiceSummary from "./Sections/ServiceSummary";
import Services from "./Sections/Services";

const App = () => {
  return (
    <div className="relative w-full min-h-screen overflow-x-hidden">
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
    </div>
  );
};

export default App;
