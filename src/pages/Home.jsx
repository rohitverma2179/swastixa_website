import React from "react";
import Hero from "../components/home/Hero";
import FeaturedWork from "../components/home/FeaturedWork";
import HomeCard from "../components/home/HomeCard";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedWork />
      <HomeCard />
    </main>
  );
}
