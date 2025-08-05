import React from "react";
import Abhijit from "../../assets/results/neet/abhijit.png";
import AkshayBudhvan from "../../assets/results/neet/akshay-budhvan.png";
import AltafRaje from "../../assets/results/neet/altaf-raje.png";
import AmrutaMande from "../../assets/results/neet/amruta-mande.png";
import AnitaKumavat from "../../assets/results/neet/anita-kumavat.png";
import ArchanaBansode from "../../assets/results/neet/archana-bansode.png";
import AtharvGhorpade from "../../assets/results/neet/atharv-ghorpade.png";
import BhavinChothani from "../../assets/results/neet/bhavin-chothani.png";
import BhushanBhal from "../../assets/results/neet/bhushan-bhal.png";
import ChetaliKalokhe from "../../assets/results/neet/chetali-kalokhe.png";
import DipikaMorale from "../../assets/results/neet/dipika-morale.png";
import GaikwadAnshula from "../../assets/results/neet/gaikwad-anshula.png";
import GaikwadRohan from "../../assets/results/neet/gaikwad-rohan.png";
import GauriRandive from "../../assets/results/neet/gauri-randive.png";
import HarshadaChinge from "../../assets/results/neet/harshada-chinge.png";
import HarshadaMehetre from "../../assets/results/neet/harshada-mehetre.png";
import JayNarang from "../../assets/results/neet/jay-narang.png";
import KadChaitanya from "../../assets/results/neet/kad-chaitanya.png";
import KunalJadhav from "../../assets/results/neet/kunal-jadhav.png";
import MahajanVibhuti from "../../assets/results/neet/mahajan-vibhuti.png";
import MangeshMore from "../../assets/results/neet/mangesh-more.png";
import MrunalKambale from "../../assets/results/neet/mrunal-kambale.png";
import PatareSejal from "../../assets/results/neet/patare sejal.png";
import PimparkarPranjali from "../../assets/results/neet/pimparkar-pranjali.png";
import PrasadLokhande from "../../assets/results/neet/prasad-lokhande.png";
import RushikeshDighe from "../../assets/results/neet/rushikesh-dighe.png";
import SagarJithe from "../../assets/results/neet/sagar-jithe.png";
import SagarSonkate from "../../assets/results/neet/sagar-sonkate.png";
import Shambala from "../../assets/results/neet/shambala.png";
import ShindeAbhishek from "../../assets/results/neet/shinde-abhishek.png";
import ShingadeRagini from "../../assets/results/neet/shingade-ragini.png";
import ShradhaLondhe from "../../assets/results/neet/shradha-londhe.png";
import ShreyaAaglave from "../../assets/results/neet/shreya-aaglave.png";
import Sidharth from "../../assets/results/neet/sidharth.png";
import SonaliPote from "../../assets/results/neet/sonali-pote.png";
import SumitShelke from "../../assets/results/neet/sumit-shelke.png";
import SupriyaSanap from "../../assets/results/neet/supriya-sanap.png";
import SushrushaPonde from "../../assets/results/neet/sushrusha-ponde.png";
import Sweety from "../../assets/results/neet/sweety.png";
import Tejaswini from "../../assets/results/neet/tejaswini.png";
import TejaswiniFadke from "../../assets/results/neet/tejaswini-fadke.png";
import VaishaliChowdhari from "../../assets/results/neet/vaishali-chowdhari.png";
import VinayChavan from "../../assets/results/neet/vinay-chavan.png";
import Yugandhara from "../../assets/results/neet/yugandhara.png";
import ShabnamPirjate from "../../assets/results/neet/shabnam-pirjate.png";

// Updated student data with corresponding images
const students = [
  {
    id: 1,
    name: "भूषण भळगट",
    image: BhushanBhal,
    description: "MBBS (GS Mumbai)",
  },
  {
    id: 2,
    name: "अभिजीत नालकर",
    image: Abhijit,
    description: "MBBS (GS Mumbai)",
  },
  {
    id: 3,
    name: "सिध्दार्थ वैरागर",
    image: Sidharth,
    description: "MBBS (GS Mumbai)",
  },
  {
    id: 4,
    name: "हर्षदा चिंधे",
    image: HarshadaChinge,
    description: "MBBS, Mumbai",
  },
  {
    id: 5,
    name: "सानप सुप्रिया",
    image: SupriyaSanap,
    description: "MBBS GMC, Mumbai",
  },
  {
    id: 6,
    name: "युगंधरा शिर्के",
    image: Yugandhara,
    description: "MBBS GMC, Mumbai",
  },
  {
    id: 7,
    name: "जाधव शामबाला",
    image: Shambala,
    description: "MBBS GMC, Mumbai",
  },
  {
    id: 8,
    name: "मोराळे दिपिका",
    image: DipikaMorale,
    description: "MBBS GMC, Mumbai",
  },
  {
    id: 9,
    name: "पटारे सेजल",
    image: PatareSejal,
    description: "MBBS BJ Medical College, Pune",
  },
  {
    id: 10,
    name: "पोटे सोनाली",
    image: SonaliPote,
    description: "MBBS BJ Medical College, Pune",
  },
  {
    id: 11,
    name: "चव्हाण विनय",
    image: VinayChavan,
    description: "MBBS BJ Medical College, Pune",
  },
  {
    id: 12,
    name: "चौधरी वैशाली",
    image: VaishaliChowdhari,
    description: "MBBS BJ Medical College, Pune",
  },
  {
    id: 13,
    name: "लोंढे श्रध्दा",
    image: ShradhaLondhe,
    description: "MBBS BJ Medical College, Pune",
  },
  {
    id: 14,
    name: "गायकवाड अन्शुला",
    image: GaikwadAnshula,
    description: "MBBS BJ Medical College, Pune",
  },
  {
    id: 15,
    name: "काळोखे चेताली",
    image: ChetaliKalokhe,
    description: "MBBS BJ Medical College, Pune",
  },
  {
    id: 16,
    name: "मांडे अमृता",
    image: AmrutaMande,
    description: "MBBS BJ Medical College, Pune",
  },
  {
    id: 17,
    name: "औटी स्विटी",
    image: Sweety,
    description: "MBBS BJ Medical College, Pune",
  },
  {
    id: 18,
    name: "सोनवणे तेजस्विनी",
    image: Tejaswini,
    description: "MBBS BJ Medical College, Pune",
  },
  {
    id: 19,
    name: "ऋषीकेश दिघे",
    image: RushikeshDighe,
    description: "MBBS BJ Medical College, Pune",
  },
  {
    id: 20,
    name: "श्रेया आगलावे",
    image: ShreyaAaglave,
    description: "MBBS BJ Medical College, Pune",
  },
  {
    id: 21,
    name: "पोंदे सुश्रुशा",
    image: SushrushaPonde,
    description: "MBBS JJ Medical College, Mumbai",
  },
  {
    id: 22,
    name: "अक्षय बुधवत",
    image: AkshayBudhvan,
    description: "MBBS Govt. Medical College, Miraj",
  },
  {
    id: 23,
    name: "कुणाल जाधव",
    image: KunalJadhav,
    description: "MBBS Govt. Medical College, Miraj",
  },
  {
    id: 24,
    name: "झिटे सागर",
    image: SagarJithe,
    description: "MBBS Govt. Medical College, Miraj",
  },
  {
    id: 25,
    name: "कुमावत अनिता",
    image: AnitaKumavat,
    description: "MBBS Govt. Medical College, Miraj",
  },
  {
    id: 26,
    name: "भावीन चोथानी",
    image: BhavinChothani,
    description: "MBBS Govt. Medical College, Miraj",
  },
  {
    id: 27,
    name: "मृणाल कांबळे",
    image: MrunalKambale,
    description: "MBBS GMC, Pune",
  },
  {
    id: 28,
    name: "गौरी रणदिवे",
    image: GauriRandive,
    description: "MBBS Govt. Medical College, Solapur",
  },
  {
    id: 29,
    name: "सुमीत शेळके",
    image: SumitShelke,
    description: "MBBS Govt. Medical College, Solapur",
  },
  {
    id: 30,
    name: "घोरपडे अथर्व",
    image: AtharvGhorpade,
    description: "MBBS Govt. Medical College, Solapur",
  },
  {
    id: 31,
    name: "मंगेश मोरे",
    image: MangeshMore,
    description: "MBBS Govt. Medical College, Solapur",
  },
  {
    id: 32,
    name: "कड चैतन्य",
    image: KadChaitanya,
    description: "MBBS Govt. Medical College, Solapur",
  },
  {
    id: 33,
    name: "प्रसाद लोखंडे",
    image: PrasadLokhande,
    description: "MBBS Govt. Medical College, Sindhudurga",
  },
  {
    id: 34,
    name: "मेहेत्रे हर्षदा",
    image: HarshadaMehetre,
    description: "MBBS RGMC, Thane",
  },
  {
    id: 35,
    name: "शिंगाडे रागिनी",
    image: ShingadeRagini,
    description: "MBBS SKY, Pune",
  },
  {
    id: 36,
    name: "पिपरकर प्रांजली",
    image: PimparkarPranjali,
    description: "MBBS SKY, Pune",
  },
  {
    id: 37,
    name: "अल्ताफ राजे",
    image: AltafRaje,
    description: "MBBS, Pune",
  },
  {
    id: 38,
    name: "शिदे अभिषेक",
    image: ShindeAbhishek,
    description: "MBBS, Pune",
  },
  {
    id: 39,
    name: "अर्चना बनसोडे",
    image: ArchanaBansode,
    description: "MBBS (MIMER), Pune",
  },
  {
    id: 40,
    name: "तेजस्विनी फाळके",
    image: TejaswiniFadke,
    description: "MBBS D.Y. Patil, Pune",
  },
  {
    id: 41,
    name: "गायकवाड रोहन",
    image: GaikwadRohan,
    description: "MBBS Kashibai Navale",
  },
  {
    id: 42,
    name: "जय नारंग",
    image: JayNarang,
    description: "MBBS Nayar MC, Mumbai",
  },
  {
    id: 43,
    name: "सागर सोनटके",
    image: SagarSonkate,
    description: "MBBS (MC), Mumbai",
  },
  {
    id: 44,
    name: "महाजन विभुती",
    image: MahajanVibhuti,
    description: "MBBS lesar, Bhopal",
  },
  {
    id: 45,
    name: "शबनम पिरजादे",
    image: ShabnamPirjate,
    description: "MBBS, Pune",
  },
];

const Neet = () => {
  return (
    <div className="py-8 font-['Inter'] mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-[120px] sm:pt-[130px] md:pt-[180px] lg:pt-[180px]">
      {/* Updated heading section */}
      <div className="text-center mb-12">
        <h1 className="text-[25px] sm:text-[30px] md:text-[36px] lg:text-4xl font-bold text-darkPink mb-2">
          NEET
        </h1>
        <p className="text-sm sm:text-xl text-gray-600 max-w-3xl mx-auto font-poppins font-semibold">
          NEET मध्ये यश मिळवून महाराष्ट्रातील नामवंत मेडिकल कॉलेजमध्ये प्रवेश
          मिळालेले आमचे गुणवंत विद्यार्थी
        </p>
      </div>
      {/* Grid container with adjusted spacing and sizing */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 font-poppins">
        {students.map((student) => (
          <div
            key={student.id}
            className="bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-darkPink/20"
          >
            {/* Circular image container */}
            <div className="p-4 flex justify-center">
              <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white shadow-md">
                <img
                  src={student.image}
                  alt={student.name}
                  className="w-full h-full object-cover"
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
