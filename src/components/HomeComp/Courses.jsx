import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import ScienceImg from "../../assets/courses/1.png";
import BridgeImg from "../../assets/courses/2.png";
import CrashImg from "../../assets/courses/3.png";
import NeetImg from "../../assets/courses/4.png";
import JeeImg from "../../assets/courses/5.png";
import PharmacyImg from "../../assets/courses/6.png";

// Animated Course Card Component
const AnimatedCourseCard = ({
  title,
  flag,
  description,
  details,
  courseLink,
  position,
}) => {
  const navigate = useNavigate();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Modified animation variants to avoid overflow on small screens
  const variants = {
    hidden: {
      opacity: 0,
      y: 30,
      // For small screens, we disable horizontal animations completely
      x:
        window.innerWidth < 768
          ? 0
          : position === "left"
          ? -30
          : position === "right"
          ? 30
          : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants}
      className="bg-white rounded-xl p-5 hover:shadow-xl transition-shadow border relative font-inter h-full flex flex-col overflow-hidden"
    >
      {/* Image */}
      <div className="flex justify-center mb-4">
        <img
          src={flag || "/placeholder.svg"}
          alt="Course image"
          className="max-h-[180px] object-contain"
        />
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>

      {/* Description */}
      <p className="text-xs text-gray-600 mb-3">{description}</p>

      {/* Details List */}
      <div className="space-y-2 text-xs text-gray-700 mb-4 flex-grow">
        {details.map((detail, index) => (
          <div key={index} className="flex items-start">
            <span className="text-darkPink mr-2">🔹</span>
            <span>{detail}</span>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="border-t border-gray-200 pt-3">
        <Link
          to={courseLink}
          className="flex items-center justify-end text-darkPink hover:text-red-500 cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            navigate(courseLink);
          }}
        >
          <span className="text-sm font-medium">View Course Details</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </div>
    </motion.div>
  );
};

// Section Title Animation Component
const AnimatedSectionTitle = ({ title, subtitle }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6 }}
      className="text-center mb-10 pt-10"
    >
      <h1 className="text-[25px] sm:text-[30px] md:text-[36px] lg:text-4xl font-bold text-gray-900 mb-3">
        {title}
      </h1>
      <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
        {subtitle}
      </p>
    </motion.div>
  );
};

function Courses() {
  const academicCourses = [
    {
      title: "11th & 12th Science (PCMB)",
      flag: ScienceImg,
      courseLink: "/a1",
      description:
        "Our core academic program focuses on building a strong conceptual foundation in Physics, Chemistry, Biology, and Mathematics—essential for both HSC Board Exams and national-level competitive exams.",
      details: [
        "Subject-wise conceptual clarity through expert faculty",
        "Regular tests and progress tracking to monitor growth",
        "Emphasis on logical reasoning and scientific thinking",
        "Personalized attention through small, focused batches",
      ],
      position: "left",
    },
    {
      title: "Bridge Course – 10th to 11th Transition",
      flag: BridgeImg,
      courseLink: "/a1",
      description:
        "Transitioning from Class 10 to 11 can be challenging. Our Bridge Course acts as an academic springboard that helps students transition smoothly into the science stream.",
      details: [
        "Covers important concepts from Classes 8, 9, and 10",
        "Builds confidence before stepping into advanced subjects",
        "Revises fundamentals of Maths, Science, and Logical Reasoning",
        "Lays the groundwork for upcoming NEET/JEE preparation",
      ],
      position: "center",
    },
    {
      title: "Crash Course – 12th Board Exam Focused",
      flag: CrashImg,
      courseLink: "/a2",
      description:
        "Our Crash Course is a time-bound, intensive revision program specifically tailored for Class 12 students preparing for HSC Board Exams.",
      details: [
        "Structured and comprehensive syllabus revision",
        "Time management strategies and exam tips",
        "Practice of previous years' question papers",
        "Focus on high-scoring topics for maximum results",
      ],
      position: "right",
    },
  ];

  const competitiveCourses = [
    {
      title: "NEET Batch (Medical Aspirants)",
      flag: NeetImg,
      courseLink: "/b1",
      description:
        "A highly competitive and expertly guided course for students aiming to pursue careers in medicine (MBBS, BDS, BAMS, BHMS, etc.).",
      details: [
        "Complete coverage of Biology, Physics, and Chemistry per NTA guidelines",
        "Daily Practice Papers, mock tests, and concept reinforcement",
        "Experienced faculty with proven NEET success records",
        "Special focus on NCERT-based syllabus and MCQ-solving techniques",
      ],
      position: "left",
    },
    {
      title: "JEE / MHT-CET (Engineering Aspirants)",
      flag: JeeImg,
      courseLink: "/b2_1",
      description:
        "This program is for students targeting top-tier engineering institutes through JEE Main or MH-CET.",
      details: [
        "Focused training in Physics, Chemistry, and Mathematics",
        "Development of problem-solving speed and accuracy",
        "Mock tests and question banks modeled on actual exam patterns",
        "Concept explanation backed by real-life application",
      ],
      position: "center",
    },
    {
      title: "MHT-CET (Pharmacy & Agriculture)",
      flag: PharmacyImg,
      courseLink: "/b2_2",
      description:
        "Tailor-made for students aiming for a career in Pharmaceutical Sciences or Agriculture through MHT-CET.",
      details: [
        "Special attention on logical reasoning and core science subjects",
        "Subject-wise practice modules and strategy sessions",
        "Exam-oriented preparation and personalized feedback",
        "Mock tests aligned with the latest CET structure",
      ],
      position: "right",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 sm:pb-5 md:pb-5 lg:pb-5 font-inter overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Academic Courses Section */}
        <AnimatedSectionTitle
          title="Academic Courses"
          subtitle="Designed for Academic Excellence & Competitive Success"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {academicCourses.map((course, index) => (
            <AnimatedCourseCard
              key={`academic-${index}`}
              title={course.title}
              flag={course.flag}
              description={course.description}
              details={course.details}
              courseLink={course.courseLink}
              position={course.position}
            />
          ))}
        </div>

        {/* Competitive Exam Courses Section */}
        <AnimatedSectionTitle
          title="Competitive Exam Preparation"
          subtitle="Crack NEET, JEE, and MHT-CET with Confidence"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {competitiveCourses.map((course, index) => (
            <AnimatedCourseCard
              key={`competitive-${index}`}
              title={course.title}
              flag={course.flag}
              description={course.description}
              details={course.details}
              courseLink={course.courseLink}
              position={course.position}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Courses;
