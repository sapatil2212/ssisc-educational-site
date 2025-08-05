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
const TearmsAndConditions = () => {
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
          Terms & Conditions
        </h2>
        <p className="text-slate-600 text-xs sm:text-lg md:text-lg lg:text-lg dark:text-gray-300 mb-5 font-inter pl-8 pr-8 sm:pl-26 sm:pr-26 md:pl-26 md:pr-26 lg:pl-36 lg:pr-36"></p>
        <p className="text-slate-600 text-xs sm:text-lg md:text-lg lg:text-lg dark:text-gray-300 mb-5 font-inter pl-8 pr-8 sm:pl-26 sm:pr-26 md:pl-26 md:pr-26 lg:pl-36 lg:pr-36">
          Welcome to DL Institute! These Terms & Conditions govern your
          enrollment, participation, and interaction with our German language
          coaching programs. By enrolling in our courses, you agree to comply
          with the following terms.
        </p>
        <p className="text-slate-600 text-xs sm:text-lg md:text-lg lg:text-lg dark:text-gray-300 mb-5 font-inter pl-8 pr-8 sm:pl-26 sm:pr-26 md:pl-26 md:pr-26 lg:pl-36 lg:pr-36">
          Enrollment & Fees : Admission to any course is confirmed only after
          full or partial payment of the course fees. Fees once paid are
          non-refundable and non-transferable, except in special cases at the
          discretion of the management. DL Institute reserves the right to
          revise course fees at any time without prior notice.
        </p>
        <p className="text-slate-600 text-xs sm:text-lg md:text-lg lg:text-lg dark:text-gray-300 mb-5 font-inter pl-8 pr-8 sm:pl-26 sm:pr-26 md:pl-26 md:pr-26 lg:pl-36 lg:pr-36">
          Attendance & Discipline : Students must maintain a minimum attendance
          of 75% to receive a course completion certificate (if applicable).
          Punctuality is expected. Late arrivals may not be allowed into the
          class. Any misconduct, including disruptive behavior or disrespect
          towards instructors/staff, may result in termination from the course
          without a refund.
        </p>
        <p className="text-slate-600 text-xs sm:text-lg md:text-lg lg:text-lg dark:text-gray-300 mb-5 font-inter pl-8 pr-8 sm:pl-26 sm:pr-26 md:pl-26 md:pr-26 lg:pl-36 lg:pr-36">
          Study Materials & Intellectual Property : All study materials provided
          during the course are for personal use only and cannot be copied,
          reproduced, or distributed without permission. Video/audio recording
          of classroom sessions is strictly prohibited. Course content,
          including books, notes, and online resources (if any), remains the
          intellectual property of DL Institute.
        </p>
        <p className="text-slate-600 text-xs sm:text-lg md:text-lg lg:text-lg dark:text-gray-300 mb-5 font-inter pl-8 pr-8 sm:pl-26 sm:pr-26 md:pl-26 md:pr-26 lg:pl-36 lg:pr-36">
          Class Schedule & Changes : DL Institute reserves the right to modify
          class schedules, timings, or faculty assignments due to unforeseen
          circumstances. In case of a class cancellation by the institute, a
          replacement session will be arranged.
        </p>
        <p className="text-slate-600 text-xs sm:text-lg md:text-lg lg:text-lg dark:text-gray-300 mb-5 font-inter pl-8 pr-8 sm:pl-26 sm:pr-26 md:pl-26 md:pr-26 lg:pl-36 lg:pr-36">
          Code of Conduct : Respect towards fellow students and instructors is
          mandatory. Any form of harassment, discrimination, or unethical
          behavior will lead to immediate disciplinary action. The use of mobile
          phones during class is not allowed unless permitted for learning
          purposes.
        </p>
      </div>
    </div>
  );
};

export default TearmsAndConditions;
