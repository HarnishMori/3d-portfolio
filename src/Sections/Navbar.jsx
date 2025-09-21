import React, { useEffect, useRef, useState } from "react";
import { socials } from "../Constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";
import { Link } from "react-scroll";

const Navbar = () => {
  const navRef = useRef(null);
  const linksRef = useRef([]);
  const contactRef = useRef(null);
  const topLineRef = useRef(null);
  const bottmLineRef = useRef(null);
  const tl = useRef(null);
  const iconTl = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [showBurger, setShowBurger] = useState(true);

  useGSAP(() => {
    gsap.set(navRef.current, { xPercent: 100 });
    gsap.set([linksRef.current, contactRef.current], {
      autoAlpha: 0,
      x: -20,
    });
    tl.current = gsap
      .timeline({ paused: true })
      .to(navRef.current, {
        xPercent: 0,
        duration: 1,
        ease: "power3.out",
      })
      .to(
        linksRef.current,
        {
          autoAlpha: 1,
          x: 0,
          stagger: 0.1,
          duration: 0.5,
          ease: "power2.out",
        },
        "<"
      )
      .to(
        contactRef.current,
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.5,
          ease: "power2.out",
        },
        "<+0.2 "
      );
    iconTl.current = gsap
      .timeline({ paused: true })
      .to(topLineRef.current, {
        rotate: 45,
        y: 3.3,
        duration: 0.3,
        ease: "power2.inOut",
      })
      .to(
        bottmLineRef.current,
        {
          rotate: -45,
          y: -3.3,
          duration: 0.3,
          ease: "power2.inOut",
        },
        "<"
      );
  }, []);

  useEffect(() => {
    let lastScrollY = window.screenY;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setShowBurger(currentScrollY <= lastScrollY || currentScrollY < 10);

      lastScrollY = currentScrollY 
    };
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    if (isOpen) {
      tl.current.reverse();
      iconTl.current.reverse();
    } else {
      tl.current.play();
      iconTl.current.play();
    }
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav
        ref={navRef}
        className="fixed z-50 flex flex-col justify-between w-fll h-full px-10 uppercase bg-black text-white/80 py-29 gap-y-10 md:w-1/2 left-1/2 "
      >
        <div className="flex flex-col text-5xl gap-y-2 md:text-6xl lg:text-8xl">
          {["home", "services", "about", "works", "contact"].map(
            (section, index) => (
              <div key={index} ref={(el) => (linksRef.current[index] = el)}>
                <Link
                  onClick={()=>{if (isOpen) toggleMenu();}}
                  to={`${section}`}
                  smooth = {true}
                  offset={-60}
                  duration={600}
                  className="transition-all duration-300 cursor-pointer hover:text-white "
                  href=""
                >
                  {" "}
                  {section}
                </Link>
              </div>
            )
          )}
        </div>
        <div
          ref={contactRef}
          className="flex flex-col flex-wrap justify-between gap-8 md:flex-row"
        >
          <div className="font-light">
            <p className="tracking-wider text-white/50">E-mail</p>
            <p className="text-xl tracking-widest lowercase text-pretty">
              mori.harnish@gmail.com
            </p>
          </div>
          <div className="font-light">
            <p className="tracking-wider text-white/50"> Social Media</p>
            <div className="flex flex-col flex-wrap md:flex-row gap-x-2">
              {socials.map((socials, index) => (
                <a
                  className="text-sm leadin-loos tracking-wider uppercase hover:text-white transitio-colors duration-300 "
                  key={index}
                  href={socials.href}
                >
                  {socials.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <div
        style={showBurger ? {clipPath: 'circle(50.0% at 50% 50%)'} : {clipPath: "circle(00.0% at 50% 50%)"}}
        onClick={toggleMenu}
        className="fixed z-50 flex flex-col items-center justify-center gap-1 transition-all duration-100 bg-black rounded-full cursor-pointer w-14 h-14 md:w-18 md:h-18 top-4 right-10"
      >
        <span
          ref={topLineRef}
          className="black w-8 h-0.5 bg-white rounded-full origin-center"
        >
          {" "}
        </span>
        <span
          ref={bottmLineRef}
          className="black w-8 h-0.5 bg-white rounded-full origin-center"
        >
          {" "}
        </span>
      </div>
    </>
  );
};

export default Navbar;
