import React, { useEffect, useState } from "react";
import lightBackground from "../../assets/lightbg.png";
import { useNavigate } from "react-router-dom";

// Right images
import image2 from "../../assets/Hero/1.webp";
import image3 from "../../assets/Hero/3.webp";
import image4 from "../../assets/Hero/5.webp";

// Left images
import Left1 from "../../assets/Hero/2.webp";
import Left2 from "../../assets/Hero/4.webp";
import Left3 from "../../assets/Hero/6.webp";

import AOS from "aos";
import "aos/dist/aos.css";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const Hero = () => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
  }, []);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const leftImages = [Left1, Left2, Left3];
  const rightImages = [image2, image3, image4];

  const buttonTexts = ["Enroll Now", "Contact Now", "Enroll Now"];

  // 8 second slide duration
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % leftImages.length);
    }, 8000);
    return () => clearInterval(intervalId);
  }, [leftImages.length]);

  const goToPrevious = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? leftImages.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % leftImages.length);
  };

  const handleButtonClick = () => {
    navigate("/contact");
  };

  return (
    <>
      <section
        id="hero"
        className="relative w-full h-screen flex flex-col justify-end px-0 bg-white font-inter overflow-hidden"
        style={{
          backgroundImage: `url(${lightBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Navigation Buttons - Repositioned for better mobile experience */}
        <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-0 right-0 flex justify-center space-x-2 sm:space-x-4 z-20">
          <button
            onClick={goToPrevious}
            className="bg-white/80 hover:bg-white p-1 sm:p-2 rounded-full shadow-md transition-all duration-300"
            aria-label="Previous image"
          >
            <ChevronLeft size={16} className="w-4 h-4 sm:w-6 sm:h-6" />
          </button>

          <div className="flex space-x-1 sm:space-x-2 items-center">
            {leftImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`h-1.5 sm:h-2 w-1.5 sm:w-2 rounded-full transition-all duration-300 ${
                  currentImageIndex === index
                    ? "bg-black w-3 sm:w-4"
                    : "bg-gray-400"
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={goToNext}
            className="bg-white/80 hover:bg-white p-1 sm:p-2 rounded-full shadow-md transition-all duration-300"
            aria-label="Next image"
          >
            <ChevronRight size={16} className="w-4 h-4 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Improved Main Content Container with better spacing for mobile */}
        <div className="w-full h-full flex flex-col lg:flex-row overflow-hidden relative px-3 sm:px-6 md:px-8 lg:px-12 pt-5 sm:pt-20 md:pt-24 lg:pt-28">
          {/* Mobile layout container - only active on small screens */}
          <div className="flex flex-col lg:hidden w-full h-full">
            {/* Top section for left image on mobile */}
            <div className="w-full h-2/5 flex flex-col items-center justify-end pb-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`left-mobile-${currentImageIndex}`}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-full flex justify-center"
                >
                  <img
                    src={leftImages[currentImageIndex]}
                    alt={`Left Image ${currentImageIndex + 1}`}
                    className="max-h-[30vh] w-auto object-contain transform hover:scale-105 transition-transform duration-500"
                    style={{
                      backgroundColor: "transparent",
                      filter: "drop-shadow(0 8px 16px rgba(0, 0, 0, 0.15))",
                    }}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Middle section for button on mobile */}
            <div className="w-full flex justify-center py-2 sm:py-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`button-mobile-${currentImageIndex}`}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <button
                    onClick={handleButtonClick}
                    className="bg-darkPink text-white px-5 py-2 sm:px-6 sm:py-2.5 rounded-full flex items-center space-x-1 sm:space-x-2 hover:bg-gray-800 transition-all duration-300 shadow-md text-sm sm:text-base"
                  >
                    <span>{buttonTexts[currentImageIndex]}</span>
                    <ArrowRight size={16} className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom section for right image on mobile */}
            <div className="w-full h-2/5 flex items-start justify-center pt-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`right-mobile-${currentImageIndex}`}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="w-full flex justify-center"
                >
                  <img
                    src={rightImages[currentImageIndex]}
                    alt={`Right Image ${currentImageIndex + 1}`}
                    className="max-h-[30vh] w-auto object-contain transform hover:scale-105 transition-transform duration-500"
                    style={{
                      backgroundColor: "transparent",
                      filter: "drop-shadow(0 4px 12px rgba(0, 0, 0, 0.2))",
                    }}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop layout - hidden on mobile */}
          <div className="hidden lg:flex lg:flex-row w-full h-full">
            {/* Left Image Section - Desktop */}
            <div className="w-1/2 h-full flex flex-col items-center justify-end pb-16">
              <div className="relative w-full flex justify-center items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`left-${currentImageIndex}`}
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -100, opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    className="flex items-center justify-center w-full"
                  >
                    <img
                      src={leftImages[currentImageIndex]}
                      alt={`Left Image ${currentImageIndex + 1}`}
                      className="max-h-[60vh] w-auto object-contain transform hover:scale-105 transition-transform duration-500"
                      style={{
                        backgroundColor: "transparent",
                        filter: "drop-shadow(0 8px 16px rgba(0, 0, 0, 0.15))",
                      }}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Button - Desktop */}
              <div className="w-full flex justify-center mt-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`button-${currentImageIndex}`}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 50, opacity: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <button
                      onClick={handleButtonClick}
                      className="bg-darkPink text-white px-6 py-2.5 rounded-full flex items-center space-x-2 hover:bg-gray-800 transition-all duration-300 shadow-md text-base"
                    >
                      <span>{buttonTexts[currentImageIndex]}</span>
                      <ArrowRight size={16} className="w-4 h-4" />
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Image Section - Desktop */}
            <div className="w-1/2 h-full flex items-end justify-center pb-16">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`right-${currentImageIndex}`}
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 100, opacity: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="relative w-full flex items-center justify-center"
                >
                  <img
                    src={rightImages[currentImageIndex]}
                    alt={`Right Image ${currentImageIndex + 1}`}
                    className="max-h-[60vh] w-auto object-contain transform hover:scale-105 transition-transform duration-500"
                    style={{
                      backgroundColor: "transparent",
                      filter: "drop-shadow(0 4px 12px rgba(0, 0, 0, 0.2))",
                    }}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
