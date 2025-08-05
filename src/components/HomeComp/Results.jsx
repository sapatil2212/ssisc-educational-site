import React from "react";
import { ArrowRight } from "lucide-react";
import Result1 from "../../assets/students/1.png";
import Result2 from "../../assets/students/2.png";
import Result3 from "../../assets/students/3.png";
import Result4 from "../../assets/students/4.png";

const StudentImage = ({ image }) => {
  return (
    <div className="w-full aspect-square overflow-hidden rounded-lg">
      <img
        src={image}
        alt="Student success story"
        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
    </div>
  );
};

const LearningApproach = () => {
  const studentImages = [
    { id: 1, image: Result1 },
    { id: 2, image: Result2 },
    { id: 3, image: Result3 },
    { id: 4, image: Result4 },
  ];

  return (
    <div className="bg-white font-inter">
      <div className="py-2 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-[25px] sm:text-[30px] md:text-[36px] lg:text-4xl font-bold text-darkPink mb-2">
              Student Success Stories
            </h1>
            <p className="text-sm sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Real Students. Real Dreams. Real Achievements.
            </p>
          </div>
          {/* Images Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {studentImages.map((student) => (
              <StudentImage key={student.id} image={student.image} />
            ))}
          </div>

          {/* View More Section */}
          <div className="pt-6 pb-6 border-t border-gray-200 ">
            <div className="flex justify-center">
              <a
                href="/results"
                className="group flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
              >
                View more student stories
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningApproach;
