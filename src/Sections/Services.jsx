import AnimatedHeadersection from "../components/AnimatedHeadersection";

const Services = () => {
  const text =
    "I build secure, high-performence full-stack apps with smooth UX to drive growth not headaches";
  return (
    <section id="services" className="min-h-screen bg-black rounded-t-4xl">
      <AnimatedHeadersection
        subTitle={"behind the scene, beyond the screen"}
        title={"Services "}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
    </section>
  );
};

export default Services;
