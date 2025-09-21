import { Icon } from "@iconify/react";
import AnimatedHeadersection from "../components/AnimatedHeadersection";
import { projects } from "../Constants";
import { useState } from "react";
import { useRef } from "react";
import { gsap } from "gsap/all";
import { useGSAP } from "@gsap/react";

const Works = () => {
  const text = `Featured works that blend creativity and strategy, built to leave a lasting impression.`;

  const [currentIndex, setCurrentIndex] = useState(null);
  const previewRef = useRef(null);
  const moveX = useRef(null);
  const moveY = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const overlayRef = useRef([]);

  useGSAP(() => {
    moveX.current = gsap.quickTo(previewRef.current, "x", {
      duration: 1.5,
      easw: "power3.out",
    });
    moveY.current = gsap.quickTo(previewRef.current, "y", {
      duration: 2,
      easw: "power3.out",
    });
    gsap.from("#project", {
      y: 100,
      opacity: 0,
      duration: 1,
      delay: 0.5,
      stagger: 0.3,
      ease: "back.out",
      scrollTrigger: {
        trigger: "#project",
      },
    });
  }, []);

  const handleMouseEnter = (index) => {
    if (window.innerWidth < 768) return;
    setCurrentIndex(index);

    const el = overlayRef.current[index];
    if (!el) return;
    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      {
        clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)",
      },
      {
        clipPath: "polygon(0 0, 100% 0%, 100% 100%, 0% 100%)",
        duration: 0.15,
        ease: "power2.out",
      }
    );
    gsap.to(previewRef.current, {
      opacity: 1,
      duration: 0.3,
      scale: 1,
      ease: "power2.out",
    });
  };
  const handleMouseLeave = (index) => {
    if (window.innerWidth < 768) return;
    setCurrentIndex(null);

    const el = overlayRef.current[index];
    if (!el) return;
    gsap.killTweensOf(el);
    gsap.to(el, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)",
      duration: 0.2,
      ease: "power2.in",
    });

    gsap.to(previewRef.current, {
      opacity: 0,
      duration: 0.3,
      scale: 0.95,
      ease: "power2.out",
    });
  };
  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return;
    mouseRef.current.x = e.clientX + 24;
    mouseRef.current.y = e.clientY - 24;
    moveX.current(mouseRef.current.x);
    moveY.current(mouseRef.current.y);
  };

  return (
    <section id="works" className="flex flex-col min-h-screen ">
      <AnimatedHeadersection
        subTitle={"Logic meeets Asthetics, Seamlessly"}
        title={"Works"}
        text={text}
        textColor={"text-black"}
        withScrollTrigger={true}
      />
      <div
        className="relative flex flex-col font-light "
        onMouseMove={handleMouseMove}
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            id="project"
            className="relative flex flex-col gap-1 py-5 cursor-pointer group md:gap-0"
            onMouseEnter={() => {
              handleMouseEnter(index);
            }}
            onMouseLeave={() => {
              handleMouseLeave(index);
            }}
          >
            <div
              ref={(el) => {
                overlayRef.current[index] = el;
              }}
              className="absolute inset-0 hidden md:block duration-200 bg-black -z-10 clip-path"
            />
            {/* title */}
            <div className="flex justify-between px-10 text-black transition-all duration-500 md:group-hover:px-12 md:group-hover:text-white">
              <h2 className="lg:text-[32px] text-[26px] leading-none">
                {project.name}
              </h2>
              <Icon icon="uim:arrow-up-right" className="md:size-6 size-5" />
            </div>
            {/* divider */}
            <div className="w-full h-0.5 bg-black/80" />
            {/* framework */}
            <div className="flex px-10 text-xs uppercase transition-all duration-500 md:text-sm gap-x-5 md:group-hover:px-12 ">
              {project.frameworks.map((framework) => (
                <p
                  key={framework.id}
                  className="text-black transition-colors duration-500 md:group-hover:text-white"
                >
                  {framework.name}
                </p>
              ))}
            </div>
            {/* mobile preview images */}
            <div
              id="images"
              className="relative flex items-center justify-center px-10 md:hidden h-[400px]"
            >
              <img
                src={project.bgImage}
                alt={`${project.name}-bg-image`}
                className="object-cover w-full h-full rounded-md brightness-50"
              />
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.name}-image`}
                  className="absolute bg-center px-14 rounded-xl"
                />
              ) : project.video ? (
                <video
                  src={project.video}
                  className="absolute bg-center px-14 rounded-xl"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ) : null}
            </div>
          </div>
        ))}
        {/* desktop floating preview image  */}
        <div
          ref={previewRef}
          className="fixed -top-2/6 left-0 z-50 overflow-hidden border-8 border-black pointer-events-none w-[960px] md:block hidden opacity-0"
        >
          {currentIndex !== null && (
            <>
              {projects[currentIndex].image ? (
                <img
                  src={projects[currentIndex].image}
                  alt="preview"
                  className="object-cover w-full h-full"
                />
              ) : projects[currentIndex].video ? (
                <video
                  src={projects[currentIndex].video}
                  className="object-cover w-full h-full"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ) : null}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Works;
