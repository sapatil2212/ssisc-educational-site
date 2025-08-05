import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
  FaPinterest,
  FaTwitter,
} from "react-icons/fa";
import { FaHeart, FaPhone } from "react-icons/fa";
import FooterBg from "../assets/footerbg.png";
import FooterLogo from "../assets/email-logo.png";
import { BiSolidPhoneCall } from "react-icons/bi";
import { Link } from "react-router-dom";
import curriculumPDF from "../../src/assets/Brochure_2.pdf";
import { FaGoogle } from "react-icons/fa";

const Footer = () => {
  const handleDownload = (e) => {
    if (!curriculumPDF) {
      e.preventDefault();
      alert("The curriculum PDF is not available at the moment.");
    }
  };

  return (
    <footer
      className="footer bg-cover bg-center shadow font-inter"
      style={{ backgroundImage: `url(${FooterBg})` }}
    >
      {/* Footer Top */}
      <div className="footer-top py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top grid with logo, quick links, important links, and phone numbers */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
            {/* Footer Brand */}
            <div className="footer-brand">
              <Link
                to="/"
                className="logo flex justify-center md:justify-start"
              >
                <img
                  src={FooterLogo}
                  alt="Shri Sai Institute logo"
                  className="w-50 h-20"
                />
              </Link>

              <ul className="social-list flex space-x-3 mt-4 justify-center md:justify-start">
                <li>
                  <a
                    href="https://www.facebook.com/shrisaiinstituteofscience"
                    className="social-link text-gray-300 hover:text-darkPink"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaFacebook size={15} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/ssisc_rahuri"
                    className="social-link text-gray-300 hover:text-darkPink"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaInstagram size={15} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@ssisc_rahuri"
                    className="social-link text-gray-300 hover:text-darkPink"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaYoutube size={15} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/shri-sai-institute-of-science-rahuri-707613360/"
                    className="social-link text-gray-300 hover:text-darkPink"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaLinkedin size={15} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.pinterest.com/shrisaiinstituteofscience"
                    className="social-link text-gray-300 hover:text-darkPink"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaPinterest size={15} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/ssisc_rahuri"
                    className="social-link text-gray-300 hover:text-darkPink"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaTwitter size={15} />
                  </a>
                </li>
              </ul>
            </div>
            

            {/* Quick Links */}
            <div className="footer-list col-span-1 md:col-span-1">
              <p className="footer-list-title text-lg font-semibold text-white mb-4">
                Quick Links
              </p>
              <ul>
                <li>
                  <Link
                    to="/"
                    className="footer-link text-gray-300 hover:text-darkPink text-sm sm:text-base"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="footer-link text-gray-300 hover:text-darkPink text-sm sm:text-base"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="footer-link text-gray-300 hover:text-darkPink text-sm sm:text-base"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Important Links */}
            <div className="footer-list col-span-1 md:col-span-1">
              <p className="footer-list-title text-lg font-semibold text-white mb-4">
                Important Links
              </p>
              <ul>
                <li>
                  <a
                    href={curriculumPDF}
                    download="SSISC_BROCHURE.pdf"
                    onClick={handleDownload}
                    className="footer-link text-gray-300 hover:text-darkPink text-sm sm:text-base"
                  >
                    Brochure
                  </a>
                </li>
                <li>
                  <Link
                    to="/gallery"
                    className="footer-link text-gray-300 hover:text-darkPink text-sm sm:text-base"
                  >
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link
                    to="/results"
                    className="footer-link text-gray-300 hover:text-darkPink text-sm sm:text-base"
                  >
                    Results
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Phone Numbers */}
            <div className="footer-list font-inter">
              <p className="footer-list-title text-lg font-semibold text-white mb-4">
                Contact Us
              </p>

              <div className="wrapper mt-2 flex flex-col items-center md:items-start">
                <a
                  href="tel:+919890591942"
                  className="footer-link text-gray-300 hover:text-darkPink font-bold text-sm sm:text-base flex items-center justify-center md:justify-start gap-2 font-inter"
                >
                  <BiSolidPhoneCall />
                  +91 98905 91942
                </a>
                <a
                  href="tel:+919422727544"
                  className="footer-link text-gray-300 hover:text-darkPink font-bold text-sm sm:text-base flex items-center justify-center md:justify-start gap-2 font-inter mt-1"
                >
                  <BiSolidPhoneCall />
                  +91 94227 27544
                </a>
                <a
                  href="tel:+917972959118"
                  className="footer-link text-gray-300 hover:text-darkPink font-bold text-sm sm:text-base flex items-center justify-center md:justify-start gap-2 font-inter mt-1"
                >
                  <BiSolidPhoneCall />
                  +91 79729 59118
                </a>
              </div>
            </div>
          </div>

          {/* Faint white line above addresses */}
          <div className="border-t border-gray-600 my-8 opacity-30"></div>

          {/* New row for addresses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center ">
            {/* Address 1 */}
            <div className="footer-address flex flex-col items-center">
              <a
                href="https://maps.app.goo.gl/example1"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link text-gray-300 hover:text-darkPink text-xs flex items-start justify-center gap-2"
              >
                <span className="text-center">
                  <strong className="text-sm">
                    Shri Sai Institute Of Science Rahuri:
                  </strong>
                  <br />
                  <span className="text-xs">
                    In front of Dr. Bhalgat Hospital, Swastik Chowk, Dhanaya
                    Bazaar Road, Rahuri, Dist. Ahilyanagar, Maharashtra 413705
                  </span>
                </span>
              </a>
              <div className="flex flex-row space-x-2 mt-3">
                <a
                  href="tel:+919890591942"
                  className="bg-darkPink hover:bg-red-700 text-white px-3 py-1 rounded-full text-xs flex items-center transition-colors duration-300"
                >
                  <BiSolidPhoneCall className="mr-1" /> +91 98905 91942
                </a>
                <a
                  href="https://g.page/r/CY1RKUqVisY1EBM/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-darkPink hover:bg-red-700 text-white px-3 py-1 rounded-full text-xs flex items-center transition-colors duration-300"
                >
                  <FaGoogle className="mr-1" /> Rate us on Google
                </a>
              </div>
            </div>

            {/* Vertical divider for medium and up screens */}
            <div className="hidden md:block border-l border-gray-600 opacity-30 absolute left-1/2 h-20"></div>

            {/* Horizontal divider for small screens */}
            <div className="border-t border-gray-600 my-4 opacity-30 md:hidden"></div>

            {/* Address 2 */}
            <div className="footer-address flex flex-col items-center">
              <a
                href="https://maps.app.goo.gl/example2"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link text-gray-300 hover:text-darkPink text-xs flex items-start justify-center gap-2"
              >
                <span className="text-center">
                  <strong className="text-sm">
                    Sai Samarth Coaching Classes, Ahilya Nagar:
                  </strong>
                  <br />
                  <span className="text-xs">
                    Plot no.116, A-1, Premdan Hudco, Rasane Nagar, road, Savedi,
                    Ahilya Nagar, Maharashtra 41400
                  </span>
                </span>
              </a>
              <div className="flex flex-row space-x-2 mt-3">
                <a
                  href="tel:+919422727544"
                  className="bg-darkPink hover:bg-red-700 text-white px-3 py-1 rounded-full text-xs flex items-center transition-colors duration-300"
                >
                  <BiSolidPhoneCall className="mr-1" /> +91 94227 27544
                </a>
                <a
                  href="https://g.page/r/Ca6T2QqC9KWYEBM/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-darkPink hover:bg-red-700 text-white px-3 py-1 rounded-full text-xs flex items-center transition-colors duration-300"
                >
                  <FaGoogle className="mr-1" /> Rate us on Google
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom bg-brown font-inter bg-black">
        <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] text-white space-y-4 sm:space-y-0 text-center p-3 px-10 pb-3">
          <span>
            Copyright © 2025,{" "}
            <Link to="/" className="hover:underline">
              Shri Sai Institute of Science. All Rights Reserved.
            </Link>
          </span>
          <span className="flex items-center whitespace-nowrap">
            Made with <FaHeart className="text-red-600 mx-1 inline-flex" /> by{" "}
            <a
              href="https://www.digiworldinfotech.in/"
              className="text-white hover:underline ml-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              Digiworld Infotech
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
