"use client";

import { useState, useEffect, useCallback } from "react";
import emailjs from "emailjs-com";
import { X, Phone, Mail, MapPin, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const spinnerClass = `
  inline-block h-4 w-4 animate-spin rounded-full border-2 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]
`;

const SuccessModal = ({ isOpen, message, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-lg p-4 max-w-sm w-full mx-4 relative shadow-xl"
        >
          <button
            onClick={onClose}
            className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
          <div className="mb-3 mt-1">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mx-auto flex items-center justify-center h-10 w-10 rounded-full bg-green-600"
            >
              <svg
                className="h-5 w-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </motion.div>
          </div>
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Success!
            </h3>
            <p className="text-sm text-gray-600">{message}</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const InputField = ({
  label,
  id,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  placeholder,
  required = false,
  children,
  className = "",
  tabIndex,
  onKeyPress,
  error,
}) => {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="block mb-1 text-xs font-medium text-gray-800 dark:text-gray-300 font-inter"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children || (
        <>
          <input
            type={type}
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            onKeyPress={onKeyPress}
            tabIndex={tabIndex}
            className={`shadow-sm bg-white border ${
              error ? "border-red-500" : "border-gray-300"
            } text-gray-900 text-xs rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full p-2 transition-all duration-200`}
            placeholder={placeholder}
            required={required}
            autoComplete={
              name === "email"
                ? "email"
                : name === "firstName"
                ? "given-name"
                : name === "lastName"
                ? "family-name"
                : "off"
            }
          />
          {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        </>
      )}
    </div>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    address: "",
    course: "",
    message: "",
    submissionDateTime: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const fieldOrder = [
    "firstName",
    "lastName",
    "mobile",
    "email",
    "address",
    "course",
    "message",
  ];

  const courseOptions = [
    { value: "transition", label: "11th & 12th Science (Transition Batch)" },
    {
      value: "integrated",
      label: "11th & 12th Science (PCMB- Integrated Program)",
    },
    { value: "crashCourse", label: "12th Science Crash Course" },
    { value: "neet", label: "NEET Batch (Medical Entrance)" },
    { value: "jee", label: "JEE (Main) / MHT-CET Engineering Batch" },
    { value: "pharmacy", label: "MHT-CET (Pharmacy & Agriculture Entrance)" },
  ];

  const validateField = useCallback((name, value) => {
    switch (name) {
      case "firstName":
        return value.trim() === "" ? "First name is required" : "";
      case "lastName":
        return value.trim() === "" ? "Last name is required" : "";
      case "mobile":
        return value.trim() === ""
          ? "Phone number is required"
          : !/^(?:\+\d{1,3})?\s?\d{10}$/.test(value)
          ? "Please enter a valid phone number"
          : "";
      case "email":
        return value.trim() !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? "Please enter a valid email address"
          : "";
      case "address":
        return value.trim() === "" ? "Address is required" : "";
      case "course":
        return value.trim() === "" ? "Please select a course" : "";
      default:
        return "";
    }
  }, []);

  const handleChange = useCallback(
    (e) => {
      const { name, value, type, checked } = e.target;
      const val = type === "checkbox" ? checked : value;

      setFormData((prevData) => ({
        ...prevData,
        [name]: val,
      }));

      if (!touched[name]) {
        setTouched((prev) => ({
          ...prev,
          [name]: true,
        }));
      }

      if (formSubmitted || touched[name]) {
        const error = validateField(name, val);
        setErrors((prev) => ({
          ...prev,
          [name]: error,
        }));
      }
    },
    [formSubmitted, touched, validateField]
  );

  const handleBlur = useCallback(
    (e) => {
      const { name, value, type, checked } = e.target;
      const val = type === "checkbox" ? checked : value;

      setTouched((prev) => ({
        ...prev,
        [name]: true,
      }));

      const error = validateField(name, val);
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    },
    [validateField]
  );

  const handleKeyPress = useCallback(
    (e, name) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const currentIndex = fieldOrder.indexOf(name);
        if (currentIndex < fieldOrder.length - 1) {
          const nextFieldName = fieldOrder[currentIndex + 1];
          const nextField = document.getElementById(nextFieldName);
          if (nextField) {
            nextField.focus();
          }
        } else {
          document.getElementById("submitButton").click();
        }
      }
    },
    [fieldOrder]
  );

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    // Validate all required fields
    ["firstName", "lastName", "mobile", "address", "course"].forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) {
        newErrors[key] = error;
        isValid = false;
      }
    });

    // Validate email only if provided (since it's optional)
    if (formData.email.trim() !== "") {
      const emailError = validateField("email", formData.email);
      if (emailError) {
        newErrors.email = emailError;
        isValid = false;
      }
    }

    const allTouched = {};
    Object.keys(formData).forEach((key) => {
      allTouched[key] = true;
    });

    setTouched(allTouched);
    setErrors(newErrors);
    return isValid;
  };

  const sendEmail = async () => {
    try {
      const emailParams = {
        from_name: `${formData.firstName} ${formData.lastName}`,
        from_email: formData.email || "noemail@provided.com",
        email: formData.email || "noemail@provided.com",
        firstName: formData.firstName,
        lastName: formData.lastName,
        message: formData.message,
        mobile: formData.mobile,
        address: formData.address,
        course: formData.course,
        submission_datetime: new Date().toLocaleString(),
      };

      emailjs.init("bw4u-d-9IZSW1NuN1");

      const adminResponse = await emailjs.send(
        "service_h9aqsmf",
        "template_h0y9khj",
        { ...emailParams, to_email: "your-admin-email@example.com" }
      );

      if (formData.email) {
        const userResponse = await emailjs.send(
          "service_h9aqsmf",
          "template_sihl2fj",
          {
            ...emailParams,
            to_email: formData.email,
          }
        );

        return adminResponse.status === 200 && userResponse.status === 200;
      }

      return adminResponse.status === 200;
    } catch (error) {
      console.error("Failed to send email:", error);
      throw error;
    }
  };

  const submitToGoogleSheets = async (data) => {
    const SCRIPT_URL =
      "https://script.google.com/macros/s/AKfycbzJMZOYrBm9P41HwXP3BaXT5HirgybcAmxojeaYZIotNgbSDcs3i61Hh9U-RXOskyRv/exec";

    const formData = new FormData();

    // Map all fields with correct names
    formData.append("firstName", data.firstName);
    formData.append("lastName", data.lastName);
    formData.append("email", data.email || "N/A");
    formData.append("mobile", data.mobile);
    formData.append("address", data.address);
    formData.append("course", data.course);
    formData.append("message", data.message);
    formData.append("submission_datetime", data.submissionDateTime);

    try {
      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: formData,
      });

      return { status: "success" };
    } catch (error) {
      console.error("Error submitting to Google Sheets:", error);
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormSubmitted(true);

    if (!validateForm()) {
      for (const fieldName of fieldOrder) {
        if (errors[fieldName]) {
          document.getElementById(fieldName)?.focus();
          break;
        }
      }
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      const submissionDateTime = new Date().toLocaleString();

      const updatedFormData = {
        ...formData,
        submissionDateTime,
      };

      await sendEmail();
      await submitToGoogleSheets(updatedFormData);

      // Reset form and show success
      setShowSuccessModal(true);
      handleCancel();
    } catch (error) {
      console.error("Error submitting form:", error);
      setErrorMessage(
        "There was an error sending your message. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      firstName: "",
      lastName: "",
      mobile: "",
      email: "",
      address: "",
      course: "",
      message: "",
      submissionDateTime: "",
    });

    setErrorMessage("");
    setErrors({});
    setTouched({});
    setFormSubmitted(false);
  };

  useEffect(() => {
    document.getElementById("firstName")?.focus();
  }, []);

  const contactInfo = [
    {
      icon: <Phone className="w-4 h-4" />,
      text: "9890591942 / 9422727544 / 7972959118",
      label: "Call us",
      href: "tel:+919890591942",
      href2: "tel:+919422727544",
      href3: "tel:+917972959118",
      hasMultiple: true,
    },
    {
      icon: <Mail className="w-4 h-4" />,
      text: "your-email@example.com",
      label: "Email us",
      href: "mailto:your-email@example.com",
      hasMultiple: false,
    },
  ];

  return (
    <div className="bg-gray-50 py-8">
      <AnimatePresence>
        {showSuccessModal && (
          <SuccessModal
            isOpen={showSuccessModal}
            message="Your application has been submitted successfully. We'll get back to you soon!"
            onClose={() => setShowSuccessModal(false)}
          />
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-6xl px-4 lg:px-6 font-inter pt-[120px] sm:pt-[130px] md:pt-[180px] lg:pt-[160px]">
        {/* Main container - Reversed order for mobile */}
        <div className="flex flex-col lg:flex-row-reverse gap-6">
          {/* Form section - shown first on mobile */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full lg:w-2/3 bg-white rounded-lg lg overflow-hidden border"
          >
            <div className="p-4 sm:p-6">
              <h3 className="text-lg font-semibold text-darkPink mb-4 pb-2 border-b border-gray-200">
                Apply For Admission
              </h3>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField
                    label="First Name"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="First Name"
                    required
                    tabIndex={fieldOrder.indexOf("firstName") + 1}
                    onKeyPress={(e) => handleKeyPress(e, "firstName")}
                    error={touched.firstName && errors.firstName}
                  />
                  <InputField
                    label="Last Name"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Last Name"
                    required
                    tabIndex={fieldOrder.indexOf("lastName") + 1}
                    onKeyPress={(e) => handleKeyPress(e, "lastName")}
                    error={touched.lastName && errors.lastName}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField
                    label="Mobile No."
                    id="mobile"
                    name="mobile"
                    type="tel"
                    value={formData.mobile}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="+91 **********"
                    required
                    tabIndex={fieldOrder.indexOf("mobile") + 1}
                    onKeyPress={(e) => handleKeyPress(e, "mobile")}
                    error={touched.mobile && errors.mobile}
                  />
                  <InputField
                    label="Email"
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="abc@example.com"
                    required={false}
                    tabIndex={fieldOrder.indexOf("email") + 1}
                    onKeyPress={(e) => handleKeyPress(e, "email")}
                    error={touched.email && errors.email}
                  />
                </div>

                <div>
                  <label
                    htmlFor="address"
                    className="block mb-1 text-xs font-medium text-gray-800 dark:text-gray-300 font-inter"
                  >
                    Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    rows={2}
                    value={formData.address}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    tabIndex={fieldOrder.indexOf("address") + 1}
                    onKeyPress={(e) => handleKeyPress(e, "address")}
                    className={`shadow-sm bg-white border ${
                      touched.address && errors.address
                        ? "border-red-500"
                        : "border-gray-300"
                    } text-gray-900 text-xs rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full p-2 transition-all duration-200`}
                    placeholder="Your full address"
                    required
                  ></textarea>
                  {touched.address && errors.address && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="course"
                    className="block mb-1 text-xs font-medium text-gray-800 dark:text-gray-300 font-inter"
                  >
                    Select Course <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="course"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    tabIndex={fieldOrder.indexOf("course") + 1}
                    onKeyPress={(e) => handleKeyPress(e, "course")}
                    className={`shadow-sm bg-white border ${
                      touched.course && errors.course
                        ? "border-red-500"
                        : "border-gray-300"
                    } text-gray-900 text-xs rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full p-2 transition-all duration-200`}
                    required
                  >
                    <option value="">Select Course</option>
                    {courseOptions.map((option) => (
                      <option key={option.value} value={option.label}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {touched.course && errors.course && (
                    <p className="mt-1 text-xs text-red-600">{errors.course}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block mb-1 text-xs font-medium text-gray-800 dark:text-gray-300 font-inter"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    tabIndex={fieldOrder.indexOf("message") + 1}
                    onKeyPress={(e) => handleKeyPress(e, "message")}
                    className="shadow-sm bg-white border border-gray-300 text-gray-900 text-xs rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full p-2 transition-all duration-200"
                    placeholder="Any additional information or questions..."
                  ></textarea>
                </div>

                {errorMessage && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-xs">
                    {errorMessage}
                  </div>
                )}

                <div className="w-full grid grid-cols-2 gap-3 mt-6">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="w-full px-4 py-2 text-xs font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
                  >
                    Clear Form details
                  </button>
                  <button
                    type="submit"
                    id="submitButton"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-white bg-darkPink rounded-md hover:bg-darkPink/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-darkPink/10 transition-colors"
                  >
                    {loading ? (
                      <>
                        <span className={spinnerClass}></span>
                        <span className="ml-2">Submitting...</span>
                      </>
                    ) : (
                      "Submit Application"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>

          {/* Contact Info & Maps - shown second on mobile */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-1/3 bg-white rounded-lg overflow-hidden border"
          >
            <div className="p-5 space-y-4">
              {/* New heading with hr lines */}
              <div className="flex items-center justify-center mb-4">
                <hr className="w-10 border-t-2 border-darkPink" />
                <h3 className="mx-4 text-sm font-semibold text-darkPink whitespace-nowrap">
                  For Admission Contact
                </h3>
                <hr className="w-10 border-t-2 border-darkPink" />
              </div>

              {/* Phone numbers with icon */}
              <div className="flex items-center justify-center mb-4">
                <Phone className="w-4 h-4 mr-2 text-darkPink" />
                <p className="text-sm font-medium">
                  <a
                    href="tel:+919890591942"
                    className="hover:text-blue-600 transition-colors"
                  >
                    9890591942
                  </a>{" "}
                  /
                  <a
                    href="tel:+919422727544"
                    className="hover:text-blue-600 transition-colors"
                  >
                    {" "}
                    9422727544
                  </a>{" "}
                  /
                  <a
                    href="tel:+917972959118"
                    className="hover:text-blue-600 transition-colors"
                  >
                    {" "}
                    7972959118
                  </a>
                </p>
              </div>

              {/* First Location */}
              <div className="border-b border-gray-200 pb-4">
                <h3 className="text-sm font-semibold text-darkPink mb-3 text-center">
                  Shri Sai Institute Of Science Rahuri
                </h3>
                <div className="w-full h-48 rounded-lg overflow-hidden mb-3">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3405.8088243847105!2d74.64757577467269!3d19.38900134207294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdc9365c74a8bad%3A0x35c68a954a29518d!2sShri%20Sai%20Institute%20Of%20Science!5e1!3m2!1sen!2sin!4v1745588596852!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
                <p className="text-xs text-gray-600 text-center">
                  In Front, Swatik Chowk, Doctor Bhalgat Hospital, near Pragati
                  High School, Rahuri, Maharashtra 413705
                </p>
              </div>

              {/* Second Location */}
              <div className="pt-4">
                <h3 className="text-sm font-semibold text-darkPink mb-3 text-center">
                  Sai Samarth Coaching Classes, Ahilya Nagar
                </h3>
                <div className="w-full h-48 rounded-lg overflow-hidden mb-3">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3411.390037954019!2d74.72884627466618!3d19.120426050577397!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdcbb83f68015ab%3A0x98a5f4820ad993ae!2sSai%20Samarth%20Coaching%20Classes!5e1!3m2!1sen!2sin!4v1745588777298!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
                <p className="text-xs text-gray-600 text-center">
                  Plot no.116, A-1, Premdan Hudco, Rasane Nagar, road, Savedi,
                  Ahilya Nagar, Maharashtra 41400
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
