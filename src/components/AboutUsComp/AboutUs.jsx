import { CheckCircleIcon } from "@heroicons/react/20/solid";
import {
  SparklesIcon,
  DocumentTextIcon,
  AcademicCapIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/outline";
import AboutGirl from "../../assets/about-girl.png";
import AhilyaNagar from "../../assets/gallery/1.webp";
import Rahuri from "../../assets/gallery/rahuri.webp";
import { motion } from "framer-motion";
import ReactCountryFlag from "react-country-flag";
import { Users, Heart, Mail, Trophy, MapPin } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function LearningPlatform() {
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

  // Slide in animations
  const slideInLeft = {
    initial: { x: -60, opacity: 0 },
    whileInView: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        bounce: 0.2,
        duration: 1.8,
        delay: 0.2,
      },
    },
    viewport: { once: true, amount: 0.25 },
  };

  const slideInRight = {
    initial: { x: 60, opacity: 0 },
    whileInView: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        bounce: 0.2,
        duration: 1.8,
        delay: 0.2,
      },
    },
    viewport: { once: true, amount: 0.25 },
  };

  return (
    <div className="bg-white py-8 sm:py-12 lg:py-16 xl:py-20 font-inter overflow-hidden relative px-4 sm:px-6 pr-10 pl-10">
      <div className="mx-auto max-w-7xl relative z-10 pt-[70px] md:pt-[90px]">
        {/* Main Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center mb-12 md:mb-16 lg:mb-20">
          <motion.div className="text-center lg:text-left" {...slideInLeft}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-darkPink mb-4 md:mb-6">
              🚀
              <span className="text-xs sm:text-sm font-medium">
                Where Dreams Take Shape, and Futures Are Built
              </span>
            </div>

            <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
              The #1 <span className="text-darkPink">Coaching institute</span>{" "}
              <br className="hidden sm:block" />
              in Ahilya Nagar & Rahuri
            </h1>

            <p className="mt-3 md:mt-4 text-xs sm:text-sm text-gray-600 text-justify lg:text-left">
              With over 20 years of unwavering commitment to academic
              excellence, Sai Samarth Coaching Classes (Ahilya Nagar) and Shri
              Sai Institute of Science (Rahuri) have emerged as the most trusted
              names in science education. What sets us apart is our consistent
              track record of producing toppers, a deeply rooted culture of
              discipline, and a personalized approach to learning that empowers
              each student to unlock their full potential. From excelling in
              board exams to cracking competitive tests like NEET, JEE, and
              MHT-CET, we don't just teach — we mentor, guide, and shape
              futures.
            </p>
          </motion.div>

          <motion.div
            className="relative order-first lg:order-none"
            {...slideInRight}
          >
            <div className="relative">
              <img
                src={AboutGirl}
                alt="Female student with laptop"
                className="relative z-10 w-full h-auto max-h-[300px] sm:max-h-[400px] md:max-h-[500px] object-contain mx-auto"
              />
              <motion.div
                className="absolute top-[30%] right-[15%] bg-white p-2 sm:p-3 rounded-lg shadow-lg z-20"
                initial="initial"
                animate="animate"
                variants={floatingAnimation}
                style={{ animationDelay: "0.5s" }}
              >
                <Heart size={16} className="text-red-600" />
              </motion.div>
              <motion.div
                className="absolute bottom-[4%] right-[75%] bg-white p-2 sm:p-3 rounded-lg shadow-lg z-20"
                initial="initial"
                animate="animate"
                variants={floatingAnimation}
                style={{ animationDelay: "1s" }}
              >
                <Trophy size={16} className="text-red-600" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Branch Sections */}
        <div className="space-y-12 sm:space-y-16 md:space-y-20">
          {/* Ahilya Nagar Branch */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div className="order-2 lg:order-1" {...slideInLeft}>
              <div className="flex items-center gap-2 mb-3 md:mb-4 justify-center lg:justify-start">
                <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-3xl font-bold text-gray-900 tracking-tight">
                  Sai Samarth Coaching Classes{" "}
                  <span className="text-darkPink"> – Ahilya Nagar</span>{" "}
                  <br className="hidden sm:block" />
                </h1>
              </div>

              <p className="text-xs sm:text-sm text-gray-600 mb-3 md:mb-4 text-justify">
                At Sai Samarth Coaching Classes, we believe every student is
                capable of achieving greatness — with the right mentorship,
                discipline, and educational support. Situated in the heart of
                Ahilya Nagar, our institute has become a beacon of excellence
                for science education over the past two decades.
              </p>

              <p className="text-xs sm:text-sm text-gray-600 mb-4 md:mb-6 text-justify">
                With a strong focus on 11th & 12th Science (State Board) and
                preparations for NEET, JEE, and MHT-CET, we offer a perfect
                blend of conceptual clarity, regular assessments, and
                personalized attention.
              </p>

              <div className="space-y-3 md:space-y-4">
                <h4 className="font-semibold text-gray-900 flex items-center gap-2 justify-start lg:justify-start">
                  <MapPin className="text-darkPink" size={16} />
                  Why Choose Sai Samarth, Ahilya Nagar?
                </h4>
                <ul className="space-y-2 sm:space-y-3">
                  {[
                    "Proven track record in competitive exam coaching",
                    "Batch-wise personal attention and mentoring",
                    "Motivational environment and disciplined culture",
                    "Fully equipped classrooms and modern teaching aids",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircleIcon className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-gray-600">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              className="order-1 lg:order-2 bg-gray-50 p-4 sm:p-6 md:p-8 rounded-xl border border-gray-200"
              {...slideInRight}
            >
              <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
                <img
                  src={AhilyaNagar}
                  alt="Female student with laptop"
                  className="relative z-10 w-full h-auto max-h-[300px] sm:max-h-[400px] md:max-h-[500px] object-contain mx-auto"
                />
              </div>
            </motion.div>
          </div>

          {/* Rahuri Branch */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div className="order-2 lg:order-2" {...slideInRight}>
              <div className="flex items-center gap-2 mb-3 md:mb-4 justify-center lg:justify-start">
                <div className="flex items-center gap-2 mb-3 md:mb-4 justify-center lg:justify-start">
                  <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-3xl font-bold text-gray-900 tracking-tight">
                    About Shri Sai Institute of Science{" "}
                    <span className="text-darkPink"> – Rahuri</span>{" "}
                    <br className="hidden sm:block" />
                  </h1>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-600 mb-3 md:mb-4 text-justify">
                Established with a mission to nurture academic excellence, the
                Shri Sai Institute of Science in Rahuri has become a name
                synonymous with top-quality science education. Our institute
                stands on a foundation of trust, discipline, and consistent
                performance.
              </p>

              <p className="text-xs sm:text-sm text-gray-600 mb-4 md:mb-6 text-justify">
                Catering exclusively to 11th and 12th Science students, we are
                known for our exceptional results in board exams as well as
                outstanding performance in entrance tests such as NEET, JEE, and
                MHT-CET.
              </p>

              <div className="space-y-3 md:space-y-4">
                <h4 className="font-semibold text-gray-900 flex items-center gap-2 justify-start lg:justify-start">
                  <MapPin className="text-darkPink" size={16} />
                  What Sets Shri Sai Institute, Rahuri Apart?
                </h4>
                <ul className="space-y-2 sm:space-y-3">
                  {[
                    "Dedicated faculty for each subject",
                    "Emphasis on concept-based and result-oriented learning",
                    "Regular test series and performance analysis",
                    "Focused academic atmosphere with small batch sizes",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircleIcon className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-gray-600">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              className="order-1 lg:order-1 bg-gray-50 p-4 sm:p-6 md:p-8 rounded-xl border border-gray-200"
              {...slideInLeft}
            >
              <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
                <img
                  src={Rahuri}
                  alt="Female student with laptop"
                  className="relative z-10 w-full h-auto max-h-[300px] sm:max-h-[400px] md:max-h-[500px] object-contain mx-auto"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
