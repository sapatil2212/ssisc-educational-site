import React from "react";
// Import all student images
import Krishna from "../../assets/results/jee/Krishna-Sinnarakar.png";
import Suraj from "../../assets/results/jee/Suraj-Gosavi.png";
import Aditya from "../../assets/results/jee/Aditya-Thube.png";
import Ashish from "../../assets/results/jee/Ashish-Mungse.png";
import Shweta from "../../assets/results/jee/Shweta-Khomane.png";
import Prithviraj from "../../assets/results/jee/Prithviraj-Pawar.png";
import Kalpana from "../../assets/results/jee/Kalpana-Thite.png";
import Ranjeet from "../../assets/results/jee/Ranjeet-Khedkar.png";
import Kaustubh from "../../assets/results/jee/Kaustubh-Desale.png";
import Pratik from "../../assets/results/jee/Pratik-Barve.png";
import Priti from "../../assets/results/jee/Priti-Kusalakar.png";
import Sumit from "../../assets/results/jee/Sumit-Chavan.png";
import Rohit from "../../assets/results/jee/Rohit-Jadhav.png";
import Hemant from "../../assets/results/jee/Hemant-Bhigarde.png";
import Neha from "../../assets/results/jee/Neha-Sonawane.png";
import SnehalS from "../../assets/results/jee/Snehal-Sanluke.png";
import Jayashree from "../../assets/results/jee/Jayashree-Dhanwade.png";
import Uttam from "../../assets/results/jee/Uttam-Dhande.png";
import Darshan from "../../assets/results/jee/Darshan-Chavan.png";
import Akshay from "../../assets/results/jee/Akshay-Jadhav.png";
import Prashant from "../../assets/results/jee/Prashant-Raykar.png";
import Jyoti from "../../assets/results/jee/Jyoti-Sonawane.png";
import SnehalSh from "../../assets/results/jee/Snehal-Shitole.png";
import Mahesh from "../../assets/results/jee/Mahesh-Bandawane.png";
import Vishal from "../../assets/results/jee/Vishal-Shitole.png";
import Dipali from "../../assets/results/jee/Dipali-Borkar.png";
import Priyanka from "../../assets/results/jee/Priyanka-Darekar.png";
import Poonam from "../../assets/results/jee/Poonam-Kudale.png";
import Vishwajeet from "../../assets/results/jee/Vishwajeet-Shide.png";
import Amol from "../../assets/results/jee/Amol-Dhawal.png";
import Pooja from "../../assets/results/jee/Pooja-Kachare.png";
import Babasaheb from "../../assets/results/jee/Babasaheb-Labade.png";
import Gaurav from "../../assets/results/jee/Gaurav-Kendale.png";
import AniketK from "../../assets/results/jee/Aniket-Kale.png";
import Rishikesh from "../../assets/results/jee/Rishikesh-Chandkar.png";
import AniketS from "../../assets/results/jee/Aniket-Shinde.png";
import DefaultImage from "../../assets/results/jee/default.png";

const students = [
  {
    id: 1,
    name: "कृष्णा सिन्नरकर",
    image: Krishna,
    description: "IIT Chennai",
  },
  {
    id: 2,
    name: "सुरज गोसावी",
    image: Suraj,
    description: "COEP Pune",
  },
  {
    id: 3,
    name: "आदित्य ठुबे",
    image: Aditya,
    description: "COEP Pune",
  },
  {
    id: 4,
    name: "आशिष मुंगसे",
    image: Ashish,
    description: "COEP Pune",
  },
  {
    id: 5,
    name: "श्वेता खोमणे",
    image: Shweta,
    description: "COEP Pune",
  },
  {
    id: 6,
    name: "पृथ्वीराज पवार",
    image: Prithviraj,
    description: "COEP Pune",
  },
  {
    id: 7,
    name: "कल्पना थिटे",
    image: Kalpana,
    description: "COEP Pune",
  },
  {
    id: 8,
    name: "रणजीत खेडकर",
    image: Ranjeet,
    description: "COEP Pune",
  },
  {
    id: 9,
    name: "कौस्तुभ देसले",
    image: Kaustubh,
    description: "Mech. Engg. MIT Pune",
  },
  {
    id: 10,
    name: "प्रतिक बारवे",
    image: Pratik,
    description: "Mech. Engg., Walchand, Sangali",
  },
  {
    id: 11,
    name: "प्रिती कुसळकर",
    image: Priti,
    description: "Mech. Engg., Walchand, Sangali",
  },
  {
    id: 12,
    name: "सुमित चव्हाण",
    image: Sumit,
    description: "Mech. Engg., Walchand, Sangali",
  },
  {
    id: 13,
    name: "रोहित जाधव",
    image: Rohit,
    description: "Mech. Engg., Walchand, Sangali",
  },
  {
    id: 14,
    name: "हेमंत भिगारदे",
    image: Hemant,
    description: "Mech. Engg., Walchand Sangali",
  },
  {
    id: 15,
    name: "नेहा सोनवणे",
    image: Neha,
    description: "Mech. Engg., Walchand Sangali",
  },
  {
    id: 16,
    name: "स्नेहल सांळुके",
    image: SnehalS,
    description: "COMP., Govt. C. Nagar",
  },
  {
    id: 17,
    name: "जयश्री धनवडे",
    image: Jayashree,
    description: "BATU, Govt. Lonere",
  },
  {
    id: 18,
    name: "उत्तम धांडे",
    image: Uttam,
    description: "Mech., PVG, Pune",
  },
  {
    id: 19,
    name: "दर्शन चव्हाण",
    image: Darshan,
    description: "Mech., Govt. Pune",
  },
  {
    id: 20,
    name: "अक्षय जाधव",
    image: Akshay,
    description: "Comp., Govt. Pune",
  },
  {
    id: 21,
    name: "प्रशांत रायकर",
    image: Prashant,
    description: "Civil, Govt. Pune",
  },
  {
    id: 22,
    name: "ज्योती सोनवणे",
    image: Jyoti,
    description: "Mech., Com. Pune",
  },
  {
    id: 23,
    name: "स्नेहल शितोले",
    image: SnehalSh,
    description: "IT, Com. Pune",
  },
  {
    id: 24,
    name: "महेश बंदावणे",
    image: Mahesh,
    description: "Mech., MIT Pune",
  },
  {
    id: 25,
    name: "विशाल शितोले",
    image: Vishal,
    description: "Mech., Sihgadh Pune",
  },
  {
    id: 26,
    name: "दिपाली बोरकर",
    image: Dipali,
    description: "Mech., Sihgadh Pune",
  },
  {
    id: 27,
    name: "प्रियंका दरेकर",
    image: Priyanka,
    description: "Comp., Sihgadh Pune",
  },
  {
    id: 28,
    name: "पूनम कुदळे",
    image: Poonam,
    description: "Mech., Sihgadh Pune",
  },
  {
    id: 29,
    name: "विश्वजीत शिदे",
    image: Vishwajeet,
    description: "Mech., Sihgadh Pune",
  },
  {
    id: 30,
    name: "अमोल ढवाळ",
    image: Amol,
    description: "Mech., Sihgadh Pune",
  },
  {
    id: 31,
    name: "पुजा कचरे",
    image: Pooja,
    description: "Civil, Sihgadh Pune",
  },
  {
    id: 32,
    name: "बाबासाहेब लबडे",
    image: Babasaheb,
    description: "IT, Sihgadh Pune",
  },
  {
    id: 33,
    name: "गौरव केंदळे",
    image: Gaurav,
    description: "Mech., Sihgadh Pune",
  },
  {
    id: 34,
    name: "अनिकेत काळे",
    image: AniketK,
    description: "PICT (IT), Pune",
  },
  {
    id: 35,
    name: "ऋषिकेश चांदकर",
    image: Rishikesh,
    description: "E&TC, SGGS Nanded",
  },
  {
    id: 36,
    name: "अनिकेत शिंदे",
    image: AniketS,
    description: "E&TC, SGGS Nanded",
  },
];

const Neet = () => {
  return (
    <div className="py-8 font-['Inter'] mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-[120px] sm:pt-[130px] md:pt-[180px] lg:pt-[180px]">
      <div className="text-center mb-12">
        <h1 className="text-[25px] sm:text-[30px] md:text-[36px] lg:text-4xl font-bold text-darkPink mb-2">
          JEE/MHT-CET
        </h1>
        <p className="text-sm sm:text-xl text-gray-600 max-w-3xl mx-auto font-poppins font-semibold">
          मध्ये उल्लेखनीय यश मिळवून महाराष्ट्रातील नामांकित अभियांत्रिकी
          महाविद्यालयांमध्ये यशस्वी प्रवेश मिळवलेले आमचे विद्यार्थी.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 font-poppins">
        {students.map((student) => (
          <div
            key={student.id}
            className="bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-darkPink/20"
          >
            <div className="p-4 flex justify-center">
              <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white shadow-md">
                <img
                  src={student.image}
                  alt={student.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = DefaultImage;
                  }}
                />
              </div>
            </div>

            <div className="p-4 text-center flex-grow">
              <h3 className="text-sm sm:text-base md:text-lg font-semibold text-darkPink mb-1">
                {student.name}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                {student.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Neet;
