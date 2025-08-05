import React, { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import LogoIcon from "../assets/logo.png";
import AlertBanner from "./HomeComp/AlertBanner";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isResultsOpen, setIsResultsOpen] = useState(false);
  const [dropdownHeight, setDropdownHeight] = useState(0);
  const [resultsDropdownHeight, setResultsDropdownHeight] = useState(0);
  const dropdownRef = useRef(null);
  const resultsDropdownRef = useRef(null);
  const dropdownTimerRef = useRef(null);
  const resultsTimerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
    setIsCoursesOpen(false);
    setIsResultsOpen(false);
  }, [location.pathname]);

  // Handle dropdown height animations for desktop courses dropdown
  useEffect(() => {
    if (isCoursesOpen && dropdownRef.current) {
      setDropdownHeight(dropdownRef.current.scrollHeight);
    } else {
      setDropdownHeight(0);
    }
  }, [isCoursesOpen]);

  // Handle dropdown height animations for desktop results dropdown
  useEffect(() => {
    if (isResultsOpen && resultsDropdownRef.current) {
      setResultsDropdownHeight(resultsDropdownRef.current.scrollHeight);
    } else {
      setResultsDropdownHeight(0);
    }
  }, [isResultsOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Desktop dropdown hover handling with delay
  const handleCoursesMouseEnter = () => {
    if (dropdownTimerRef.current) {
      clearTimeout(dropdownTimerRef.current);
      dropdownTimerRef.current = null;
    }
    setIsCoursesOpen(true);
  };

  const handleCoursesMouseLeave = () => {
    dropdownTimerRef.current = setTimeout(() => {
      setIsCoursesOpen(false);
    }, 200); // Slightly increased for better UX
  };

  const handleResultsMouseEnter = () => {
    if (resultsTimerRef.current) {
      clearTimeout(resultsTimerRef.current);
      resultsTimerRef.current = null;
    }
    setIsResultsOpen(true);
  };

  const handleResultsMouseLeave = () => {
    resultsTimerRef.current = setTimeout(() => {
      setIsResultsOpen(false);
    }, 200); // Slightly increased for better UX
  };

  const toggleCourses = () => setIsCoursesOpen(!isCoursesOpen);
  const toggleResults = () => setIsResultsOpen(!isResultsOpen);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className="fixed left-0 right-0 z-50 w-full font-inter">
        <AlertBanner />
        <nav className="relative w-full mx-auto">
          <div className="relative flex items-center z-30 border border-gray-100 justify-between bg-white/90 backdrop-blur-lg px-4 md:px-8 lg:px-12 py-3 shadow-md">
            {/* Logo Section */}
            <div className="flex items-center gap-2">
              <Link to="/">
                <img
                  src={LogoIcon}
                  alt="Logo"
                  className="w-auto h-10 md:h-[5rem] cursor-pointer transition-transform duration-300 hover:scale-105"
                />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                type="button"
                onClick={toggleMenu}
                className="inline-flex items-center justify-center size-10 text-sm font-semibold rounded-lg border border-neutral-200 text-gray-500 hover:bg-neutral-100 focus:outline-none transition-colors duration-200 active:bg-neutral-200"
                aria-expanded={isMenuOpen}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <X className="size-5" />
                ) : (
                  <Menu className="size-5" />
                )}
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex md:items-center md:gap-x-1 ms-auto font-inter">
              {/* Menu Items */}
              <Link
                to="/"
                className={`text-sm text-gray-600 hover:text-darkPink px-3 py-2 transition-all duration-200 rounded-lg ${
                  isActive("/")
                    ? "text-darkPink font-semibold bg-[#e83d84]/10"
                    : "hover:bg-[#e83d84]/5"
                }`}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`text-sm text-gray-600 hover:text-[#e83d84] px-3 py-2 transition-all duration-200 rounded-lg ${
                  isActive("/about")
                    ? "text-[#e83d84] font-semibold bg-[#e83d84]/10"
                    : "hover:bg-[#e83d84]/5"
                }`}
              >
                About us
              </Link>

              {/* Courses Dropdown */}
              <div
                className="relative"
                onMouseEnter={handleCoursesMouseEnter}
                onMouseLeave={handleCoursesMouseLeave}
              >
                <button
                  className={`flex items-center text-sm text-gray-600 hover:text-[#e83d84] px-3 py-2 transition-all duration-200 rounded-lg ${
                    isActive("/courses") ||
                    location.pathname.includes("/a1") ||
                    location.pathname.includes("/a2") ||
                    location.pathname.includes("/b1") ||
                    location.pathname.includes("/b2") ||
                    location.pathname.includes("/foundationCourse") ||
                    location.pathname.includes("/integratedBatch")
                      ? "text-[#e83d84] font-semibold bg-[#e83d84]/10"
                      : "hover:bg-[#e83d84]/5"
                  }`}
                  onClick={toggleCourses}
                  aria-expanded={isCoursesOpen}
                >
                  Courses{" "}
                  <ChevronDown
                    className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                      isCoursesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Dropdown Menu with smooth animation */}
                <div
                  ref={dropdownRef}
                  className={`absolute top-full left-0 mt-1 w-[250px] bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden transition-all duration-300 ease-in-out`}
                  style={{
                    maxHeight: `${dropdownHeight}px`,
                    opacity: isCoursesOpen ? 1 : 0,
                    visibility: dropdownHeight === 0 ? "hidden" : "visible",
                    transform: `translateY(${isCoursesOpen ? "0" : "-8px"})`,
                  }}
                >
                  <Link
                    to="/foundationCourse"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#e83d84]/10 hover:text-[#e83d84] border-b border-gray-100 transition-colors duration-200"
                  >
                    Foundation Course{" "}
                    <span className="text-xs text-gray-500">(8th to 10th)</span>
                  </Link>
                  <Link
                    to="/a1"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#e83d84]/10 hover:text-[#e83d84] border-b border-gray-100 transition-colors duration-200"
                  >
                    11th & 12th Science{" "}
                    <span className="text-xs text-gray-500">
                      (Transition Batch)
                    </span>
                  </Link>
                  <Link
                    to="/integratedBatch"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#e83d84]/10 hover:text-[#e83d84] border-b border-gray-100 transition-colors duration-200"
                  >
                    11th & 12th Science{" "}
                    <span className="text-xs text-gray-500">
                      (PCMB- Integrated Program)
                    </span>
                  </Link>
                  <Link
                    to="/a2"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#e83d84]/10 hover:text-[#e83d84] border-b border-gray-100 transition-colors duration-200"
                  >
                    12th Science{" "}
                    <span className="text-xs text-gray-500">Crash Course</span>
                  </Link>
                  <Link
                    to="/b1"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#e83d84]/10 hover:text-[#e83d84] border-b border-gray-100 transition-colors duration-200"
                  >
                    NEET Batch{" "}
                    <span className="text-xs text-gray-500">
                      (Medical Entrance)
                    </span>
                  </Link>
                  <Link
                    to="/b2_1"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#e83d84]/10 hover:text-[#e83d84] border-b border-gray-100 transition-colors duration-200"
                  >
                    JEE (Main) / MHT-CET{" "}
                    <span className="text-xs text-gray-500">
                      Engineering Batch
                    </span>
                  </Link>
                  <Link
                    to="/b2_2"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#e83d84]/10 hover:text-[#e83d84] transition-colors duration-200"
                  >
                    MHT-CET{" "}
                    <span className="text-xs text-gray-500">
                      (Pharmacy & Agriculture Entrance)
                    </span>
                  </Link>
                </div>
              </div>

              {/* Results Dropdown */}
              <div
                className="relative"
                onMouseEnter={handleResultsMouseEnter}
                onMouseLeave={handleResultsMouseLeave}
              >
                <button
                  className={`flex items-center text-sm text-gray-600 hover:text-[#e83d84] px-3 py-2 transition-all duration-200 rounded-lg ${
                    isActive("/results") ||
                    location.pathname.includes("/jee") ||
                    location.pathname.includes("/neet")
                      ? "text-[#e83d84] font-semibold bg-[#e83d84]/10"
                      : "hover:bg-[#e83d84]/5"
                  }`}
                  onClick={toggleResults}
                  aria-expanded={isResultsOpen}
                >
                  Results{" "}
                  <ChevronDown
                    className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                      isResultsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Results Dropdown Menu */}
                <div
                  ref={resultsDropdownRef}
                  className={`absolute top-full left-0 mt-1 w-[200px] bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden transition-all duration-300 ease-in-out`}
                  style={{
                    maxHeight: `${resultsDropdownHeight}px`,
                    opacity: isResultsOpen ? 1 : 0,
                    visibility:
                      resultsDropdownHeight === 0 ? "hidden" : "visible",
                    transform: `translateY(${isResultsOpen ? "0" : "-8px"})`,
                  }}
                >
                  <Link
                    to="/jee"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#e83d84]/10 hover:text-[#e83d84] border-b border-gray-100 transition-colors duration-200"
                  >
                    JEE/MHT-CET Results
                  </Link>
                  <Link
                    to="/neet"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#e83d84]/10 hover:text-[#e83d84] transition-colors duration-200"
                  >
                    NEET Results
                  </Link>
                </div>
              </div>

              {/* Added new Moments of Pride menu item */}
              <Link
                to="/facilitation"
                className={`text-sm text-gray-600 hover:text-[#e83d84] px-3 py-2 transition-all duration-200 rounded-lg ${
                  isActive("/facilitation")
                    ? "text-[#e83d84] font-semibold bg-[#e83d84]/10"
                    : "hover:bg-[#e83d84]/5"
                }`}
              >
                Moments of Pride
              </Link>

              <Link
                to="/gallery"
                className={`text-sm text-gray-600 hover:text-[#e83d84] px-3 py-2 transition-all duration-200 rounded-lg ${
                  isActive("/gallery")
                    ? "text-[#e83d84] font-semibold bg-[#e83d84]/10"
                    : "hover:bg-[#e83d84]/5"
                }`}
              >
                Gallery
              </Link>

              <Link
                to="/contact"
                className={`text-sm text-gray-600 hover:text-[#e83d84] px-3 py-2 transition-all duration-200 rounded-lg ${
                  isActive("/contact")
                    ? "text-[#e83d84] font-semibold bg-[#e83d84]/10"
                    : "hover:bg-[#e83d84]/5"
                }`}
              >
                Contact
              </Link>

              <div className="h-6 border-l border-gray-300 mx-3"></div>

              <div className="flex items-center justify-center gap-x-3">
                <Link
                  to="/contact"
                  className="text-sm font-semibold hover:text-[#d13575] transition-all duration-200 border border-[#e83d84] hover:border-[#d13575] rounded-full p-2 text-[#e83d84] pl-3 pr-3 hover:bg-[#e83d84]/5"
                >
                  For Admission
                </Link>
                <a href="tel:+919890591942">
                  <button className="rounded-full bg-darkPink hover:bg-[#d13575] px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-105">
                    +91 98905 91942
                  </button>
                </a>
              </div>
            </div>

            {/* Mobile Navigation - UPDATED FOR ROUNDED CORNERS AND REDUCED TOP DISTANCE */}
            <div
              className={`md:hidden fixed top-[5rem] left-0 right-0 transition-all duration-300 ease-in-out ${
                isMenuOpen
                  ? "opacity-100 translate-y-0 visible"
                  : "opacity-0 -translate-y-4 invisible"
              }`}
            >
              <div className="bg-white/95 backdrop-blur-md border border-gray-200 rounded-xl shadow-lg divide-y divide-gray-300 mx-4">
                <div className="p-2">
                  <Link
                    to="/"
                    className={`block text-sm text-gray-900 hover:text-[#e83d84] px-4 py-2.5 rounded-lg transition-colors duration-200 ${
                      isActive("/")
                        ? "text-[#e83d84] font-semibold bg-[#e83d84]/10"
                        : "hover:bg-[#e83d84]/5"
                    }`}
                  >
                    Home
                  </Link>
                  <Link
                    to="/about"
                    className={`block text-sm text-gray-900 hover:text-[#e83d84] px-4 py-2.5 rounded-lg transition-colors duration-200 ${
                      isActive("/about")
                        ? "text-[#e83d84] font-semibold bg-[#e83d84]/10"
                        : "hover:bg-[#e83d84]/5"
                    }`}
                  >
                    About Us
                  </Link>

                  {/* Mobile Courses Dropdown */}
                  <div className="relative">
                    <button
                      className={`flex items-center justify-between w-full text-sm text-gray-900 hover:text-[#e83d84] px-4 py-2.5 rounded-lg transition-colors duration-200 ${
                        isActive("/courses") ||
                        location.pathname.includes("/a1") ||
                        location.pathname.includes("/a2") ||
                        location.pathname.includes("/b1") ||
                        location.pathname.includes("/b2") ||
                        location.pathname.includes("/foundationCourse") ||
                        location.pathname.includes("/integratedBatch")
                          ? "text-[#e83d84] font-semibold bg-[#e83d84]/10"
                          : "hover:bg-[#e83d84]/5"
                      }`}
                      onClick={toggleCourses}
                      aria-expanded={isCoursesOpen}
                    >
                      Courses{" "}
                      <ChevronDown
                        className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                          isCoursesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Mobile Dropdown Menu with animation */}
                    <div
                      className="overflow-hidden transition-all duration-300 ease-in-out"
                      style={{
                        maxHeight: isCoursesOpen ? "500px" : "0",
                        opacity: isCoursesOpen ? 1 : 0,
                      }}
                    >
                      <div className="border border-gray-100 rounded-lg m-2 bg-darkPink/5">
                        <Link
                          to="/foundationCourse"
                          className="block text-sm text-gray-700 hover:text-[#e83d84] px-4 py-2.5 border-b border-white pl-7 transition-colors duration-200"
                        >
                          Foundation Course{" "}
                          <span className="text-xs text-gray-500">
                            (8th to 10th)
                          </span>
                        </Link>
                        <Link
                          to="/a1"
                          className="block text-sm text-gray-700 hover:text-[#e83d84] px-4 py-2.5 border-b border-white pl-7 transition-colors duration-200"
                        >
                          11th & 12th Science{" "}
                          <span className="text-xs text-gray-500">
                            (Transition Batch)
                          </span>
                        </Link>
                        <Link
                          to="/integratedBatch"
                          className="block text-sm text-gray-700 hover:text-[#e83d84] px-4 py-2.5 border-b border-white pl-7 transition-colors duration-200"
                        >
                          11th & 12th Science{" "}
                          <span className="text-xs text-gray-500">
                            (PCMB- Integrated Program)
                          </span>
                        </Link>
                        <Link
                          to="/a2"
                          className="block text-sm text-gray-700 hover:text-[#e83d84] px-4 py-2.5 border-b border-white pl-7 transition-colors duration-200"
                        >
                          12th Science{" "}
                          <span className="text-xs text-gray-500">
                            Crash Course
                          </span>
                        </Link>
                        <Link
                          to="/b1"
                          className="block text-sm text-gray-700 hover:text-[#e83d84] px-4 py-2.5 border-b border-white pl-7 transition-colors duration-200"
                        >
                          NEET Batch{" "}
                          <span className="text-xs text-gray-500">
                            (Medical Entrance)
                          </span>
                        </Link>
                        <Link
                          to="/b2_1"
                          className="block text-sm text-gray-700 hover:text-[#e83d84] px-4 py-2.5 border-b border-white pl-7 transition-colors duration-200"
                        >
                          JEE (Main) / MHT-CET{" "}
                          <span className="text-xs text-gray-500">
                            Engineering Batch
                          </span>
                        </Link>
                        <Link
                          to="/b2_2"
                          className="block text-sm text-gray-700 hover:text-[#e83d84] px-4 py-2.5 pl-7 transition-colors duration-200"
                        >
                          MHT-CET{" "}
                          <span className="text-xs text-gray-500">
                            (Pharmacy & Agriculture Entrance)
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Results Dropdown */}
                  <div className="relative">
                    <button
                      className={`flex items-center justify-between w-full text-sm text-gray-900 hover:text-[#e83d84] px-4 py-2.5 rounded-lg transition-colors duration-200 ${
                        isActive("/results") ||
                        location.pathname.includes("/jee") ||
                        location.pathname.includes("/neet")
                          ? "text-[#e83d84] font-semibold bg-[#e83d84]/10"
                          : "hover:bg-[#e83d84]/5"
                      }`}
                      onClick={toggleResults}
                      aria-expanded={isResultsOpen}
                    >
                      Results{" "}
                      <ChevronDown
                        className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                          isResultsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Mobile Results Dropdown Menu */}
                    <div
                      className="overflow-hidden transition-all duration-300 ease-in-out"
                      style={{
                        maxHeight: isResultsOpen ? "500px" : "0",
                        opacity: isResultsOpen ? 1 : 0,
                      }}
                    >
                      <div className="border border-gray-100 rounded-lg m-2 bg-darkPink/5">
                        <Link
                          to="/jee"
                          className="block text-sm text-gray-700 hover:text-[#e83d84] px-4 py-2.5 border-b border-white pl-7 transition-colors duration-200"
                        >
                          JEE/MHT-CET Results
                        </Link>
                        <Link
                          to="/neet"
                          className="block text-sm text-gray-700 hover:text-[#e83d84] px-4 py-2.5 pl-7 transition-colors duration-200"
                        >
                          NEET Results
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Added new Moments of Pride menu item for mobile */}
                  <Link
                    to="/facilitation"
                    className={`block text-sm text-gray-900 hover:text-[#e83d84] px-4 py-2.5 rounded-lg transition-colors duration-200 ${
                      isActive("/facilitation")
                        ? "text-[#e83d84] font-semibold bg-[#e83d84]/10"
                        : "hover:bg-[#e83d84]/5"
                    }`}
                  >
                    Moments of Pride
                  </Link>

                  <Link
                    to="/gallery"
                    className={`block text-sm text-gray-900 hover:text-[#e83d84] px-4 py-2.5 rounded-lg transition-colors duration-200 ${
                      isActive("/gallery")
                        ? "text-[#e83d84] font-semibold bg-[#e83d84]/10"
                        : "hover:bg-[#e83d84]/5"
                    }`}
                  >
                    Gallery
                  </Link>

                  <Link
                    to="/contact"
                    className={`block text-sm text-gray-900 hover:text-[#e83d84] px-4 py-2.5 rounded-lg transition-colors duration-200 ${
                      isActive("/contact")
                        ? "text-[#e83d84] font-semibold bg-[#e83d84]/10"
                        : "hover:bg-[#e83d84]/5"
                    }`}
                  >
                    Contact
                  </Link>
                </div>
                <div className="p-3">
                  <div className="flex items-center justify-between space-x-4">
                    <Link
                      to="/contact"
                      className="flex-1 rounded-full bg-[#e83d84] hover:bg-[#d13575] px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 text-center"
                    >
                      For Admission Contact us now
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
      {/* Add overlay when mobile menu is open */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
          onClick={toggleMenu}
          aria-hidden="true"
        />
      )}
    </>
  );
};

export default Header;
