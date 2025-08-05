import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, User } from "lucide-react";
import Testimonial from "../../assets/bg.png";

// Testimonial data
const testimonials = [
  {
    id: 1,
    name: "Pratik Barve",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    quote:
      "Very good institute for 11th, 12th and entrance exams like JEE, NEET.Being ex student of this institute I am very thankful to all my teachers at institute namely Shri Gade Sir, Shri Patil Sir, Shri Avinash Sir, Shri Jadhav Sir, Shri Bhand Sir, Shri Bodhak Sir.Everyone of above is expert of his subject and is expert teacher of it.Thank you to all for your support and helping me to pass 11th and 12th with quite ease and successfully clearing MHTCET 2015 and JEE MAINS 2015 and finally getting admission into Walchand College Of Engineering, Sangli.I am very grateful to all my teachers at Shri Sai Institute Of Science.",
    rating: 5,
  },

  {
    id: 1,
    name: "Ishaan Kamble",
    quote:
      "Very professional and disciplined institute for science students preparing for 11th, 12th, NEET, and JEE. As a proud ex-student, I sincerely thank all my respected teachers—Gade Sir, Patil Sir, Lande Sir, and Chide Sir. Their focused teaching and consistent support helped me score well in board exams and clear MHT-CET with confidence. Today, I am pursuing my B.Tech in Pune, and all credit goes to the wonderful team at Shri Sai Institute.",
    rating: 5,
  },

  {
    id: 6,
    name: "कृष्णा सिन्नरकर – IIT Chennai",
    quote:
      "श्री साई इन्स्टिट्यूटमुळेच माझं IIT चे स्वप्न साकार होऊ शकलं. येथील शिक्षकांचा अभ्यासावर असलेला खोल अनुभव, दररोजचे सराव पेपर्स, आणि वेळोवेळी मिळणारे वैयक्तिक मार्गदर्शन मला यशस्वी व्हायला कारणीभूत ठरले. Gade Sir आणि Lande Sir यांनी concepts इतक्या सोप्या पद्धतीने समजावून सांगितले की learning ही मजा वाटू लागली!",
    rating: 5,
  },
  {
    id: 7,
    name: "सुरज गोसावी – COEP Pune",
    quote:
      "मी 11वीपासून इथे शिक्षण घेतले आणि एक अत्यंत मजबूत foundation तयार झाली. बोर्ड परीक्षेतील गुणांबरोबरच CET मध्येही माझं प्रदर्शन उत्कृष्ट झालं आणि मला COEP सारख्या टॉप कॉलेजमध्ये प्रवेश मिळाला. सर्व शिक्षकांचे मनापासून आभार. Shri Sai Institute ने माझा विश्वास जिंकला!",
    rating: 5,
  },
  {
    id: 8,
    name: "आदित्य ठुबे – COEP Pune",
    quote:
      "श्री साई क्लासेस ही केवळ कोचिंग क्लास नसून एक योग्य मार्गदर्शन केंद्र आहे. इथले शिक्षक विषयाला conceptual clarity देतात. Doubt-solving सत्र, U-Test series आणि अपडेटेड नोट्स यामुळे माझी तयारी खूप मजबूत झाली. COEP मध्ये प्रवेश मिळवताना मला हे सगळं अतिशय उपयोगी ठरलं.",
    rating: 5,
  },
  {
    id: 9,
    name: "आशिष मुंगसे – COEP Pune",
    quote:
      "मी CET आणि बोर्ड दोन्ही तयारी श्री साई इन्स्टिट्यूट मधून केली. प्रत्येक टॉपिकवर सखोल लक्ष, दररोज सराव आणि वेळेवर मार्गदर्शन यामुळे मी COEP ला प्रवेश घेऊ शकलो. मी मनापासून या इन्स्टिट्यूटचा ऋणी आहे.",
    rating: 5,
  },
  {
    id: 10,
    name: "श्वेता खोमणे – COEP Pune",
    quote:
      "श्री साई कोचिंग क्लासेसमधील वातावरण अतिशय प्रेरणादायी आहे. माझ्या doubts कायम वेळेवर solve केले गेले आणि faculties नी मला खूप encourage केलं. Gade Sir आणि Patil Sir यांचं मार्गदर्शन नेहमीच माझ्यासोबत राहील. COEP चा प्रवास इथेच सुरू झाला!",
    rating: 5,
  },
  {
    id: 11,
    name: "पृथ्वीराज पवार – COEP Pune",
    quote:
      "Excellent coaching, perfect study material, आणि highly experienced teachers – या सगळ्यांचा संगम म्हणजे Shri Sai Institute. मी 11वीपासून इथे शिकलो आणि MHT-CET मधून COEP मिळवले. हे शक्य झालं कारण इथली शिस्तबद्ध तयारी आणि वैयक्तिक मार्गदर्शन.",
    rating: 5,
  },
  {
    id: 12,
    name: "कल्पना थिटे – COEP Pune",
    quote:
      "श्री साई इन्स्टिट्यूटने माझं Engineering मध्ये COEP सारख्या प्रतिष्ठित कॉलेजमध्ये प्रवेशाचं स्वप्न पूर्ण केलं. खास करून टेस्ट सिरीज आणि बॅच-वाइज वर्ग यामुळे माझं performance consistently improve झालं. सर्व शिक्षकांचे आभार.",
    rating: 5,
  },
  {
    id: 13,
    name: "रणजीत खेडकर – COEP Pune",
    quote:
      "आत्मविश्वास, वेळेचं व्यवस्थापन आणि अभ्यासाची सवय – हे सगळं मला श्री साई इन्स्टिट्यूटमध्ये शिकायला मिळालं. Doubt-solving आणि weekly tests यामुळे मी नेहमी motivated राहिलो आणि शेवटी COEP मध्ये प्रवेश मिळवू शकलो. Thank you Sai Institute!",
    rating: 5,
  },
  {
    id: 14,
    name: "कौस्तुभ देसले – Mech. Engg. MIT Pune",
    quote:
      "MIT Pune मधे Mechanical Engineering मध्ये प्रवेश मिळवणं हे माझं स्वप्न होतं. आणि हे श्री साई कोचिंग क्लासेसमुळे शक्य झालं. अभ्यासाच्या प्रत्येक टप्प्यावर सखोल मार्गदर्शन आणि notes खूपच उपयोगी ठरल्या. Practical application वर आधारित शिकवणं हे इथचं वैशिष्ट्य आहे.",
    rating: 5,
  },
  {
    id: 15,
    name: "प्रतिक बारवे – Mech. Engg., Walchand, Sangli",
    quote:
      "Walchand College of Engineering मध्ये admission घेणं हे माझं career turning point ठरलं. या यशामागे श्री साई इन्स्टिट्यूटचं मोलाचं योगदान आहे. Teachers नी दिलेलं personal attention आणि सुसंगत अभ्यासक्रम यामुळे मी confident होऊन CET क्लिअर केलं. मनापासून धन्यवाद!",
    rating: 5,
  },
];
export default function TestimonialCarousel() {
  const [displayCount, setDisplayCount] = useState(2);
  const [SwiperCore, setSwiperCore] = useState(null);
  const [SwiperReact, setSwiperReact] = useState(null);
  const [SwiperModules, setSwiperModules] = useState(null);

  useEffect(() => {
    // Dynamically import Swiper
    const loadSwiper = async () => {
      try {
        const SwiperCoreModule = await import("swiper");
        const SwiperReactModule = await import("swiper/react");
        const SwiperModulesModule = await import("swiper/modules");
        await import("swiper/css");
        await import("swiper/css/effect-cards");

        setSwiperCore(SwiperCoreModule);
        setSwiperReact(SwiperReactModule);
        setSwiperModules(SwiperModulesModule);
      } catch (error) {
        console.error("Failed to load Swiper modules:", error);
      }
    };

    loadSwiper();
  }, []);

  // Responsive display count
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setDisplayCount(1);
      } else if (window.innerWidth < 1024) {
        setDisplayCount(2);
      } else {
        setDisplayCount(2);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Star rating renderer
  const renderStars = (rating) => {
    return Array.from({ length: rating }, (_, i) => (
      <span key={i} className="text-yellow-400">
        ★
      </span>
    ));
  };

  // Google logo
  const googleLogo = (
    <svg viewBox="0 0 24 24" width="16" height="16">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );

  // Render a testimonial card - now with more compact mobile design
  const renderTestimonialCard = (testimonial, isMobile = false) => (
    <div
      key={testimonial.id}
      className={`flex flex-col items-center p-4 ${
        isMobile ? "p-3" : "p-5"
      } rounded-lg w-full 
        border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700
        transition-all duration-300 shadow-sm`}
    >
      <div className="flex items-center mb-2 w-full">
        <div className="relative w-10 h-10 rounded-full overflow-hidden mr-3 flex items-center justify-center bg-slate-200 dark:bg-gray-700">
          <User className="h-5 w-5 text-slate-500 dark:text-gray-300" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm dark:text-white truncate">
            {testimonial.name}
          </h3>
          <div className="flex gap-1">{renderStars(testimonial.rating)}</div>
        </div>
      </div>

      <p
        className={`text-xs ${
          isMobile ? "line-clamp-4" : "line-clamp-6"
        } text-gray-600 dark:text-gray-300 my-2 w-full`}
      >
        {testimonial.quote}
      </p>

      <div className="flex items-center gap-1 self-start mt-1">
        <div>{googleLogo}</div>
        <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
          Google Review
        </span>
      </div>
    </div>
  );

  // If Swiper isn't loaded yet, show a loading state
  if (!SwiperCore || !SwiperReact || !SwiperModules) {
    return (
      <section
        className="bg-slate-50 dark:bg-gray-900 py-12"
        style={{
          backgroundImage: `url(${Testimonial})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col justify-center items-center">
            <div className="mb-2">
              <span className="text-red-600 font-medium font-inter">
                Testimonials
              </span>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white font-inter mb-2">
              What Our Students Say
            </h2>
            <p className="text-slate-600 dark:text-gray-300 mb-4 font-inter">
              Loading testimonials...
            </p>
          </div>
        </div>
      </section>
    );
  }

  const { Swiper, SwiperSlide } = SwiperReact;
  const { Autoplay, EffectCoverflow, Navigation } = SwiperModules;

  return (
    <section
      className="bg-slate-50 dark:bg-gray-900 py-12 sm:py-16"
      style={{
        backgroundImage: `url(${Testimonial})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col justify-center items-center font-inter">
          <div className="mb-2">
            <span className="text-red-600 font-medium">Testimonials</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
            What Our Students Say
          </h1>

          {/* Desktop view */}
          <div className="hidden md:block w-full max-w-5xl">
            <Swiper
              modules={[Autoplay, Navigation]}
              spaceBetween={20}
              slidesPerView={displayCount}
              navigation={{
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
              }}
              loop={true}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              className="mb-6"
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id}>
                  {renderTestimonialCard(testimonial)}
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom navigation buttons */}
            <div className="flex justify-center gap-2 mt-4">
              <button className="swiper-button-prev rounded-full h-8 w-8 border border-slate-300 flex items-center justify-center bg-white hover:bg-slate-100 transition-colors">
                <ChevronLeft className="h-4 w-4" />
                <span className="sr-only">Previous</span>
              </button>
              <button className="swiper-button-next rounded-full h-8 w-8 border border-slate-300 flex items-center justify-center bg-white hover:bg-slate-100 transition-colors">
                <ChevronRight className="h-4 w-4" />
                <span className="sr-only">Next</span>
              </button>
            </div>
          </div>

          {/* Mobile view - Improved to prevent overflow */}
          <div className="md:hidden w-full">
            <Swiper
              modules={[Autoplay, EffectCoverflow]}
              effect="coverflow"
              grabCursor={true}
              centeredSlides={true}
              slidesPerView={1.2}
              coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: false,
              }}
              loop={true}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              className="px-4"
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id} className="py-2">
                  {renderTestimonialCard(testimonial, true)}
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Mobile navigation indicators */}
            <div className="flex justify-center gap-1 mt-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-2 h-2 rounded-full bg-gray-300" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
