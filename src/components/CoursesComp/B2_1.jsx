"use client";

import {
  Check,
  ArrowRight,
  BookOpen,
  Layers,
  Clock,
  BarChart2,
  Zap,
  Target,
  Award,
  Bookmark,
} from "lucide-react";

import engineeringImage from "../../assets/courses/engineer.webp";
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

  const engineeringFeatures = [
    {
      title: "Tri-Subject Mastery",
      icon: <BookOpen className="w-6 h-6 text-darkPink" />,
      items: [
        "Physics: Concept clarity + numerical practice",
        "Chemistry: Organic/Inorganic/Physical focus",
        "Mathematics: Shortcut methods & theorems",
      ],
    },
    {
      title: "Competitive Edge",
      icon: <Award className="w-6 h-6 text-darkPink" />,
      items: [
        "10,000+ practice questions",
        "Mock tests with JEE-level difficulty",
        "Time-bound paper strategies",
      ],
    },
    {
      title: "Faculty Support",
      icon: <Target className="w-6 h-6 text-darkPink" />,
      items: [
        "IIT/NIT alumni mentors",
        "Weekly doubt sessions",
        "Error analysis reports",
      ],
    },
    {
      title: "Batch Highlights",
      icon: <Zap className="w-6 h-6 text-darkPink" />,
      items: [
        "15+ test series included",
        "Digital & physical study material",
        "College selection guidance",
      ],
    },
  ];

  return (
    <>
      {/* JEE/MH-CET Engineering Batch Section */}
      <section className="w-full pt-[120px] sm:pt-[130px] md:pt-[180px] lg:pt-[180px] bg-white overflow-hidden mb-10">
        <div className="container mx-auto px-6 sm:px-6 lg:px-8">
          <div className="border-2 border-gray-100 rounded-xl px-8 bg-white">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-1 lg:gap-12">
              <div className="w-full lg:w-1/2">
                <div className="relative z-10 bg-white rounded-md p-2 mx-auto max-w-xl h-full">
                  <div className="relative rounded-md overflow-hidden h-full mt-5 sm:mt-5 md:mt-5 lg:mt-0">
                    <img
                      src={engineeringImage}
                      alt="Engineering Entrance Preparation"
                      className="w-full h-auto object-cover"
                      style={{ maxHeight: "500px" }}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2 space-y-5 px-4 sm:px-0 p-2 mt-1 sm:mt-1  md:mt-1  lg:mt-10  mb-10">
                <h2 className="font-bold">
                  <span className="text-2xl sm:text-3xl md:text-4xl text-darkPink font-inter">
                    JEE (MAIN) / MH-CET
                  </span>
                  &nbsp;
                  <span className="text-navy-900 font-inter text-xl sm:text-2xl md:text-xl">
                    ENGINEERING BATCH
                  </span>
                </h2>
                <h2 className="font-bold">
                  <span className="text-md sm:text-lg md:text-xl text-navy-900 font-inter">
                    IIT/NIT & State Engineering College Prep
                  </span>
                </h2>

                <p className="text-navy-900 font-inter text-sm sm:text-md">
                  A rigorous program designed for engineering aspirants covering
                  JEE Main & MH-CET syllabus with emphasis on problem-solving
                  speed and accuracy.
                </p>

                <div className="mt-10">
                  <h3 className="text-lg font-semibold text-navy-900 mb-1 font-inter">
                    Who Should Join?
                  </h3>

                  <div className="space-y-2 font-inter mb-10">
                    {[
                      "Class 11/12 PCM students",
                      "MH-CET & JEE Main aspirants",
                      "Those targeting top engineering colleges",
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
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-navy-900 mb-4 font-inter">
                    Batch Highlights:
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {[
                      "15+ test series included",
                      "Digital & physical study material",
                      "College selection guidance",
                    ].map((item, index) => (
                      <span
                        key={index}
                        className="bg-darkPink/10 text-darkPink px-3 py-1 rounded-full text-xs font-medium"
                      >
                        📌 {item}
                      </span>
                    ))}
                  </div>
                </div>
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

      {/* JEE/MH-CET Engineering Features */}
      <section className="w-full py-12 bg-gray-50 -mt-6 font-inter">
        <div className="container mx-auto px-6 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-navy-900 font-inter">
              Key Features
            </h2>
            <div className="w-20 h-1 bg-darkPink mx-auto mt-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {engineeringFeatures.map((feature, index) => (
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

          <div className="flex justify-center mt-8">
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
