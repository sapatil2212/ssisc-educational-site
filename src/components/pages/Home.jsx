import React from "react";
import Hero from "../HomeComp/Hero";
import AboutUs from "../HomeComp/AboutUs";
import RTS from "../HomeComp/Rts";

import Courses from "../HomeComp/Courses";

import Testimonials from "../HomeComp/Testimonials";
import WhatMakesUsDiff from "../HomeComp/WhatMakesUsDiff";
{
  /* import YouTubeCard from "../HomeComp/YT";*/
}
import LearningApproch from "../HomeComp/LearningApproch";
import Doctor from "../HomeComp/Doctor";
import Results from "../HomeComp/Results";
const Home = () => {
  return (
    <div>
      <Hero />
      <WhatMakesUsDiff />
      <AboutUs />
      <LearningApproch />
      <Courses />

      <RTS />
      <Doctor />
      <Results />

      <Testimonials />

      {/*  <YouTubeCard /> */}
    </div>
  );
};

export default Home;
