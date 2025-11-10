import React from "react";
import WorkList from "../components/work/WorkList";
import WorkCard from "../components/work/WorkCard";
// import AnimatedSection from "../components/work/AnimatedSection";
// import HeroScrollSection from "../components/work/HeroScrollSection";
// import Gsap from "../components/work/Gsap";

export default function Work() {
  return (
    <main>
      {/* <HeroScrollSection /> */}
      {/* <AnimatedSection /> */}
      {/* <Gsap /> */}
      <WorkList />
      <WorkCard />
    </main>
  );
}
