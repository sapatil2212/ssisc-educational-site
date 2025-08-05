"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import heroImage from "../../assets/Who.webp";

import { Link } from "react-router-dom";

const Doctor = () => {
  return (
    <section className="w-full py-1 sm:py-5 md:py-24 lg:py-6 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-gray-100 rounded-xl px-8 bg-white">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-1 lg:gap-12 ">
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
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                <span className="text-darkPink font-inter">
                  Want to Become a Doctor?{" "}
                </span>
                &nbsp; <br />
                <span className="text-navy-900 font-inter ">
                  Fulfill Your Dream with Us
                </span>
              </h2>

              {/* Description */}
              <p className="text-navy-900 font-inter text-xs sm:text-md md:text-lg lg:text-sm text-justify leading-relaxed">
                If your dream is to wear the white coat, serve humanity, and
                make a difference in the world — we're here to help you achieve
                it. At Sai Samarth Coaching Classes and Shri Sai Institute of
                Science, we specialize in NEET preparation, guiding aspiring
                medical students through a focused, well-structured, and
                result-oriented journey. Our expert faculty, scientifically
                designed study material, and rigorous practice sessions are
                tailored to meet the evolving NEET pattern and NTA guidelines.
              </p>

              {/* Features Section */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-navy-900 mb-4 font-inter">
                  Here's how we help you succeed:
                </h3>

                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 gap-4 font-inter"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  {/* Feature 1 */}
                  <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <div className="bg-darkPink/10 p-2 rounded-full flex-shrink-0">
                        <Check className="w-4 h-4 text-darkPink" />
                      </div>
                      <p className="text-gray-700 text-sm font-medium">
                        <span className="font-bold">
                          Complete NEET Syllabus Coverage
                        </span>{" "}
                        – Biology, Physics & Chemistry with concept clarity
                      </p>
                    </div>
                  </div>

                  {/* Feature 2 */}
                  <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <div className="bg-darkPink/10 p-2 rounded-full flex-shrink-0">
                        <Check className="w-4 h-4 text-darkPink" />
                      </div>
                      <p className="text-gray-700 text-sm font-medium">
                        <span className="font-bold">
                          Daily Practice Papers & MCQ Sessions
                        </span>{" "}
                        – Sharpen speed and accuracy
                      </p>
                    </div>
                  </div>

                  {/* Feature 3 */}
                  <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <div className="bg-darkPink/10 p-2 rounded-full flex-shrink-0">
                        <Check className="w-4 h-4 text-darkPink" />
                      </div>
                      <p className="text-gray-700 text-sm font-medium">
                        <span className="font-bold">
                          Personal Mentorship & Doubt Solving
                        </span>{" "}
                        – Individual attention in small batch formats
                      </p>
                    </div>
                  </div>

                  {/* Feature 4 */}
                  <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <div className="bg-darkPink/10 p-2 rounded-full flex-shrink-0">
                        <Check className="w-4 h-4 text-darkPink" />
                      </div>
                      <p className="text-gray-700 text-sm font-medium">
                        <span className="font-bold">
                          NCERT-Focused Study Modules
                        </span>{" "}
                        – Simplified notes aligned with exam trends
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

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

export default Doctor;
