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
import foundationImage from "../../assets/courses/foundation.webp";
import { Link } from "react-router-dom";

const FoundationCourse = () => {
  const features = [
    {
      title: "Comprehensive Curriculum",
      icon: <BookText className="w-6 h-6 text-darkPink" />,
      items: [
        "NCERT-based syllabus with competitive exam alignment",
        "Structured progression from basic to advanced concepts",
        "Integrated approach connecting school and competitive syllabus",
      ],
    },
    {
      title: "Concept Mastery",
      icon: <BookOpen className="w-6 h-6 text-darkPink" />,
      items: [
        "Physics: Foundational principles with real-world applications",
        "Chemistry: Conceptual clarity with practical demonstrations",
        "Mathematics: Logical reasoning and problem-solving techniques",
        "Biology: Diagram-based learning and terminology mastery",
      ],
    },
    {
      title: "Learning Methodology",
      icon: <BrainCircuit className="w-6 h-6 text-darkPink" />,
      items: [
        "Interactive classroom sessions with active participation",
        "Visual learning aids and memory techniques",
        "Regular concept reinforcement through spaced repetition",
      ],
    },
    {
      title: "Expert Guidance",
      icon: <Users className="w-6 h-6 text-darkPink" />,
      items: [
        "Subject specialists with 8+ years teaching experience",
        "Personalized attention through small batch sizes",
        "Continuous mentorship and academic support",
      ],
    },
  ];

  const highlights = [
    {
      title: "Assessment System",
      icon: <BarChart className="w-6 h-6 text-darkPink" />,
      items: [
        "Weekly progress tests with detailed analysis",
        "Olympiad and NTSE pattern question practice",
        "Competitive exam simulation tests",
        "Skill gap identification and remediation",
      ],
    },
    {
      title: "Study Resources",
      icon: <ClipboardList className="w-6 h-6 text-darkPink" />,
      items: [
        "Concept maps and summary sheets for quick revision",
        "Practice workbooks with graded difficulty levels",
        "Digital learning portal with recorded lectures",
        "Previous years' competitive exam papers",
      ],
    },
    {
      title: "Special Programs",
      icon: <Trophy className="w-6 h-6 text-darkPink" />,
      items: [
        "Olympiad preparation workshops",
        "Scholarship exam guidance sessions",
        "NTSE-specific training modules",
        "Science exhibition and project support",
      ],
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="w-full pt-[120px] sm:pt-[130px] md:pt-[180px] lg:pt-[180px] bg-white overflow-hidden font-inter">
        <div className="container mx-auto px-6 sm:px-6 lg:px-8">
          <div className="border-2 border-gray-100 rounded-xl px-8 bg-white ">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-1 lg:gap-12">
              <div className="w-full lg:w-1/2">
                <div className="relative z-10 bg-white rounded-md p-2 mx-auto max-w-xl h-full">
                  <div className="relative rounded-md overflow-hidden h-full mt-5 sm:mt-5 md:mt-5 lg:mt-0">
                    <img
                      src={foundationImage}
                      alt="Foundation Course for 8th-10th"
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
                    Foundation Course
                  </span>
                  &nbsp;
                  <br />
                  <span className="text-navy-900 text-xl sm:text-2xl md:text-xl">
                    For Classes 8th, 9th & 10th
                  </span>
                </h2>
                <h2 className="font-bold">
                  <span className="text-md sm:text-lg md:text-xl text-navy-900">
                    Building Strong Foundations for Academic and Competitive
                    Success
                  </span>
                </h2>

                <p className="text-navy-900 text-sm sm:text-md">
                  At Sai Institute, we don't just teach—we build strong
                  foundations for a successful future in NEET, JEE, MHT-CET, and
                  beyond. Our Foundation Course is carefully designed to
                  strengthen core concepts in Science and Mathematics while
                  preparing students to excel in school exams, scholarship
                  exams, NTSE, Olympiads, and competitive entrance exams.
                </p>

                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-navy-900 mb-4">
                    Why Choose Our Foundation Program?
                  </h3>

                  <div className="space-y-3">
                    {[
                      "Early start for competitive exam advantage",
                      "Concept-based learning rather than rote memorization",
                      "Personalized attention with limited batch sizes",
                      "Regular parent-teacher progress meetings",
                      "Holistic development including study skills and time management",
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
            <h2 className="text-3xl font-bold text-navy-900">
              Course Highlights
            </h2>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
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
              Who Should Join This Program?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                "Students aiming to strengthen their academic base",
                "Those targeting excellence in school & board exams",
                "Aspiring candidates for NEET/JEE/MHT-CET in future",
                "Students preparing for Olympiads/NTSE/Scholarships",
                "Learners who want early competitive exam exposure",
                "Students seeking conceptual clarity in Science/Math",
                "Those who want to develop scientific temperament",
                "Learners aiming to build confidence for future competition",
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

          {/* Program Structure */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-navy-900 mb-6 text-center">
              Program Structure
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Class 8th Foundation",
                  icon: <Leaf className="w-8 h-8 text-darkPink" />,
                  description:
                    "Introduces fundamental concepts with hands-on activities and basic problem-solving. Focuses on developing scientific curiosity and logical thinking.",
                  benefits: [
                    "Basic concept building in Science/Math",
                    "Introduction to competitive patterns",
                    "Fun learning through experiments",
                    "Developing regular study habits",
                  ],
                },
                {
                  title: "Class 9th Foundation",
                  icon: <FlaskConical className="w-8 h-8 text-darkPink" />,
                  description:
                    "Strengthens core concepts with increased complexity. Introduces Olympiad-level problems and begins competitive exam orientation.",
                  benefits: [
                    "NCERT + advanced concept coverage",
                    "Olympiad pattern practice",
                    "Developing analytical skills",
                    "Time management training",
                  ],
                },
                {
                  title: "Class 10th Foundation",
                  icon: <Target className="w-8 h-8 text-darkPink" />,
                  description:
                    "Comprehensive preparation covering board syllabus along with intensive competitive exam readiness. Focus on application-based learning.",
                  benefits: [
                    "Board exam excellence focus",
                    "Advanced competitive concepts",
                    "Full-length test series",
                    "Career guidance sessions",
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
                      Know More
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Benefits */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 mb-12">
            <h3 className="text-2xl font-bold text-navy-900 mb-6 text-center">
              Additional Benefits
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Doubt Solving",
                  icon: <Bookmark className="w-6 h-6 text-darkPink" />,
                  description:
                    "Daily doubt resolution sessions with subject experts",
                },
                {
                  title: "Performance Tracking",
                  icon: <BarChart2 className="w-6 h-6 text-darkPink" />,
                  description: "Detailed analytics and improvement plans",
                },
                {
                  title: "Motivational Sessions",
                  icon: <Award className="w-6 h-6 text-darkPink" />,
                  description: "Regular seminars by toppers and experts",
                },
                {
                  title: "Study Material",
                  icon: <Layers className="w-6 h-6 text-darkPink" />,
                  description: "Comprehensive workbooks and practice sheets",
                },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="bg-darkPink/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-3">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-navy-900 mb-2">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FoundationCourse;
