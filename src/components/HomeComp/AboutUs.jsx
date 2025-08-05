"use client";
import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import {
  Check,
  Mountain,
  Trees,
  PawPrint,
  Binoculars,
  Tent,
  Map,
} from "lucide-react";
import heroImage from "../../assets/about-students.webp";
import backgroundPattern from "../../assets/Aboutbg.png";

const CountUp = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }

    return () => {
      if (nodeRef.current) {
        observer.unobserve(nodeRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!inView) return;

    let startTime;
    let animationFrame;

    const startValue = 0;
    const endValue = parseInt(end, 10);

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      const currentCount = Math.floor(
        progress * (endValue - startValue) + startValue
      );
      setCount(currentCount);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [end, duration, inView]);

  return <span ref={nodeRef}>{end.includes("+") ? count + "+" : count}</span>;
};

const AboutUs = () => {
  const features = [
    {
      title: "Years of Excellence ",
      value: "22+",
    },
    {
      title: "Successful",
      value: "100+",
      subtitle: "Doctors",
    },
    {
      title: "Successful",
      value: "1000+",
      subtitle: "Engineers",
    },
  ];

  return (
    <section
      className="w-full py-20 md:py-24 lg:py-10 overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundPattern})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-12">
          {/* Left side with image and decorative elements */}
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="relative">
              {/* Image container */}
              <div className="relative z-10 bg-white rounded-md shadow-xl p-2 mx-auto max-w-xl border">
                <div className="relative rounded-md overflow-hidden bg-gray-200">
                  <img
                    src={heroImage}
                    alt="Classroom"
                    className="w-full h-auto object-cover"
                    style={{ maxHeight: "400px" }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right side with features */}
          <motion.div
            className="w-full lg:w-1/2 space-y-4 px-4 sm:px-0"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* Heading */}
            <h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-3xl 
              font-bold font-inter"
            >
              <span className="text-darkPink">
                A Legacy of Academic Brilliance
              </span>
            </h2>

            {/* Description */}
            <p className="text-navy-900 font-inter text-xs sm:text-sm">
              Established in 2003, Sai Samarth Coaching Classes (Ahilya Nagar)
              and Shri Sai Institute of Science (Rahuri) have become trusted
              names in science education. Over the years, we've mentored
              thousands of students into becoming successful Doctors, Engineers,
              and Scientists. Our partnership with Auxilium Junior College and
              our focus on academic discipline, personalized mentorship, and
              scientific teaching methods make us a pioneer in the field.
            </p>
            <p className="text-navy-900 font-inter text-xs sm:text-sm">
              Sai Samarth began its journey with a simple yet powerful vision:
              to deliver high-quality science education with integrity,
              discipline, and dedication. Over the past two decades, we have
              grown into a trusted name in Maharashtra's academic landscape,
              known for producing top-performing students in both Board Exams
              and Competitive Entrances like NEET, JEE, and MHT-CET.
            </p>
            <span className="text-navy-900 font-inter text-xs sm:text-sm">
              We don't just teach students to clear exams — we empower them to
              achieve their dreams.
            </span>

            {/* Features Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-4 mt-8"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5, scale: 1.03 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white/80 backdrop-blur-sm p-4 rounded-lg border border-gray-200 flex flex-col items-center justify-center text-center h-full font-inter"
                >
                  <span className="text-xl sm:text-4xl font-bold text-darkPink mb-1">
                    <CountUp end={feature.value} duration={2000} />
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-navy-900">
                    {feature.title}
                  </span>
                  {feature.subtitle && (
                    <span className="text-xs sm:text-sm font-medium text-navy-900">
                      {feature.subtitle}
                    </span>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
