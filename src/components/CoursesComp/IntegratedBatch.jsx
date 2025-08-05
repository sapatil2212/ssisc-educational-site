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
  Leaf,
  FlaskConical,
  BrainCircuit,
  Users,
  BookText,
  Trophy,
  Calendar,
  BarChart,
  ClipboardList,
  Download,
  Phone,
} from "lucide-react";
import integratedImage from "../../assets/courses/integrated.webp";
import { Link } from "react-router-dom";

const IntegratedBatch = () => {
  const features = [
    {
      title: "Dual-Advantage Curriculum",
      icon: <BookText className="w-6 h-6 text-darkPink" />,
      items: [
        "Aligns with Maharashtra HSC Board syllabus",
        "Integrates NEET/JEE/MH-CET patterns",
      ],
    },
    {
      title: "Subject-Wise Excellence",
      icon: <BookOpen className="w-6 h-6 text-darkPink" />,
      items: [
        "Physics: Problem-solving techniques + derivations",
        "Chemistry: NCERT focus + advanced MCQs",
        "Mathematics: Theory + shortcut methods",
        "Biology: Diagram-based learning + NCERT highlights",
      ],
    },
    {
      title: "Strategic Learning Tools",
      icon: <BrainCircuit className="w-6 h-6 text-darkPink" />,
      items: [
        "Weekly concept reinforcement sessions",
        "Topic-wise doubt resolution",
        "Scientific thinking & logical reasoning drills",
      ],
    },
    {
      title: "Expert Faculty",
      icon: <Users className="w-6 h-6 text-darkPink" />,
      items: [
        "M.Sc./Ph.D. teachers with 10+ years' experience",
        "Personalized mentorship for weak areas",
      ],
    },
  ];

  const highlights = [
    {
      title: "Smart Assessment System",
      icon: <BarChart className="w-6 h-6 text-darkPink" />,
      items: [
        "Chapter-wise tests (HSC + Competitive patterns)",
        "Full-length mock exams with detailed analysis",
        "Performance analytics to track progress",
      ],
    },
    {
      title: "Study Resources",
      icon: <ClipboardList className="w-6 h-6 text-darkPink" />,
      items: [
        "Compact notes for quick revision",
        "Previous years' board + competitive papers",
        "Digital question banks for self-practice",
      ],
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="w-full pt-[120px] sm:pt-[130px] md:pt-[180px] lg:pt-[180px] bg-white overflow-hidden font-inter mb-5">
        <div className="container mx-auto px-6 sm:px-6 lg:px-8">
          <div className="border-2 border-gray-100 rounded-xl px-8 bg-white shadow-sm">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-1 lg:gap-12">
              <div className="w-full lg:w-1/2">
                <div className="relative z-10 bg-white rounded-md p-2 mx-auto max-w-xl h-full">
                  <div className="relative rounded-md overflow-hidden h-full mt-5 sm:mt-5 md:mt-5 lg:mt-0">
                    <img
                      src={integratedImage}
                      alt="PCMB Integrated Program"
                      className="w-full h-auto object-cover"
                      style={{ maxHeight: "500px" }}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2 space-y-5 px-4 sm:px-0 p-2 mt-1 sm:mt-1 md:mt-1 lg:mt-10 mb-10">
                <h2 className="font-bold">
                  <span className="text-2xl sm:text-3xl md:text-4xl text-darkPink">
                    11th & 12th Science (PCMB)
                  </span>
                  &nbsp;
                  <br />
                  <span className="text-navy-900 text-xl sm:text-2xl md:text-xl">
                    Integrated Program
                  </span>
                </h2>
                <h2 className="font-bold">
                  <span className="text-md sm:text-lg md:text-xl text-navy-900">
                    Master Board Exams & Competitive Tests with One Powerful
                    Program
                  </span>
                </h2>

                <p className="text-navy-900 text-sm sm:text-md">
                  Our PCMB Integrated Program bridges the gap between HSC Board
                  preparation and national-level competitive exams
                  (NEET/JEE/MH-CET). Designed by expert faculty, this course
                  strengthens core concepts in Physics, Chemistry, Mathematics,
                  and Biology while training students to excel in both academic
                  and entrance tests.
                </p>

                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-navy-900 mb-4">
                    Why Choose This Program?
                  </h3>

                  <div className="space-y-3">
                    {[
                      "Small batch sizes (Max 25 students)",
                      "Dedicated doubt-solving hours",
                      "Parent-teacher meetings for progress updates",
                      "Flexible timings (Regular/Weekend batches)",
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

                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 mt-8">
                  <Link
                    to="/contact"
                    className="group bg-darkPink hover:from-darkPink-600 hover:to-darkPink-700 text-white px-4 py-2 rounded-full hover:shadow-lg transition-all text-center font-semibold flex items-center justify-center gap-2 text-sm"
                  >
                    Free Demo Class
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="w-full py-12 bg-gray-50 -mt-6 font-inter">
        <div className="container mx-auto px-6 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-navy-900">Key Features</h2>
            <div className="w-20 h-1 bg-darkPink mx-auto mt-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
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
                    <h3 className="text-lg font-bold text-navy-900">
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

          {/* Additional Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all hover:border-darkPink/20"
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-center mb-4">
                    <div className="bg-darkPink/10 p-2 rounded-lg mr-3">
                      {highlight.icon}
                    </div>
                    <h3 className="text-lg font-bold text-navy-900">
                      {highlight.title}
                    </h3>
                  </div>
                  <ul className="space-y-2 flex-grow">
                    {highlight.items.map((item, itemIndex) => (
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

          {/* Who Should Join */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-12">
            <h3 className="text-2xl font-bold text-navy-900 mb-6 text-center">
              Who Should Join?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                "Class 11/12 Science students (PCMB stream)",
                "Aspiring NEET/JEE/MH-CET candidates",
                "Students aiming for 90%+ in HSC Boards",
                "Those seeking structured, stress-free prep",
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-darkPink/10 p-4 rounded-lg flex items-center"
                >
                  <Check className="w-5 h-5 text-darkPink mr-3 flex-shrink-0" />
                  <span className="text-gray-800 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Enrollment Options */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-navy-900 mb-6 text-center">
              Enrollment Options
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
              {[
                {
                  title: "2-Year Comprehensive Program",
                  icon: <Calendar className="w-8 h-8 text-darkPink " />,
                  description:
                    "Ideal for students starting in Class 11. Complete coverage of both board and competitive syllabus with gradual difficulty progression.",
                  benefits: [
                    "Starts from Class 11 basics",
                    "Systematic concept building",
                    "Long-term performance tracking",
                  ],
                },
                {
                  title: "1-Year Intensive Course",
                  icon: <Clock className="w-8 h-8 text-darkPink" />,
                  description:
                    "For Class 12 students needing focused preparation. Combines board exam mastery with competitive exam strategies.",
                  benefits: [
                    "Condensed syllabus coverage",
                    "Exam-focused drills",
                    "Rapid doubt resolution",
                  ],
                },
                {
                  title: "Pre-Board Crash Course",
                  icon: <Zap className="w-8 h-8 text-darkPink" />,
                  description:
                    "Last-minute intensive revision for board exams. Focuses on high-yield topics and answer writing practice.",
                  benefits: [
                    "6-8 weeks program",
                    "Important question banks",
                    "Performance booster sessions",
                  ],
                },
              ].map((option, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all hover:border-darkPink/20"
                >
                  <div className="flex flex-col h-full">
                    <div className="bg-darkPink/10 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                      {option.icon}
                    </div>
                    <h4 className="text-xl font-bold text-navy-900 mb-3">
                      {option.title}
                    </h4>
                    <p className="text-gray-600 mb-4 text-sm">
                      {option.description}
                    </p>
                    <ul className="space-y-2 mb-6 flex-grow">
                      {option.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start">
                          <Check className="w-4 h-4 text-darkPink flex-shrink-0 mt-1 mr-2" />
                          <span className="text-gray-700 text-sm">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      className="mt-auto inline-block bg-darkPink hover:bg-[#d13575] text-white px-4 py-2 rounded-full text-sm font-medium transition-colors text-center"
                    >
                      Enroll Now
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default IntegratedBatch;
