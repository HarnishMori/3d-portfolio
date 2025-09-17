import { useRef } from "react";
import AnimatedHeadersection from "../components/AnimatedHeadersection";
import { servicesData } from "../Constants";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap, { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger)

const Services = () => {
  const text =
    "I build secure, high-performence full-stack apps with smooth UX to drive growth not headaches";
  const serviceRef = useRef([]);
  const isDesktop = useMediaQuery({ minWidth: "48rem " });

    useGSAP(()=>{
        serviceRef.current.forEach((el)=>{
            if(!el) return;

            gsap.from(el , {
                y:200,
                scrollTrigger:{
                    trigger:el,
                    start: "top 80%"
                },
                duration:1,
                ease: "circ.out"
            })
        })
    }, [])

  return (
    <section id="services" className="min-h-screen bg-black rounded-t-4xl">
      <AnimatedHeadersection
        subTitle={"behind the scene, beyond the screen"}
        title={"Services "}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      {servicesData.map((service, index) => (
        <div
          className="px-10 sticky pt-6 text-white bg-black border-t-2 birder-white/30 top-0"
          key={index}
          style={
            isDesktop
              ? {
                  top: `calc(10vh + ${index * 5}em)`,
                  marginBottom: `${(servicesData.length - index - 1) * 5}rem`,
                }
              : { top: 0 }
          }
          ref={(el) => {
            serviceRef.current[index] = el;
          }}
        >
          <div className="flex items-center justify-beetween gap-4 font-light">
            <div className="flex flex-col gap-6">
              <h2 className="text-4xl lg:text-5xl">{service.title}</h2>
              <p className="text-xl leading-relaxed tracking-widest lg:text-2xl text-white/60 text-pray">
                {service.description}
              </p>
              <div className="flex flex-col gap-2 text-2xl sm:gap-4 lg:text-3xl text-white/80">
                {" "}
                {service.items.map((item, idx) => (
                  <div key={`item-${index}-${idx}`}>
                    <h3 className="flex">
                      <span className="mr-12 text-lg text-white/30 ">
                        0{idx + 1}
                      </span>
                      {item.title}
                    </h3>
                    {idx < service.items.length - 1 && (
                      <div className="w-full h-1 my-2 bg-white/30" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Services;
