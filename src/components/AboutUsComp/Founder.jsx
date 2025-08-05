import { CheckCircleIcon } from "@heroicons/react/20/solid";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import Founder1 from "../../assets/founders/1.png";
import Founder2 from "../../assets/founders/2.png";
import Founder3 from "../../assets/founders/3.png";
import Founder4 from "../../assets/founders/4.png";

export default function Founder() {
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

  const founders = [
    {
      id: 1,
      name: "Prof. Chindhe G.M.",
      image: Founder1,
      role: "Physics Expert",
      experience: "28+ Years",
      certification: "M.Sc. (Physics)",
      details: [
        "Extensive teaching experience",
        "Specialized in board exam preparation",
        "Student-centric teaching approach",
      ],
      phone: "9422727544",
    },
    {
      id: 2,
      name: "Prof. Patil S.K.",
      image: Founder2,
      role: "Chemistry Expert",
      experience: "30+ Years",
      certification: "M.Sc., B.Ed (Chemistry)",
      details: [
        "Three decades of teaching experience",
        "Conceptual teaching methodology",
        "Focus on practical applications",
      ],
      phone: "7972959118",
    },
    {
      id: 3,
      name: "Prof. Gadhe S.A.",
      image: Founder3,
      role: "Biology Expert",
      experience: "18+ Years",
      certification: "M.Sc., Ph.D. (Biology)",
      details: [
        "Doctorate in Biological Sciences",
        "Research-oriented teaching",
        "Specialized in NEET preparation",
      ],
      phone: "9890591942",
    },
    {
      id: 4,
      name: "Prof. Lande S.C.",
      image: Founder4,
      role: "Mathematics Expert",
      experience: "10+ Years",
      certification: "M.Sc. (Mathematics)",
      details: [
        "Strong conceptual foundation",
        "Problem-solving techniques",
        "Board exam specialist",
      ],
      phone: "8600932933",
    },
  ];

  // Updated with actual YouTube video IDs from the provided iframes
  const youtubeVideos = [
    { id: "PNyVddMjRuo", title: "Teaching Methodology" },
    { id: "WTAILyFLlWU", title: "Student Success" },
    { id: "b4YKY5aFabA", title: "Class Experience" },
    { id: "ofCuF3TG4ek", title: "Why Choose Us" },
  ];

  const handleContactClick = (phoneNumber) => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <div className="bg-white py-12 sm:py-16 md:py-20 font-inter overflow-hidden relative">
      {/* Faint Gray Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gray-200"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
            Meet Our <span className="text-darkPink">Expert Trainers</span>
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto font-poppins font-semibold text-md sm:text-xl">
            जिल्ह्यातील सर्वात अनुभवी प्राध्यापकांचे सर्वोत्तम मार्गदर्शन
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {founders.map((founder) => (
            <motion.div
              key={founder.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-sm border p-3 sm:p-6 flex flex-col hover:shadow-md transition-shadow h-full"
            >
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 h-full">
                {/* Image */}
                <div className="relative w-full sm:w-1/2">
                  <div className="w-full aspect-square sm:aspect-auto sm:h-full rounded-lg overflow-hidden">
                    <img
                      src={founder.image}
                      alt={founder.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <motion.div
                    className="absolute -bottom-2 sm:-bottom-3 right-2 sm:right-4 bg-white p-1 sm:p-2 rounded-full shadow-md border"
                    initial="initial"
                    animate="animate"
                    variants={floatingAnimation}
                  >
                    <ShieldCheck size={16} className="text-blue-500" />
                  </motion.div>
                </div>

                {/* Details */}
                <div className="w-full sm:w-1/2 flex flex-col sm:justify-end">
                  <h3 className="text-sm sm:text-lg font-bold text-gray-900 line-clamp-1">
                    {founder.name}
                  </h3>
                  <p className="text-darkPink font-medium text-xs sm:text-sm line-clamp-1">
                    {founder.role}
                  </p>

                  <div className="mt-1 sm:mt-2 flex flex-wrap gap-1 sm:gap-2">
                    <span className="text-xs bg-red-50 text-darkPink px-2 py-0.5 sm:py-1 rounded-full">
                      {founder.experience}
                    </span>
                    <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 sm:py-1 rounded-full">
                      {founder.certification}
                    </span>
                  </div>

                  <ul className="mt-2 sm:mt-3 space-y-0.5 sm:space-y-1">
                    {founder.details.map((detail, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircleIcon className="h-3 w-3 sm:h-4 sm:w-4 text-red-500 flex-shrink-0 mt-0.5 mr-1" />
                        <span className="text-gray-700 text-xs line-clamp-1">
                          {detail}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-2 sm:mt-3">
                    <button
                      onClick={() => handleContactClick(founder.phone)}
                      className="inline-block px-2 sm:px-3 py-1 text-xs font-medium rounded-md bg-darkPink hover:bg-red-500 transition-colors text-white"
                    >
                      Contact For Free Consultation
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          
           {/* YouTube Videos Section - Updated */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              What Makes Us Different?{" "}
              <span className="text-darkPink">Let Our Teachers Tell You!</span>
            </h2>
            <p className="mt-4 text-gray-600 max-w-3xl mx-auto text-sm sm:text-base md:text-lg">
              At Sai Samarth Coaching Classes (Ahilya Nagar) and Shri Sai
              Institute of Science (Rahuri), we don't just teach — we transform.
              Hear directly from our expert faculty as they share our vision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* First video */}
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  src="https://www.youtube.com/embed/PNyVddMjRuo?si=Fne1YUC_xPNm1rII"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-full h-64 md:h-72 lg:h-80"
                ></iframe>
              </div>
            </div>

            {/* Second video */}
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  src="https://www.youtube.com/embed/WTAILyFLlWU?si=lj28W4Jx6x7ascgc"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-full h-64 md:h-72 lg:h-80"
                ></iframe>
              </div>
            </div>

            {/* Third video */}
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  src="https://www.youtube.com/embed/b4YKY5aFabA?si=FPQEkuAhdLRENW3h"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-full h-64 md:h-72 lg:h-80"
                ></iframe>
              </div>
            </div>

            {/* Fourth video */}
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  src="https://www.youtube.com/embed/ftlDGTkSjbA?si=Mz_HaKTpyOtbXmuQ"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-full h-64 md:h-72 lg:h-80"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
        </div>

       
      </div>
    </div>
  );
}
