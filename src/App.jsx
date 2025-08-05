import { useState } from "react";
import "./index.css";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Courses from "./components/pages/Courses";
import About from "./components/pages/About";
import Home from "./components/pages/Home";
import Contact from "./components/pages/Contact";

import Admissions from "./components/pages/Admissions";
import Footer from "./components/Footer";
import A1 from "./components/CoursesComp/A1";
import A2 from "./components/CoursesComp/A2";
import B1 from "./components/CoursesComp/B1";
import B2_1 from "./components/CoursesComp/B2_1";
import B2_2 from "./components/CoursesComp/B2_2";
import IntegratedBatch from "./components/CoursesComp/IntegratedBatch";

import FloatingWidget from "./components/FloatingWidget";
import NotFound from "./components/NotFound";
import ScrollToTop from "./components/ScrollToTop";
import Gallery from "./components/pages/Gallery";
import Results from "./components/pages/Results";
import Jee from "./components/ResultComp/Jee";
import Neet from "./components/ResultComp/Neet";
import Privacy from "./components/pages/Privacy";
import ShippingPolicy from "./components/pages/ShippingPolicy";
import TermsAndCond from "./components/pages/TermsAndCond";
import AlertBanner from "./components/HomeComp/AlertBanner";
import Facilitation from "./components/pages/Facilitation";
import FoundationCourse from "./components/CoursesComp/FoundationCourse";

function App() {
  return (
    <>
      <ScrollToTop />

      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/admissions" element={<Admissions />} />

        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/a1" element={<A1 />} />
        <Route path="/a2" element={<A2 />} />
        <Route path="/b1" element={<B1 />} />
        <Route path="/b2_1" element={<B2_1 />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/b2_2" element={<B2_2 />} />
        <Route path="/integratedBatch" element={<IntegratedBatch />} />
        <Route path="/foundationCourse" element={<FoundationCourse />} />
        <Route path="/jee" element={<Jee />} />
        <Route path="/neet" element={<Neet />} />
        <Route path="/results" element={<Results />} />
        <Route path="/facilitation" element={<Facilitation />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/shipping" element={<ShippingPolicy />} />
        <Route path="/terms" element={<TermsAndCond />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <FloatingWidget />
    </>
  );
}

export default App;
