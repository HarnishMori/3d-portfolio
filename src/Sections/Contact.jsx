import { useGSAP } from "@gsap/react";
import AnimatedHeadersection from "../components/AnimatedHeadersection";
import Marquee from "../components/Marquee";
import { socials } from "../Constants";
import gsap from "gsap/all";
const Contact = () => {
  const text = `Got a question, how or project Idea?
    WE’D love to hear from you and discus further!`;
    const items = [
    "just imagin, I code",
    "just imagin, I code",
    "just imagin, I code",
    "just imagin, I code",
  ];
  useGSAP(()=>{
    gsap.from(".social-link",{
        y:100,
        opacity:0,
        duration:1,
        delay:0.5,
        stagger:0.3,
        ease:"back.out",
        scrollTrigger:{
            trigger:".social-link",
            // start:"top 80%",
        }
    })
  })
  return (
    <section
      id="contact"
      className="flex flex-col justify-between min-h-screen bg-black"
    >
      <div>
        <AnimatedHeadersection
          subTitle={"You Dream It, I Code it"}
          title={"Contact Me"}
          text={text}
          textColor={"text-white"}
          withScrollTrigger={true}
        />
      </div>{" "}
      <div className="flex px-10 font-light text-white uppercase lg:text-[32px] text-[26px] mb-10 leading-none">
        <div className="flex flex-col gap-10 w-full">
          <div className="social-link">
            <h2>E-mail</h2>
            <div className="w-full h-1 my-2 bg-white/30" />
            <p className="text-xl tracking-wider lowercase md:text-2xl lg:text-3xl">
              mori.harnish@gmail.com
            </p>
          </div>
          <div className="social-link">
            <h2>Phone</h2>
            <div className="w-full h-1 my-2 bg-white/30" />
            <p className="text-xl lowercase md:text-2xl lg:text-3xl">+91 9106229200</p>
          </div>
          <div className="social-link">
            <h2>Social Media</h2>
            <div className="w-full h-1 my-2 bg-white/30" />
            <p className="flex flex-wrap gap-2">
              {socials.map((social, index) => (
                <a key={index} href={social.href} target="_blank" className="text-xm leading-loose tracking-widest uppercase md:text-sm hover:text-white/80 transition-colors duration-200 cursor-pointer">
                    {social.name}
                </a>
              ))}
            </p>
          </div>
        </div>
      </div>
      <Marquee 
      items={items} className="text-white bg-transperent"/>
    </section>
  );
};

export default Contact;
