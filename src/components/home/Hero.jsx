// import React, { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import HeroVideo from "../../assets/hero_video.mp4.mp4";

// gsap.registerPlugin(ScrollTrigger);

// export default function Hero() {
  //   const videoRef = useRef(null);
  //   const sectionRef = useRef(null);
  //   const hero__h2 = useRef(null);
  
  //   useEffect(() => {
    //     const video = videoRef.current;
    //     const section = sectionRef.current;
    
    //     const hero_h2 = hero__h2.current;
    
    //     // Timeline for scroll animation
    //     const tl = gsap.timeline({
      //       scrollTrigger: {
        //         trigger: section,
        //         start: "top top",
        //         end: "+=150%", // control how long it stays pinned
//         pin: true,
//         scrub: true,
//         markers: false, // turn on for debugging
//       },
//     });

//     // Animate video width while pinned
//     tl.fromTo(
  //       video,
  //       { width: "80%" },
  //       { width: "100%", ease: "power2.out", duration: 1 },
  //     );
  
  //     return () => {
    //       ScrollTrigger.getAll().forEach((st) => st.kill());
    //       tl.kill();
    //     };
    //   }, []);
    
    //   return (
      //     <section
      //       ref={sectionRef}
      //       className="hero-section flex flex-col items-center justify-center bg-gray-50"
      //       style={{ height: "150vh", position: "relative" }}
      //     >
      //       <h2 ref={hero__h2} className="text-4xl mb-20 font-bold text-center hero_h2">
      //         Lorem ipsum dolor sit amet consectetur adipisicing elit. At, neque.
      //       </h2>
      
      //       <video
      //         ref={videoRef}
      //         autoPlay
      //         muted
      //         loop
      //         playsInline
//         preload="auto"
//         style={{
  //           width: "80%",
//           height: "100vh",
//           objectFit: "cover",   
//           borderRadius: "16px",
//           transition: "width 0.5s ease-out",
//         }}
//       >
//         <source src={HeroVideo2} type="video/mp4" />
//         Your browser does not support the video tag.
//       </video>
//     </section>
//   );
// }



import React, { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroVideo2 from "../../assets/hero_video.mp4.mp4";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  useEffect(() => {
    const vid = gsap.timeline({
      scrollTrigger: {
        trigger: ".five-section",
        start: "top top",
        end: "+=100%",
        scrub: 2,
        pin: true,
        delay: 2,
      },
    });

    vid.to(".img-container img", {
      yPercent: -60,
      scale: 1.3,
      ease: "none",
    });

    // Cleanup triggers
    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <section className="five-section w-full h-full bg-white overflow-hidden pt-20">
      <div className="five-heading flex justify-center items-start w-full">
        <h1 className="text-[4rem] text-shadow-black font-bold text-base max-sm:text-sm text-center">Lorem, ipsum dolor sit amet consectetur adipisicing elit.</h1>
      </div>
      <div className="img-container flex justify-center w-full">
        <video src={HeroVideo2} className="w-4/5  translate-y-1/2">
        
        </video>
        {/* <img
          src="https://plus.unsplash.com/premium_photo-1671019820530-728527dec7e4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29vbCUyMGFydHxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000"
          alt="Animated Visual"
          className="w-4/5 translate-y-1/2 "
        /> */}
      </div>
    </section>
  );
}
