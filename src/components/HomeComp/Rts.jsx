"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import heroImage from "../../assets/graduation.webp";
import ReactCountryFlag from "react-country-flag";
import { Link, useNavigate, useLocation } from "react-router-dom";

const RTS = () => {
  return (
    <section className="w-full py-1 sm:py-5 md:py-24 lg:py-6 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 ">
        {/* Main container with faint rounded border */}
        <div className="border border-gray-100 rounded-xl  px-8">
          {/* Flex container with column for mobile and row for larger screens */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-1 lg:gap-12">
            {/* Image container (appears first on mobile) */}
            <motion.div
              className="w-full lg:w-1/2 order-1 lg:order-2"
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.3 }}
            >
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
            </motion.div>

            <motion.div
              className="w-full lg:w-1/2 space-y-5 px-4 sm:px-0 order-2 lg:order-1 p-6 mt-10 mb-10"
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.3 }}
            >
              {/* Heading */}
              <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold">
                <span className="text-darkPink font-inter">ATS </span>
                &nbsp;
                <span className="text-navy-900 font-inter">
                  – Ahilyanagar Talent Search Exam
                </span>
              </h2>

              <p className="text-navy-900 font-inter text-xs sm:text-md md:text-lg lg:text-sm text-justify leading-relaxed">
                At our Institute, we believe in recognizing potential early and
                nurturing it with the right academic environment. The ATS – A
                Talent Search Exam is our flagship Entrance-cum-Scholarship
                Test, designed to identify talented students and provide them
                with the opportunity to pursue science education with academic
                and financial support. Luxembourg. This exam serves as the first
                step toward a successful academic career, helping students
                assess their prepared for the rigorous journey of 11th & 12th
                Science along with competitive exams like NEET, JEE, and
                MHT-CET.
              </p>

              {/* Features */}
              <motion.div
                className="space-y-3 sm:space-y-4 font-inter"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
              >
                {/* Feature 1 */}
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-darkPink-50 p-1.5 sm:p-2 rounded-full">
                    <Check className="w-4 h-4 text-darkPink" />
                  </div>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    Attractive Scholarships – Get fee concessions based on merit
                    and performance.
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-darkPink-50 p-1.5 sm:p-2 rounded-full">
                    <Check className="w-4 h-4 text-darkPink-600" />
                  </div>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    Early Academic Exposure – Understand where you stand among
                    your peers.
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-darkPink-50 p-1.5 sm:p-2 rounded-full">
                    <Check className="w-4 h-4 text-darkPink-600" />
                  </div>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    Gateway to Professional Coaching – Unlock access to the best
                    science coaching in the region.
                  </p>
                </div>

                {/* Feature 4 */}
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-darkPink-50 p-1.5 sm:p-2 rounded-full">
                    <Check className="w-4 h-4 text-darkPink-600" />
                  </div>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    Boost Your Confidence – Build a strong foundation before
                    stepping into 11th Science.
                  </p>
                </div>
              </motion.div>

              {/* Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 mt-4 sm:mt-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <Link
                  to="/contact"
                  className="group bg-gradient-to-r bg-darkPink hover:bg-darkPink-500 text-white px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-full hover:opacity-90 transition-all duration-300 font-inter text-center font-semibold flex items-center justify-center gap-1 sm:gap-2 text-sm sm:text-base"
                >
                  Take the leap toward your dream
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RTS;
