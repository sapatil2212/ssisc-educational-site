import React from "react";

const FeatureCard = ({ icon, title, features, bgColor, iconColor }) => {
  return (
    <div
      className={`${bgColor} p-6 h-full flex flex-col border border-emerald-5100`}
    >
      {/* Two-column layout for icon and title */}
      <div className="mb-4 flex items-start">
        <div className="flex-shrink-0 mr-4">
          {/* The icon already has its size from the parent component */}
          {icon}
        </div>
        <h3 className="text-xs lg:text-xl font-semibold text-gray-800 mt-1">
          {title}
        </h3>
      </div>
      <ul className="space-y-3 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <span className={`${iconColor} mr-3 text-sm lg:text-base `}>
              ✔️
            </span>
            <span className="text-xs lg:text-base text-gray-700">
              {feature}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const LearningApproach = () => {
  const learningFeatures = [
    {
      id: 1,
      icon: <span style={{ fontSize: "30px" }}>🔬</span>,
      title: "Concept Clarity",
      features: [
        "Concept-based teaching",
        "Simplified explanations",
        "Real-life examples",
        "Break down complex topics into simple concepts",
        "Strong foundation in PCMB subjects",
      ],
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      id: 2,
      icon: <span style={{ fontSize: "30px" }}>📝</span>,
      title: "Consistent Practice",
      features: [
        "NEET/JEE/MHT-CET targeted material",
        "Time-bound practice sessions",
        "Past exam paper solving",
        "Daily Practice Papers (DPPs) and worksheets",
        "Reinforces learning and improves speed",
      ],
      bgColor: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      id: 3,
      icon: <span style={{ fontSize: "30px" }}>🤝</span>,
      title: "Personalized Guidance",
      features: [
        "Individual attention from faculty",
        "Student-parent counseling",
        "Goal-oriented mentoring",
        "Small batch sizes for better focus",
        "One-on-one doubt solving sessions",
      ],
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      id: 4,
      icon: <span style={{ fontSize: "30px" }}>📈</span>,
      title: "Performance Tracking",
      features: [
        "Weekly test analysis",
        "Comparative performance reports",
        "Adaptive learning plans",
        "Regular assessments and feedback",
        "Continuous improvement monitoring",
      ],
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600",
    },
  ];

  return (
    <div className="bg-white font-inter">
      {/* Learning Approach Section */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-5 ">
            <h1 className="text-[25px] sm:text-[30px] md:text-[36px] lg:text-4xl font-bold text-gray-900 mb-2">
              Our Learning Methodology
            </h1>
            <p className="text-sm sm:text-xl text-gray-600 max-w-3xl mx-auto">
              We break down complex topics into simple, understandable concepts,
              enabling students to build a strong subject foundation across
              Physics, Chemistry, Biology, and Mathematics.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4  font-inter gap-2">
            {learningFeatures.map((feature) => (
              <FeatureCard
                key={feature.id}
                icon={feature.icon}
                title={feature.title}
                features={feature.features}
                bgColor={feature.bgColor}
                iconColor={feature.iconColor}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningApproach;
