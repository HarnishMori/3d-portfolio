import Navbar from "./Sections/Navbar";
import Hero from "./Sections/Hero";
import ServiceSummary from "./Sections/ServiceSummary";
import Services from "./Sections/Services";
import ReactLenis from "lenis/react";
import About from "./Sections/about";
import Works from "./Sections/Works";
import ContactSummary from "./Sections/ContactSummary";

const App = () => {
  return (
    <ReactLenis root className="relative w-full min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <ServiceSummary />
      <Services/>
      <About/>
      <Works/>
      <ContactSummary/>
      <section className="min-h-screen" />
      <section className="min-h-screen" />
      <section className="min-h-screen" />
      <section className="min-h-screen" />
      <section className="min-h-screen" />
      <section className="min-h-screen" />
    </ReactLenis>
  );
};

export default App;
