import React from "react";
import { Routes, Route } from "react-router-dom";

// === Layout Components ===
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";

// === Page Components ===
import Home from "./pages/Home";
import Work from "./pages/Work";
import Awards from "./pages/Awards";
import Careers from "./pages/Careers";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import About from "./pages/About"; // you have this too

export default function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/awards" element={<Awards />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer />
    </>
  );
}
