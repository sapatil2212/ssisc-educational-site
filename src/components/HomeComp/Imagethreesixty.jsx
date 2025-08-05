import React, { useState } from "react";

const Imagethreesixty = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOverlayVisible, setIsOverlayVisible] = useState(true);

  const openModal = () => {
    setIsOverlayVisible(false);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setIsOverlayVisible(true);
  };

  return (
    <>
      <hr className="my-6 border-gray-150 sm:mx-20 lg:my-8" />
      <div className="bg-white ">
        <div className="max-w-5xl px-10 xl:px-0 py-10 pt-5 lg:pt-0 pb-0 lg:pb-10 mx-auto flex flex-col justify-end h-full">
          <div className="text-center mb-8 mt-auto">
            <h1 className="text-3xl sm:text-xl  md:text-2xl  lg:text-3xl  font-bold tracking-tight text-gray-800  font-inter">
              Virtual Tour of our classroom with 360°
            </h1>
          </div>

          {/* Centered 360° View with Overlay */}
          <div className="relative flex justify-center">
            <iframe
              src="https://www.google.com/maps/embed?pb=!4v1741353093783!6m8!1m7!1sCAoSLEFGMVFpcFBlWDBIdEtiRmJ3NTZWWFFwUnhqRTVXUFJzWTNSSVZBQzF4X0hx!2m2!1d18.59797931706503!2d73.75890101996077!3f145.194308384463!4f-9.024585424670832!5f0.7820865974627469"
              className="w-full h-[450px] rounded-lg"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="360-degree view of Shree Balaji Lawns & Resort"
            ></iframe>

            {/* Overlay Text */}
            {isOverlayVisible && (
              <div
                onClick={openModal}
                className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-60 text-white text-xl font-semibold cursor-pointer rounded-lg font-cinzel"
              >
                View in 360°
              </div>
            )}
          </div>
        </div>
      </div>
      <hr className="my-6 border-gray-150 sm:mx-20 lg:my-8" />
      {/* Modal for Enlarged 360° View */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80"
          role="dialog"
          aria-labelledby="modal-title"
          aria-hidden={!isModalOpen}
        >
          <div className="relative bg-white p-1 rounded-md max-w-3xl mx-auto">
            {/* Close Button */}
            <div className="absolute top-0 right-0 p-4">
              <button
                className="text-white text-xl"
                onClick={closeModal}
                aria-label="Close modal"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6"
                >
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <iframe
              src="https://www.google.com/maps/embed?pb=!4v1741353093783!6m8!1m7!1sCAoSLEFGMVFpcFBlWDBIdEtiRmJ3NTZWWFFwUnhqRTVXUFJzWTNSSVZBQzF4X0hx!2m2!1d18.59797931706503!2d73.75890101996077!3f145.194308384463!4f-9.024585424670832!5f0.7820865974627469"
              className="w-[400px] lg:w-[700px] h-[350px] lg:h-[600px] rounded-lg"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Enlarged 360-degree view of Shree Balaji Lawns & Resort"
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
};

export default Imagethreesixty;
