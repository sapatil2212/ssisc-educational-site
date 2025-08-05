import React, { useState, useEffect, useRef, useMemo, memo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

// Import all images directly
import Image1 from "../../assets/gallery/1.webp";
import Image2 from "../../assets/gallery/2.webp";
import Image3 from "../../assets/gallery/3.webp";
import Image4 from "../../assets/gallery/4.webp";
import Image5 from "../../assets/gallery/5.webp";
import Image6 from "../../assets/gallery/6.webp";
import Image7 from "../../assets/gallery/7.webp";
import Image8 from "../../assets/gallery/8.webp";
import Image9 from "../../assets/gallery/9.webp";
import Image10 from "../../assets/gallery/10.webp";
import Image11 from "../../assets/gallery/11.webp";
import Image12 from "../../assets/gallery/12.webp";
import Image13 from "../../assets/gallery/13.webp";
import Image14 from "../../assets/gallery/14.webp";
import Image15 from "../../assets/gallery/15.webp";
import Image16 from "../../assets/gallery/16.webp";
import Image17 from "../../assets/gallery/17.webp";
import Image18 from "../../assets/gallery/18.webp";
import Image19 from "../../assets/gallery/19.webp";
import Image20 from "../../assets/gallery/20.webp";
import Image21 from "../../assets/gallery/21.webp";
import Image22 from "../../assets/gallery/22.webp";
import Image23 from "../../assets/gallery/23.webp";
import Image24 from "../../assets/gallery/24.webp";
import Image25 from "../../assets/gallery/25.webp";

const Gallery = () => {
  // State management
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 0
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImageIndex, setModalImageIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [touchStartTime, setTouchStartTime] = useState(0);
  const [doubleTapDelay] = useState(300); // ms
  const [currentPage, setCurrentPage] = useState(0);
  const [imagesPerPage] = useState(15); // Show fewer images per page for better performance

  // Use the imported images directly and memoize them
  const images = useMemo(
    () => [
      Image1,
      Image2,
      Image3,
      Image4,
      Image5,
      Image6,
      Image7,
      Image8,
      Image9,
      Image10,
      Image11,
      Image12,
      Image13,
      Image14,
      Image15,
      Image16,
      Image17,
      Image18,
      Image19,
      Image20,
      Image21,
      Image22,
      Image23,
      Image24,
      Image25,
    ],
    []
  );

  const modalRef = useRef(null);
  const imageRef = useRef(null);
  const controlsTimeoutRef = useRef(null);
  const galleryRef = useRef(null);

  // Calculate pagination
  const totalPages = Math.ceil(images.length / imagesPerPage);
  const paginatedImages = useMemo(() => {
    const startIndex = currentPage * imagesPerPage;
    return images.slice(startIndex, startIndex + imagesPerPage);
  }, [currentPage, imagesPerPage, images]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!modalOpen) return;

      // Show controls whenever a key is pressed
      showControlsTemporarily();

      switch (e.key) {
        case "ArrowLeft":
          if (!isZoomed) prevModalImage();
          break;
        case "ArrowRight":
          if (!isZoomed) nextModalImage();
          break;
        case "Escape":
          if (isZoomed) {
            resetZoom();
          } else {
            closeModal();
          }
          break;
        case "+":
          zoomIn();
          break;
        case "-":
          zoomOut();
          break;
        case " ":
          e.preventDefault();
          toggleZoom();
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalOpen, modalImageIndex, isZoomed]);

  // Handle clicking outside modal
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(e.target) &&
        !isZoomed
      ) {
        closeModal();
      }
    };

    if (modalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [modalOpen, isZoomed]);

  // When modal opens, prevent body scroll
  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = "hidden";
      showControlsTemporarily();
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  // Handle wheel event for zooming
  useEffect(() => {
    const handleWheel = (e) => {
      if (modalOpen && e.ctrlKey) {
        e.preventDefault();
        if (e.deltaY < 0) {
          zoomIn();
        } else {
          zoomOut();
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, [modalOpen]);

  // Show controls temporarily then hide them
  const showControlsTemporarily = () => {
    setControlsVisible(true);

    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }

    controlsTimeoutRef.current = setTimeout(() => {
      if (!isDragging) {
        setControlsVisible(false);
      }
    }, 3000);
  };

  // Controls mouse movement to show controls
  const handleMouseMove = () => {
    if (modalOpen) {
      showControlsTemporarily();
    }
  };

  const openModal = (index) => {
    // Calculate the actual index based on pagination
    const actualIndex = currentPage * imagesPerPage + index;
    setModalImageIndex(actualIndex);
    setModalOpen(true);
  };

  const closeModal = () => {
    resetZoom();
    setModalOpen(false);
  };

  const nextModalImage = () => {
    resetZoom();
    setModalImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevModalImage = () => {
    resetZoom();
    setModalImageIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const zoomIn = () => {
    if (zoomLevel < 3) {
      setZoomLevel((prevZoom) => Math.min(prevZoom + 0.5, 3));
      setIsZoomed(true);
      showControlsTemporarily();
    }
  };

  const zoomOut = () => {
    if (zoomLevel > 1) {
      const newZoom = Math.max(zoomLevel - 0.5, 1);
      setZoomLevel(newZoom);
      if (newZoom === 1) {
        resetZoom();
      }
      showControlsTemporarily();
    }
  };

  const resetZoom = () => {
    setZoomLevel(1);
    setImagePosition({ x: 0, y: 0 });
    setIsZoomed(false);
    setIsDragging(false);
    showControlsTemporarily();
  };

  const toggleZoom = () => {
    if (zoomLevel === 1) {
      zoomIn();
    } else {
      resetZoom();
    }
  };

  const handleDragStart = (e) => {
    if (zoomLevel > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX || (e.touches && e.touches[0].clientX),
        y: e.clientY || (e.touches && e.touches[0].clientY),
      });

      // For double-tap detection on touch devices
      if (e.touches) {
        const currentTime = new Date().getTime();
        const tapLength = currentTime - touchStartTime;

        if (tapLength < doubleTapDelay && tapLength > 0) {
          toggleZoom();
        }

        setTouchStartTime(currentTime);
      }

      showControlsTemporarily();
    }
  };

  const handleDragMove = (e) => {
    if (isDragging && zoomLevel > 1) {
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      const clientY = e.clientY || (e.touches && e.touches[0].clientY);

      const deltaX = clientX - dragStart.x;
      const deltaY = clientY - dragStart.y;

      setImagePosition((prev) => ({
        x: prev.x + deltaX,
        y: prev.y + deltaY,
      }));

      setDragStart({
        x: clientX,
        y: clientY,
      });
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    showControlsTemporarily();
  };

  // Navigation between pages
  const goToNextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
    // Scroll to top of gallery when changing page
    if (galleryRef.current) {
      galleryRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const goToPrevPage = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
    // Scroll to top of gallery when changing page
    if (galleryRef.current) {
      galleryRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Memoized gallery item - improves performance
  const GalleryItem = memo(({ image, index }) => (
    <div
      className="aspect-square overflow-hidden rounded-lg shadow-md group cursor-pointer transition-transform hover:-translate-y-1 hover:shadow-lg"
      onClick={() => openModal(index)}
      role="button"
      aria-label={`View larger image ${index + 1}`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(index);
        }
      }}
    >
      <div className="relative h-full w-full">
        <img
          src={image}
          alt={`Gallery image ${index + 1}`}
          loading={index < 9 ? "eager" : "lazy"}
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
      </div>
    </div>
  ));

  return (
    <section
      className="py-12 bg-lightbrown pt-[120px] sm:pt-[130px] md:pt-[180px] lg:pt-[180px]"
      ref={galleryRef}
    >
      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="text-center mb-12">
          <h2 className="font-inter text-3xl sm:text-4xl md:text-5xl text-[25px] sm:text-[30px] md:text-[36px] lg:text-4xl font-bold text-darkPink mb-2">
            Gallery
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm md:text-base lg:text-lg font-inter max-w-3xl mx-auto mb-8">
            A Strong foundation is what it needs to build a successful career
          </p>
        </div>

        {/* Gallery Grid with improved rendering performance */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3 md:gap-4">
          {paginatedImages.map((image, index) => (
            <GalleryItem key={index} image={image} index={index} />
          ))}
        </div>

        {/* Gallery Navigation */}
        <div className="flex justify-between items-center mt-6 px-2">
          <button
            onClick={goToPrevPage}
            className="flex items-center gap-2 px-4 py-2 bg-darkPink hover:bg-darkPink/90 text-white rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-darkPink/10"
            aria-label="Previous page"
          >
            <ArrowLeft size={18} />
            <span className="hidden sm:inline">Previous</span>
          </button>

          <span className="text-darkPink font-medium font-inter bg-darkPink/15 p-2 rounded-full pr-5 pl-5">
            Page {currentPage + 1} of {totalPages}
          </span>

          <button
            onClick={goToNextPage}
            className="flex items-center gap-2 px-4 py-2 bg-darkPink hover:bg-darkPink/90 text-white rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-darkPink/10"
            aria-label="Next page"
          >
            <span className="hidden sm:inline">Next</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Modal for Fullscreen Image View */}
      {modalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center"
          onMouseMove={handleMouseMove}
        >
          <div
            ref={modalRef}
            className="relative max-w-6xl w-full h-full flex items-center justify-center p-4 md:p-6"
          >
            {/* White container for the image */}
            <div className="bg-white rounded-xl p-3 md:p-6 shadow-2xl relative w-full max-w-5xl max-h-[90vh] flex items-center justify-center overflow-hidden">
              {/* Image container with controls overlay */}
              <div
                className={`relative flex items-center justify-center h-full w-full ${
                  isZoomed ? "cursor-move" : "cursor-zoom-in"
                }`}
                onClick={isZoomed ? null : toggleZoom}
                onMouseDown={handleDragStart}
                onMouseMove={handleDragMove}
                onMouseUp={handleDragEnd}
                onMouseLeave={handleDragEnd}
                onTouchStart={handleDragStart}
                onTouchMove={handleDragMove}
                onTouchEnd={handleDragEnd}
              >
                {/* Controls that float above the image */}
                <div
                  className={`absolute top-4 right-4 z-20 transition-opacity duration-300 ${
                    controlsVisible ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      closeModal();
                    }}
                    className="p-3 rounded-full bg-gray-900/70 hover:bg-gray-800 text-white transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white"
                    aria-label="Close fullscreen view"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Zoom controls */}
                <div
                  className={`absolute top-4 left-4 flex space-x-3 z-20 transition-opacity duration-300 ${
                    controlsVisible ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      zoomIn();
                    }}
                    className={`p-3 rounded-full bg-gray-900/70 hover:bg-gray-800 text-white transition-all duration-300 ${
                      zoomLevel >= 3
                        ? "opacity-50 cursor-not-allowed"
                        : "hover:scale-110"
                    } focus:outline-none focus:ring-2 focus:ring-white`}
                    aria-label="Zoom in"
                    disabled={zoomLevel >= 3}
                  >
                    <ZoomIn size={24} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      zoomOut();
                    }}
                    className={`p-3 rounded-full bg-gray-900/70 hover:bg-gray-800 text-white transition-all duration-300 ${
                      zoomLevel <= 1
                        ? "opacity-50 cursor-not-allowed"
                        : "hover:scale-110"
                    } focus:outline-none focus:ring-2 focus:ring-white`}
                    aria-label="Zoom out"
                    disabled={zoomLevel <= 1}
                  >
                    <ZoomOut size={24} />
                  </button>
                </div>

                {/* Navigation controls that appear only when not zoomed */}
                {!isZoomed && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        prevModalImage();
                      }}
                      className={`absolute left-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full 
                        bg-gray-900/70 hover:bg-gray-800 text-white transition-all duration-300 
                        hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white
                        ${controlsVisible ? "opacity-100" : "opacity-0"}`}
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={28} />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        nextModalImage();
                      }}
                      className={`absolute right-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full 
                        bg-gray-900/70 hover:bg-gray-800 text-white transition-all duration-300 
                        hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white
                        ${controlsVisible ? "opacity-100" : "opacity-0"}`}
                      aria-label="Next image"
                    >
                      <ChevronRight size={28} />
                    </button>
                  </>
                )}

                {/* The image itself with optimized loading */}
                <div className="relative">
                  <img
                    ref={imageRef}
                    src={images[modalImageIndex]}
                    alt={`Gallery image ${modalImageIndex + 1}`}
                    className="max-h-[75vh] max-w-full object-contain transition-transform duration-300 rounded-lg shadow-xl"
                    style={{
                      transform: `scale(${zoomLevel}) translate(${imagePosition.x}px, ${imagePosition.y}px)`,
                      pointerEvents: isZoomed ? "auto" : "none",
                    }}
                  />
                </div>

                {/* Image counter */}
                <div
                  className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 
                    bg-black bg-opacity-70 px-4 py-2 rounded-full text-white text-sm
                    transition-all duration-300 ${
                      controlsVisible ? "opacity-100" : "opacity-0"
                    }`}
                >
                  <span className="font-medium">
                    {modalImageIndex + 1} / {images.length}
                  </span>
                  {isZoomed && (
                    <span className="ml-2 text-amber-400">({zoomLevel}x)</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
