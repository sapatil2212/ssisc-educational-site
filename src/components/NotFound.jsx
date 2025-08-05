import React from "react";
import { Link } from "react-router-dom";
import notFoundImage from "../assets/404.png";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center font-inter ">
      <img src={notFoundImage} alt="Page Not Found" className="w-96" />
      <h1 className="text-3xl font-bold text-gray-800 mt-10">
        <span className="text-red-600">Oops!</span> Page Not Found
      </h1>
      <p className="text-gray-600 mt-2">
        The page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
