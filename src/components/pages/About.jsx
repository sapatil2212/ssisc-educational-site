import React from "react";
import AboutUs from "../AboutUsComp/AboutUs";
import Founder from "../AboutUsComp/Founder";
import MissionVision from "../AboutUsComp/MissionVision";
import WhatMakesUsDiff from "../HomeComp/WhatMakesUsDiff";
const About = () => {
  return (
    <div>
      <AboutUs />
      <MissionVision />
      <WhatMakesUsDiff />
      <Founder />
    </div>
  );
};

export default About;
