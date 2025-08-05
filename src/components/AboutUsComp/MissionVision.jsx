import React from "react";
import { Target, Eye, Flag, Globe } from "lucide-react";

const MissionVisionCard = ({ logo, name, description }) => {
  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col items-center hover:shadow-lg transition-shadow duration-300">
      <div className="h-12 w-12 mb-4 flex items-center justify-center bg-red-50 rounded-full">
        {logo}
      </div>
      <h3 className="text-[15px] sm:text-[20px] md:text-[30px] lg:text-lg font-semibold text-gray-800">
        {name}
      </h3>
      <p className="text-[10px] sm:text-[20px] md:text-[30px] lg:text-xs text-gray-600 text-center mt-1 mb-4">
        {description}
      </p>
    </div>
  );
};

const MissionVision = () => {
  const cards = [
    {
      id: 1,
      logo: <Target className="h-6 w-6 text-red-600" />,
      name: "Our Mission",
      description:
        "To provide quality, affordable, and accessible education that empowers students to excel in board exams and competitive entrances like NEET, JEE, and MHT-CET. We aim to mentor students with integrity, personalized guidance, and academic excellence, nurturing both knowledge and confidence in every learner.",
    },
    {
      id: 2,
      logo: <Eye className="h-6 w-6 text-red-600" />,
      name: "Our Vision",
      description:
        "To be Maharashtra’s most trusted and result-oriented coaching institute, known for building a generation of successful doctors, engineers, and science professionals who are not just academically sound, but also responsible and value-driven individuals.",
    },
  ];

  return (
    <div className="bg-white py-10 px-4 font-inter">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card) => (
            <MissionVisionCard
              key={card.id}
              logo={card.logo}
              name={card.name}
              description={card.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MissionVision;
