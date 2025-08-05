"use client";

import {
  Check,
  ArrowRight,
  BookOpen,
  Layers,
  Clock,
  BarChart2,
} from "lucide-react";
import heroImage from "../../assets/courses/girl1.webp";
import { Link } from "react-router-dom";

const TransitionCourse = () => {
  const features = [
    {
      title: "Comprehensive Subject Coverage",
      icon: <BookOpen className="w-6 h-6 text-darkPink" />,
      items: [
        "Physics, Chemistry, Biology, Mathematics",
        "Detailed theory with practical applications",
      ],
    },
    {
      title: "Structured Learning Approach",
      icon: <Layers className="w-6 h-6 text-darkPink" />,
      items: [
        "Step-by-step concept breakdown",
        "Regular problem-solving sessions",
        "Interactive doubt-clearing classes",
      ],
    },
    {
      title: "Exam-Oriented Preparation",
      icon: <Clock className="w-6 h-6 text-darkPink" />,
      items: [
        "Chapter-wise weightage analysis",
        "Important question practice",
        "Time management techniques",
      ],
    },
    {
      title: "Performance Tracking",
      icon: <BarChart2 className="w-6 h-6 text-darkPink" />,
      items: [
        "Weekly tests & progress reports",
        "Personalized feedback sessions",
        "Comparative performance analysis",
      ],
    },
  ];

  return (
    <>
      <section className="w-full pt-[120px] sm:pt-[130px] md:pt-[180px] lg:pt-[180px] bg-white overflow-hidden mb-10">
        {" "}
        {/* Reduced padding */}
        <div className="container mx-auto px-6 sm:px-6 lg:px-8">
          {/* Main container */}
          <div className="border-2 border-gray-100 rounded-xl px-8 bg-white">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-1 lg:gap-12">
              {/* Image container */}
              <div className="w-full lg:w-1/2 order-1 lg:order-2">
                <div className="relative z-10 bg-white rounded-md p-2 mx-auto max-w-xl h-full">
                  <div className="relative rounded-md overflow-hidden h-full">
                    <img
                      src={heroImage}
                      alt="German Language Course"
                      className="w-full h-auto object-cover"
                      style={{ maxHeight: "500px" }}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2 space-y-5 px-4 sm:px-0 order-2 lg:order-1 p-6 mt-10 mb-10">
                {/* Heading */}
                <h2 className="font-bold">
                  <span className="text-2xl sm:text-3xl md:text-4xl text-darkPink font-inter">
                    11TH & 12TH SCIENCE
                  </span>
                  &nbsp;
                  <span className="text-navy-900 font-inter text-xl sm:text-2xl md:text-xl">
                    (TRANSITION BATCH)
                  </span>
                </h2>
                <h2 className="font-bold">
                  <span className="text-md sm:text-lg md:text-xl text-navy-900 font-inter">
                    Build a Strong Foundation for Academic & Competitive Success
                  </span>
                </h2>

                {/* Description */}
                <p className="text-navy-900 font-inter text-sm sm:text-md">
                  Our XI-XII Transition Batch is designed to help students
                  smoothly transition from SSC to HSC with a strong conceptual
                  foundation in core science subjects. This program focuses on
                  building fundamentals while aligning with board exam patterns
                  and competitive exam requirements.
                </p>

                {/* Features Section */}
                <div className="mt-10">
                  <h3 className="text-lg font-semibold text-navy-900 mb-4 font-inter">
                    Who Should Join?
                  </h3>

                  <div className="space-y-2 font-inter">
                    {[
                      "Students moving from Class 10 (SSC/CBSE/ICSE) to Class 11",
                      "Those aiming for top scores in HSC Board Exams",
                      "Aspiring NEET/JEE/MH-CET candidates",
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="bg-white rounded-lg transition-shadow"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-darkPink/10 p-1.5 rounded-full flex-shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 text-darkPink" />
                          </div>
                          <p className="text-gray-700 text-sm font-medium">
                            <span className="font-bold">{item}</span>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Button */}
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 mt-8">
                  <Link
                    to="/contact"
                    className="group bg-darkPink hover:from-darkPink-600 hover:to-darkPink-700 text-white px-4 py-2 rounded-full hover:shadow-lg transition-all font-inter text-center font-semibold flex items-center justify-center gap-2 text-sm"
                  >
                    Enroll Now
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Features Grid Section */}
      <section className="w-full py-12 bg-gray-50 -mt-6 font-inter">
        {" "}
        {/* Added negative margin-top */}
        <div className="container mx-auto px-6 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            {" "}
            {/* Reduced margin-bottom */}
            <h2 className="text-3xl font-bold text-navy-900 font-inter">
              Key Features
            </h2>
            <div className="w-20 h-1 bg-darkPink mx-auto mt-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all hover:border-darkPink/20"
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-center mb-4">
                    <div className="bg-darkPink/10 p-2 rounded-lg mr-3">
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-bold text-navy-900 font-inter">
                      {feature.title}
                    </h3>
                  </div>
                  <ul className="space-y-2 flex-grow">
                    {feature.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <Check className="w-4 h-4 text-darkPink flex-shrink-0 mt-1 mr-2" />
                        <span className="text-gray-700 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Enroll Now Button */}
          <div className="flex justify-center mt-8">
            {" "}
            {/* Added margin-top */}
            <Link
              to="/contact"
              className="group bg-darkPink hover:from-darkPink-600 hover:to-darkPink-700 text-white px-6 py-3 rounded-full hover:shadow-lg transition-all font-inter text-center font-semibold flex items-center justify-center gap-2 text-md"
            >
              Enroll Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default TransitionCourse;
