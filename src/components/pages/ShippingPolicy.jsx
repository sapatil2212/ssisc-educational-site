import React from "react";
import {
  SparklesIcon,
  DocumentTextIcon,
  AcademicCapIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/outline";
import AboutGirl from "../../assets/about-girl.png";
import { motion } from "framer-motion";
import ReactCountryFlag from "react-country-flag";
import { Users, Heart, Mail, Plane } from "lucide-react";
import { CheckCircleIcon } from "@heroicons/react/20/solid";
import { Link, useNavigate, useLocation } from "react-router-dom";
const ShippingPolicy = () => {
  const floatingAnimation = {
    initial: { y: 0 },
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        repeatType: "reverse",
      },
    },
  };
  return (
    <div className="bg-white py-12 sm:py-16 lg:py-20 font-inter overflow-hidden relative">
      <div className=" mb-12">
        <h2 className="text-md sm:text-3xl md:text-3xl lg:text-3xl font-bold text-red-600 mb-2 mt-16 text-center">
          Shipping Policy
        </h2>
        <p className="text-slate-600 text-xs sm:text-lg md:text-lg lg:text-lg dark:text-gray-300 mb-5 font-inter pl-8 pr-8 sm:pl-26 sm:pr-26 md:pl-26 md:pr-26 lg:pl-36 lg:pr-36">
          At DL Institute, we provide personalized language learning with a
          strong focus on spoken fluency. Our interactive courses enhance
          speaking, listening, reading, and writing through engaging methods.
          With expert trainers and immersive sessions, we ensure a dynamic and
          effective learning experience tailored to your needs.
        </p>
        <p className="text-slate-600 text-xs sm:text-lg md:text-lg lg:text-lg dark:text-gray-300 mb-5 font-inter pl-8 pr-8 sm:pl-26 sm:pr-26 md:pl-26 md:pr-26 lg:pl-36 lg:pr-36">
          Study Materials & Resource Distribution We believe in hands-on
          learning and provide study materials exclusively to students attending
          our courses. Here's how materials are distributed: Printed Study
          Materials: Students receive books, notes, and practice sheets in
          person during class sessions at our institute. Handouts & Worksheets:
          Additional handouts, exercises, or worksheets are given to students as
          per the course syllabus. Supplementary Materials: Any additional
          learning resources (if applicable) will be provided in class or
          communicated via official channels.
        </p>
      </div>
    </div>
  );
};

export default ShippingPolicy;
