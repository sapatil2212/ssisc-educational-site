"use client";

import React, { useState, useEffect, useCallback } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "emailjs-com";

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
          className="bg-white rounded-lg p-4 max-w-xs w-full mx-4 relative shadow-xl"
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
            <h3 className="text-base font-semibold text-gray-900 mb-2">
              Success!
            </h3>
            <p className="text-xs text-gray-600">{message}</p>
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
  errors = {},
}) => {
  return (
    <div className={`${className} mb-2`}>
      <label
        htmlFor={id}
        className="block mb-0.5 text-xs font-medium text-gray-800 dark:text-gray-300 font-inter"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children || (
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
            errors[name] ? "border-red-500" : "border-gray-300"
          } text-gray-900 text-xs rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2 h-8 transition-all duration-200`}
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
      )}
      {errors[name] && (
        <p className="mt-0.5 text-red-500 text-xs">{errors[name]}</p>
      )}
    </div>
  );
};

const EnrollmentForm = ({ courseDetails, onClose }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    whatsappNo: "",
    gender: "",
    address: "",
    dateOfBirth: "",
    email: "",
    course: courseDetails?.name || "",
    message: "",
    submissionDateTime: "",
    purposeOfLearning: "",
    educationOrProfession: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [paymentId, setPaymentId] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 768
  );

  const fieldOrder = [
    "firstName",
    "lastName",
    "mobile",
    "whatsappNo",
    "gender",
    "email",
    "educationOrProfession",
    "purposeOfLearning",
    "address",
    "dateOfBirth",
    "message",
  ];

  useEffect(() => {
    // Initialize EmailJS
    emailjs.init("r2y6wkx4UmYbuU7wk");

    // Load Razorpay script
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    // Focus the first field when component mounts
    document.getElementById("firstName")?.focus();

    // Add window resize listener for responsive behavior
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      if (script.parentNode) {
        document.body.removeChild(script);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const validateField = useCallback((name, value) => {
    switch (name) {
      case "firstName":
      case "lastName":
        return value.trim() === "" ? "This field is required" : "";
      case "mobile":
      case "whatsappNo":
        return value.trim() === ""
          ? "This field is required"
          : !/^(?:\+\d{1,3})?\s?\d{10}$/.test(value)
          ? "Please enter a valid phone number"
          : "";
      case "email":
        return value.trim() === ""
          ? "This field is required"
          : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? "Please enter a valid email address"
          : "";
      case "gender":
      case "address":
      case "dateOfBirth":
      case "educationOrProfession":
      case "purposeOfLearning":
        return value.trim() === "" ? "This field is required" : "";
      default:
        return "";
    }
  }, []);

  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));

      if (!touched[name]) {
        setTouched((prev) => ({
          ...prev,
          [name]: true,
        }));
      }

      if (formSubmitted || touched[name]) {
        const error = validateField(name, value);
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
      const { name, value } = e.target;
      setTouched((prev) => ({
        ...prev,
        [name]: true,
      }));

      const error = validateField(name, value);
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

    // Validate each required field
    Object.entries(formData).forEach(([key, value]) => {
      if (
        key !== "message" &&
        key !== "submissionDateTime" &&
        key !== "course"
      ) {
        const error = validateField(key, value);
        if (error) {
          newErrors[key] = error;
          isValid = false;
        }
      }
    });

    // Set all fields as touched since form was submitted
    const allTouched = {};
    Object.keys(formData).forEach((key) => {
      allTouched[key] = true;
    });

    setTouched(allTouched);
    setErrors(newErrors);
    return isValid;
  };

  const sendEnrollmentEmail = async (paymentData) => {
    try {
      const currentDate = new Date().toLocaleString();
      const {
        firstName,
        lastName,
        email,
        mobile,
        whatsappNo,
        gender,
        address,
        dateOfBirth,
        message,
        purposeOfLearning,
        educationOrProfession,
      } = formData;

      // Prepare the email parameters
      const emailParams = {
        // User information
        from_name: `${firstName} ${lastName}`,
        from_email: email,
        email: email,
        firstName: firstName,
        lastName: lastName,
        mobile: mobile,
        whatsapp_no: whatsappNo,
        gender: gender,
        address: address,
        date_of_birth: dateOfBirth,
        message: message || "No additional message",
        purpose_of_learning: purposeOfLearning,
        education_or_profession: educationOrProfession,

        // Course information
        course_name: courseDetails.name,
        course_price: `₹${courseDetails.price}`,
        course_duration: courseDetails.duration || "Not specified",

        // Payment information
        payment_id: paymentData.razorpay_payment_id,
        payment_status: "Success",
        payment_amount: `₹${courseDetails.price}`,
        payment_date: currentDate,

        // Additional information
        submission_datetime: currentDate,
      };

      // Send confirmation email to admin
      const adminResponse = await emailjs.send(
        "service_s6grppr", // SERVICE ID
        "template_4ezfx0d", // TEMPLATE ID for admin
        { ...emailParams, to_email: "dlinstitutepune@gmail.com" }
      );

      // Send confirmation email to user
      const userResponse = await emailjs.send(
        "service_s6grppr", // SERVICE ID
        "template_v12fp1s", // TEMPLATE ID for user
        { ...emailParams, to_email: email }
      );

      if (adminResponse.status === 200 && userResponse.status === 200) {
        return true;
      }

      throw new Error("Failed to send one or both emails");
    } catch (error) {
      console.error("Failed to send enrollment email:", error);
      throw error;
    }
  };

  const submitToGoogleSheets = async (data) => {
    const SCRIPT_URL =
      "https://script.google.com/macros/s/AKfycbz6sXIkS3B9VUjjBAdI8ygmi7jdZImwumvpLmv0g0Jk6ImglQkJ1xAb6_7OrLJUwVM/exec";

    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);
    });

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

    // Mark the form as submitted to show all errors
    setFormSubmitted(true);

    // Validate form before submission
    if (!validateForm()) {
      // Focus on the first field with an error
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
      // Fixed Razorpay options with proper UPI configuration
      const options = {
        key: "rzp_live_NSUL4Icj2JZpQh",
        amount: courseDetails.price * 100,
        currency: "INR",
        name: "DL Institute",
        description: `Enrollment for ${courseDetails.name}`,
        image: "https://your-logo-url.com/logo.png",
        prefill: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          contact: formData.mobile,
        },
        notes: {
          course_name: courseDetails.name,
        },
        theme: {
          color: "#F37254",
        },
        modal: {
          confirm_close: true,
          ondismiss: function () {
            setLoading(false);
          },
        },
        config: {
          display: {
            blocks: {
              upi: {
                name: "Pay using UPI",
                // Ensure both QR code and app intent options are available
                instruments: [
                  {
                    method: "upi",
                    // QR code flow
                    flow: "qr",
                    apps: ["all"],
                  },
                  {
                    method: "upi",
                    // Direct app intent flow
                    flow: "intent",
                    apps: ["google_pay", "phonepe", "paytm", "bhim", "amazon"],
                  },
                  {
                    method: "upi",
                    // Collect flow (enter UPI ID manually)
                    flow: "collect",
                    apps: ["other"],
                  },
                ],
              },
              // Other payment blocks remain the same
              card: {
                name: "Pay via Card",
                instruments: [
                  {
                    method: "card",
                    issuers: ["ICIC", "HDFC", "SBI", "AXIS"],
                    networks: ["VISA", "MASTERCARD", "RUPAY"],
                  },
                ],
              },
              netbanking: {
                name: "Pay via Netbanking",
                instruments: [
                  {
                    method: "netbanking",
                    banks: ["HDFC", "SBI", "ICICI", "AXIS"],
                  },
                ],
              },
              wallet: {
                name: "Pay via Wallet",
                instruments: [
                  {
                    method: "wallet",
                    wallets: ["paytm", "amazonpay", "phonepe", "freecharge"],
                  },
                ],
              },
            },
            sequence: [
              "block.upi",
              "block.card",
              "block.netbanking",
              "block.wallet",
            ],
            preferences: {
              show_default_blocks: true,
            },
          },
        },
        handler: async function (response) {
          try {
            setPaymentId(response.razorpay_payment_id);

            const submissionDateTime = new Date().toLocaleString();
            const updatedFormData = {
              ...formData,
              submissionDateTime,
            };

            const sheetData = {
              firstName: formData.firstName,
              lastName: formData.lastName,
              email: formData.email,
              mobile: formData.mobile,
              whatsappNo: formData.whatsappNo,
              gender: formData.gender,
              address: formData.address,
              dateOfBirth: formData.dateOfBirth
                ? new Date(formData.dateOfBirth).toLocaleDateString()
                : "",
              course: courseDetails.name,
              amount: courseDetails.price,
              payment_id: response.razorpay_payment_id,
              payment_status: "Success",
              payment_date: submissionDateTime,
              message: formData.message || "",
              purposeOfLearning: formData.purposeOfLearning || "",
              educationOrProfession: formData.educationOrProfession || "",
            };

            await sendEnrollmentEmail({
              razorpay_payment_id: response.razorpay_payment_id,
            });

            await submitToGoogleSheets(sheetData);

            setShowSuccessModal(true);

            setFormData({
              firstName: "",
              lastName: "",
              mobile: "",
              whatsappNo: "",
              gender: "",
              address: "",
              dateOfBirth: "",
              email: "",
              course: courseDetails?.name || "",
              message: "",
              submissionDateTime: "",
              purposeOfLearning: "",
              educationOrProfession: "",
            });

            // Reset form state
            setErrors({});
            setTouched({});
            setFormSubmitted(false);

            setTimeout(() => {
              onClose();
            }, 3000);
          } catch (error) {
            console.error("Error processing enrollment:", error);
            setErrorMessage(
              "Payment successful, but there was an error processing your enrollment. Our team will contact you shortly."
            );
          } finally {
            setLoading(false);
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Error initializing payment:", error);
      setLoading(false);
      setErrorMessage(
        "There was an error setting up the payment. Please try again."
      );
    }
  };

  const handleCancel = () => {
    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      mobile: "",
      whatsappNo: "",
      gender: "",
      address: "",
      dateOfBirth: "",
      email: "",
      course: courseDetails?.name || "",
      message: "",
      submissionDateTime: "",
      purposeOfLearning: "",
      educationOrProfession: "",
    });
    setErrorMessage("");
    setErrors({});
    setTouched({});
    setFormSubmitted(false);
    onClose();
  };

  // Responsive form width
  const formWidth =
    windowWidth < 640 ? "95%" : windowWidth < 768 ? "90%" : "100%";
  const maxFormWidth = windowWidth < 640 ? "95vw" : "lg";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto p-2">
      <div
        className={`bg-white rounded-lg p-5 sm:p-7 w-full max-w-${maxFormWidth} relative shadow-xl`}
        style={{ width: formWidth }}
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <h2 className="text-base font-bold text-gray-900 mb-2">
          Enroll in {courseDetails.name}
        </h2>

        <hr className="border-gray-200 my-3" />
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <InputField
              label="First Name"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="John"
              required
              tabIndex={fieldOrder.indexOf("firstName") + 1}
              onKeyPress={(e) => handleKeyPress(e, "firstName")}
              errors={errors}
            />
            <InputField
              label="Last Name"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Doe"
              required
              tabIndex={fieldOrder.indexOf("lastName") + 1}
              onKeyPress={(e) => handleKeyPress(e, "lastName")}
              errors={errors}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <InputField
              label="Mobile No."
              id="mobile"
              name="mobile"
              type="tel"
              value={formData.mobile}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="+91 9876543210"
              required
              tabIndex={fieldOrder.indexOf("mobile") + 1}
              onKeyPress={(e) => handleKeyPress(e, "mobile")}
              errors={errors}
            />
            <InputField
              label="WhatsApp No."
              id="whatsappNo"
              name="whatsappNo"
              type="tel"
              value={formData.whatsappNo}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="+91 9876543210"
              required
              tabIndex={fieldOrder.indexOf("whatsappNo") + 1}
              onKeyPress={(e) => handleKeyPress(e, "whatsappNo")}
              errors={errors}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="mb-2">
              <label
                htmlFor="gender"
                className="block mb-0.5 text-xs font-medium text-gray-800 dark:text-gray-300 font-inter"
              >
                Gender <span className="text-red-500">*</span>
              </label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                onBlur={handleBlur}
                tabIndex={fieldOrder.indexOf("gender") + 1}
                onKeyPress={(e) => handleKeyPress(e, "gender")}
                className={`shadow-sm bg-white border ${
                  errors.gender ? "border-red-500" : "border-gray-300"
                } text-gray-900 text-xs rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-1.5 h-8 transition-all duration-200`}
                required
              >
                <option value="" disabled>
                  Select Gender
                </option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && (
                <p className="mt-0.5 text-red-500 text-xs">{errors.gender}</p>
              )}
            </div>
            <InputField
              label="Email"
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="john.doe@example.com"
              required
              tabIndex={fieldOrder.indexOf("email") + 1}
              onKeyPress={(e) => handleKeyPress(e, "email")}
              errors={errors}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <InputField
              label="Education/Profession"
              id="educationOrProfession"
              name="educationOrProfession"
              value={formData.educationOrProfession}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., B.Tech Student, Software Engineer"
              required
              tabIndex={fieldOrder.indexOf("educationOrProfession") + 1}
              onKeyPress={(e) => handleKeyPress(e, "educationOrProfession")}
              errors={errors}
            />
            <InputField
              label="Purpose of Learning"
              id="purposeOfLearning"
              name="purposeOfLearning"
              value={formData.purposeOfLearning}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., Career advancement, Personal interest"
              required
              tabIndex={fieldOrder.indexOf("purposeOfLearning") + 1}
              onKeyPress={(e) => handleKeyPress(e, "purposeOfLearning")}
              errors={errors}
            />
          </div>

          <div className="mb-2">
            <label
              htmlFor="address"
              className="block mb-0.5 text-xs font-medium text-gray-800 dark:text-gray-300 font-inter"
            >
              Address <span className="text-red-500">*</span>
            </label>
            <textarea
              id="address"
              name="address"
              rows={1}
              value={formData.address}
              onChange={handleChange}
              onBlur={handleBlur}
              tabIndex={fieldOrder.indexOf("address") + 1}
              onKeyPress={(e) => handleKeyPress(e, "address")}
              className={`shadow-sm bg-white border ${
                errors.address ? "border-red-500" : "border-gray-300"
              } text-gray-900 text-xs rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2 transition-all duration-200`}
              placeholder="123 Main St, City, State, ZIP"
              required
            ></textarea>
            {errors.address && (
              <p className="mt-0.5 text-red-500 text-xs">{errors.address}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="mb-2">
              <label
                htmlFor="dateOfBirth"
                className="block mb-0.5 text-xs font-medium text-gray-800 dark:text-gray-300 font-inter"
              >
                Date of Birth <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="dateOfBirth"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                onBlur={handleBlur}
                tabIndex={fieldOrder.indexOf("dateOfBirth") + 1}
                onKeyPress={(e) => handleKeyPress(e, "dateOfBirth")}
                className={`shadow-sm bg-white border ${
                  errors.dateOfBirth ? "border-red-500" : "border-gray-300"
                } text-gray-900 text-xs rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-1.5 h-8 transition-all duration-200`}
                required
              />
              {errors.dateOfBirth && (
                <p className="mt-0.5 text-red-500 text-xs">
                  {errors.dateOfBirth}
                </p>
              )}
            </div>
            <div className="mb-2">
              <label
                htmlFor="course"
                className="block mb-0.5 text-xs font-medium text-gray-800 dark:text-gray-300 font-inter"
              >
                Course
              </label>
              <input
                type="text"
                id="course"
                name="course"
                value={courseDetails.name}
                className="shadow-sm bg-gray-100 border border-gray-300 text-gray-900 text-xs rounded-lg block w-full p-1.5 h-8"
                disabled
              />
            </div>
          </div>

          <div className="mt-2">
            <div className="bg-gray-50 p-2 rounded-lg border border-gray-200">
              <p className="text-xs text-gray-700 mb-0.5">
                Course Fee: ₹{courseDetails.price}
              </p>
              {courseDetails.duration && (
                <p className="text-xs text-gray-700">
                  Duration: {courseDetails.duration}
                </p>
              )}
            </div>
          </div>

          <div className="mb-2">
            <label
              htmlFor="message"
              className="block mb-0.5 text-xs font-medium text-gray-800 dark:text-gray-300 font-inter"
            >
              Additional Message (Optional)
            </label>
            <textarea
              id="message"
              name="message"
              rows={2}
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              tabIndex={fieldOrder.indexOf("message") + 1}
              onKeyPress={(e) => handleKeyPress(e, "message")}
              className="shadow-sm bg-white border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2 transition-all duration-200"
              placeholder="Any specific requirements or questions..."
            ></textarea>
          </div>

          {errorMessage && (
            <div className="text-red-500 bg-red-50 p-2 rounded-md text-xs mb-3">
              {errorMessage}
            </div>
          )}

          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 rounded-lg border border-gray-300 hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-100"
            >
              Cancel
            </button>
            <button
              id="submitButton"
              type="submit"
              disabled={loading}
              className="px-4 py-1.5 text-xs font-medium text-white bg-red-600 rounded-lg hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 disabled:bg-primary-300"
            >
              {loading ? (
                <>
                  <span className={spinnerClass}></span>
                  <span className="ml-1">Processing...</span>
                </>
              ) : (
                `Proceed to Pay ₹${courseDetails.price}`
              )}
            </button>
          </div>
        </form>

        <SuccessModal
          isOpen={showSuccessModal}
          message={`Your enrollment for ${courseDetails.name} has been successful! Payment ID: ${paymentId}. You will receive a confirmation email shortly.`}
          onClose={() => {
            setShowSuccessModal(false);
            onClose();
          }}
        />
      </div>
    </div>
  );
};

export default EnrollmentForm;
