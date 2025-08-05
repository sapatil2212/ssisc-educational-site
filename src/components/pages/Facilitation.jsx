"use client";

import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Award,
  Star,
  Trophy,
  Medal,
  GraduationCap,
  UserCheck,
  Clock,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  X,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import Image1 from "../../assets/falicitation/1.webp";
import Image2 from "../../assets/falicitation/2.webp";
import Image3 from "../../assets/falicitation/3.webp";
import Image4 from "../../assets/falicitation/4.webp";
import Image5 from "../../assets/falicitation/5.webp";
import Image6 from "../../assets/falicitation/6.webp";
import Image7 from "../../assets/falicitation/7.webp";
import Image8 from "../../assets/falicitation/8.webp";
import Image9 from "../../assets/falicitation/9.webp";
// Added 3 more images
import Image10 from "../../assets/falicitation/10.webp";
import Image11 from "../../assets/falicitation/11.webp";
import Image12 from "../../assets/falicitation/12.webp";

const TeacherShowcaseComponent = () => {
  // State for modal and selected image
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [slideDirection, setSlideDirection] = useState("next");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(0);
  const [isPageTransitioning, setIsPageTransitioning] = useState(false);
  const [pageSlideDirection, setPageSlideDirection] = useState("next");
  const imagesPerPage = 6;

  const felicitationImages = [
    { image: Image1 },
    { image: Image2 },
    { image: Image3 },
    { image: Image4 },
    { image: Image5 },
    { image: Image6 },
    { image: Image7 },
    { image: Image8 },
    { image: Image9 },
    // Added 3 more images
    { image: Image10 },
    { image: Image11 },
    { image: Image12 },
  ];

  // Calculate pagination
  const pageCount = Math.ceil(felicitationImages.length / imagesPerPage);
  const displayedImages = felicitationImages.slice(
    currentPage * imagesPerPage,
    (currentPage + 1) * imagesPerPage
  );

  // Stats data with enhanced descriptions
  const stats = [
    {
      value: "50+",
      label: "Awards Won",
      description: "Recognizing outstanding student achievements",
      icon: <Trophy className="w-8 h-8 text-pink-600" />,
    },
    {
      value: "100+",
      label: "Events Organized",
      description: "Celebrating student excellence throughout the year",
      icon: <Clock className="w-8 h-8 text-pink-600" />,
    },
    {
      value: "10,000+",
      label: "Students Honored",
      description: "Acknowledging talent, hard work and dedication",
      icon: <UserCheck className="w-8 h-8 text-pink-600" />,
    },
    {
      value: "95%",
      label: "Community Engagement",
      description: "Bringing together students, parents and faculty",
      icon: <Star className="w-8 h-8 text-pink-600" />,
    },
  ];

  // Function to handle image click
  const handleImageClick = (image, index) => {
    setSelectedImage(image);
    setSelectedImageIndex(index + currentPage * imagesPerPage);
    setShowModal(true);
  };

  // Function to navigate pages with smooth transition
  const changePage = (direction) => {
    if (
      (direction === "next" && currentPage < pageCount - 1) ||
      (direction === "prev" && currentPage > 0)
    ) {
      setPageSlideDirection(direction);
      setIsPageTransitioning(true);

      // Wait for animation to complete before changing the actual page
      setTimeout(() => {
        if (direction === "next") {
          setCurrentPage(currentPage + 1);
        } else {
          setCurrentPage(currentPage - 1);
        }

        // Small delay to reset the transitioning state after page changes
        setTimeout(() => {
          setIsPageTransitioning(false);
        }, 50);
      }, 300);
    }
  };

  // Function to navigate between modal images
  const navigateModalImage = (direction) => {
    setSlideDirection(direction);
    setIsTransitioning(true);

    setTimeout(() => {
      let newIndex;
      if (direction === "next") {
        newIndex = (selectedImageIndex + 1) % felicitationImages.length;
      } else {
        newIndex =
          (selectedImageIndex - 1 + felicitationImages.length) %
          felicitationImages.length;
      }

      setSelectedImageIndex(newIndex);
      setSelectedImage(felicitationImages[newIndex]);

      // Small delay to reset the transitioning state after image changes
      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 300);
  };

  // Handle keyboard events for modal navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!showModal) return;

      if (e.key === "ArrowRight") {
        navigateModalImage("next");
      } else if (e.key === "ArrowLeft") {
        navigateModalImage("prev");
      } else if (e.key === "Escape") {
        setShowModal(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    // Clean up event listener
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showModal, selectedImageIndex]);

  // Define animation classes based on transition state and direction
  const getGridAnimationClass = () => {
    if (!isPageTransitioning) return "";

    return pageSlideDirection === "next"
      ? "animate-slideLeftOut"
      : "animate-slideRightOut";
  };

  // Define modal image animation classes
  const getModalImageAnimationClass = () => {
    if (!isTransitioning) return "";

    return slideDirection === "next"
      ? "animate-slideLeftOut"
      : "animate-slideRightOut";
  };

  return (
    <section className="w-full pt-[120px] sm:pt-[130px] md:pt-[180px] lg:pt-[180px] bg-gradient-to-b from-pink-50 to-white font-inter mb-5">
      <style jsx global>{`
        @keyframes slideLeftOut {
          0% {
            transform: translateX(0);
            opacity: 1;
          }
          100% {
            transform: translateX(-10%);
            opacity: 0;
          }
        }
        @keyframes slideRightOut {
          0% {
            transform: translateX(0);
            opacity: 1;
          }
          100% {
            transform: translateX(10%);
            opacity: 0;
          }
        }
        @keyframes slideLeftIn {
          0% {
            transform: translateX(10%);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideRightIn {
          0% {
            transform: translateX(-10%);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slideLeftOut {
          animation: slideLeftOut 0.3s ease-in-out forwards;
        }
        .animate-slideRightOut {
          animation: slideRightOut 0.3s ease-in-out forwards;
        }
        .animate-slideLeftIn {
          animation: slideLeftIn 0.3s ease-in-out forwards;
        }
        .animate-slideRightIn {
          animation: slideRightIn 0.3s ease-in-out forwards;
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-in-out;
        }
        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
      `}</style>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section with animated underline */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center px-4 py-2 bg-pink-100 rounded-full mb-4 transform transition-transform hover:scale-105">
            <Award className="w-5 h-5 text-pink-600 mr-2" />
            <span className="text-pink-600 font-semibold text-sm">
              Student Recognition
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Celebrating{" "}
            <span className="text-pink-600 relative inline-block">
              Student
              <span className="absolute bottom-0 left-0 w-full h-1 bg-pink-300 transform origin-left scale-x-0 transition-transform group-hover:scale-x-100"></span>
            </span>{" "}
            Achievements
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Honoring our students who have demonstrated exceptional talent,
            dedication, and outstanding achievements in academics, sports, arts,
            and community service.
          </p>
        </div>

        {/* Image Grid - 3x2 with pagination and animation */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 ${getGridAnimationClass()}`}
        >
          {displayedImages.map((imageItem, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-300 hover:border-pink-600 overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:translate-y-[-5px] cursor-pointer"
              onClick={() => handleImageClick(imageItem, index)}
            >
              {/* Image with Gradient Overlay */}
              <div className="relative h-72 overflow-hidden group">
                <img
                  src={imageItem.image}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  alt="Student felicitation"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                {/* Zoom icon on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/80 p-3 rounded-full">
                    <ImageIcon className="w-6 h-6 text-pink-600" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls with enhanced styling */}
        <div className="flex justify-center items-center space-x-6 mb-16">
          <button
            onClick={() => changePage("prev")}
            disabled={currentPage === 0 || isPageTransitioning}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
              currentPage === 0 || isPageTransitioning
                ? "text-gray-400 bg-pink-50 cursor-not-allowed"
                : "text-pink-600 bg-pink-50 hover:bg-pink-100 shadow-sm"
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>

          <div className="text-gray-700 bg-pink-50 px-4 py-2 rounded-full">
            Page {currentPage + 1} of {pageCount}
          </div>

          <button
            onClick={() => changePage("next")}
            disabled={currentPage >= pageCount - 1 || isPageTransitioning}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
              currentPage >= pageCount - 1 || isPageTransitioning
                ? "text-gray-400 bg-pink-50 cursor-not-allowed"
                : "text-pink-600 bg-pink-50 hover:bg-pink-100 shadow-sm"
            }`}
          >
            <span>Next</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Call to Action */}
        <div className="text-center py-10 px-6 bg-gradient-to-r from-pink-50 to-pink-100 rounded-2xl mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            🚀 Inspiring Future Champions
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            Every achievement tells a story of perseverance, guidance, and
            ambition. We are committed to empowering every student to discover
            their potential and reach for the stars.
          </p>
          <Link
            to="/contact"
            className="flex-1 rounded-full bg-[#e83d84] hover:bg-[#d13575] px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 text-center"
          >
            For Admission Contact us now
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {/* Enhanced Image Detail Modal with navigation */}
      {showModal && selectedImage && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="w-full max-w-5xl relative">
            {/* Close button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-6 right-6 text-gray-800 hover:text-pink-600 bg-white hover:bg-pink-50 rounded-full p-2 transition-colors z-20 shadow-md"
              aria-label="Close modal"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Left navigation button */}
            <button
              onClick={() => navigateModalImage("prev")}
              className="absolute left-8 top-1/2 transform -translate-y-1/2 text-gray-800 hover:text-pink-600 bg-white hover:bg-pink-50 rounded-full p-4 transition-all duration-300 z-20 shadow-md"
              aria-label="Previous image"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>

            {/* Right navigation button */}
            <button
              onClick={() => navigateModalImage("next")}
              className="absolute right-8 top-1/2 transform -translate-y-1/2 text-gray-800 hover:text-pink-600 bg-white hover:bg-pink-50 rounded-full p-4 transition-all duration-300 z-20 shadow-md"
              aria-label="Next image"
            >
              <ArrowRight className="h-6 w-6" />
            </button>

            {/* Image container with transition and consistent sizing */}
            <div className="flex justify-center items-center bg-white rounded-2xl p-6 shadow-xl overflow-hidden">
              <div
                className={`flex justify-center items-center ${getModalImageAnimationClass()}`}
                style={{ width: "100%", height: "70vh" }}
              >
                <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-xl overflow-hidden">
                  <img
                    src={selectedImage.image}
                    className="object-contain max-h-full max-w-full"
                    alt="Student felicitation"
                  />
                </div>
              </div>
            </div>

            {/* Image counter indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-white text-gray-800 px-6 py-2 rounded-full text-sm font-medium shadow-md border border-pink-100">
              <span className="text-pink-600 font-bold">
                {selectedImageIndex + 1}
              </span>{" "}
              / {felicitationImages.length}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default TeacherShowcaseComponent;
