import React from "react";
import { Mic, Users, Settings, BookOpen } from "lucide-react";

const FeatureCard = ({ logo, name, description, isLast }) => {
  return (
    <div className="relative p-4 sm:p-6 flex flex-col items-center transition-all duration-300 hover:bg-[#d13575]/20">
      {!isLast && (
        <div className="absolute right-0 top-1/4 bottom-1/4 w-px bg-white/20"></div>
      )}

      {/* Icon/Logo */}
      <div className="h-14 w-14 mb-4 flex items-center justify-center bg-white/20 rounded-full backdrop-blur-sm">
        {React.cloneElement(logo, { className: "h-6 w-6 text-white" })}
      </div>

      {/* Content */}
      <div className="text-center">
        <h3 className="text-sm sm:text-base md:text-md font-semibold text-white mb-2">
          {name}
        </h3>
        <p className="text-xs sm:text-sm text-white/80">{description}</p>
      </div>
    </div>
  );
};

const WhatMakesUsDiff = () => {
  const features = [
    {
      id: 1,
      logo: <Mic />,
      name: "Maximum Interaction",
      description: "Interactive sessions that encourage participation",
    },
    {
      id: 2,
      logo: <Users />,
      name: "Professionally Run Organization",
      description: "Managed by experts in education",
    },
    {
      id: 3,
      logo: <Settings />,
      name: "Customized Sessions",
      description: "Tailored to individual learning needs",
    },
    {
      id: 4,
      logo: <BookOpen />,
      name: "Highly Qualified Faculties",
      description: "Learn from the best in the field",
    },
    {
      id: 5,
      logo: <BookOpen />,
      name: "Quality Study Material",
      description: "Comprehensive resources for better learning",
    },
    {
      id: 6,
      logo: <BookOpen />,
      name: "Unmatched Results Track record",
      description: "Proven success stories of our students",
    },
  ];

  return (
    <section className="bg-darkPink py-8 sm:py-4 px-4 sm:px-6 font-inter">
      <div className="max-w-8xl mx-auto">
        <div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {features.map((feature, index) => {
            const isLastInMobileRow = (index + 1) % 3 === 0;
            const isLastInSmRow = (index + 1) % 2 === 0;
            const isLastInMdRow = (index + 1) % 3 === 0;
            const isLastInLgRow = (index + 1) % 6 === 0;
            const isLast = index === features.length - 1;

            const isLastInRow =
              (window.innerWidth < 640 && isLastInMobileRow) ||
              (window.innerWidth >= 640 &&
                window.innerWidth < 768 &&
                isLastInSmRow) ||
              (window.innerWidth >= 768 &&
                window.innerWidth < 1024 &&
                isLastInMdRow) ||
              (window.innerWidth >= 1024 && isLastInLgRow) ||
              isLast;

            return (
              <FeatureCard
                key={feature.id}
                logo={feature.logo}
                name={feature.name}
                description={feature.description}
                isLast={isLastInRow}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatMakesUsDiff;
