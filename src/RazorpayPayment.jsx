import React, { useEffect } from "react";

const RazorpayPayment = ({
  amount,
  currency = "INR",
  onSuccess,
  onError,
  formData = {},
}) => {
  const loadScript = (src) => {
    return new Promise((resolve) => {
      // Check if script already exists to prevent duplicate loading
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = src;
      script.onload = () => {
        resolve(true);
      };
      script.onerror = () => {
        console.error("Failed to load Razorpay script");
        resolve(false);
      };
      document.body.appendChild(script);
    });
  };

  useEffect(() => {
    const initializeRazorpay = async () => {
      const res = await loadScript(
        "https://checkout.razorpay.com/v1/checkout.js"
      );

      if (!res) {
        console.error("Razorpay SDK failed to load");
        alert("Razorpay SDK failed to load. Are you online?");
        if (onError) onError(new Error("Razorpay SDK failed to load"));
        return;
      }

      displayRazorpay();
    };

    initializeRazorpay();
  }, []);

  const displayRazorpay = () => {
    try {
      const options = {
        key: "rzp_live_NSUL4Icj2JZpQh", // Replace with your Razorpay key
        amount: amount * 100, // Convert to paise if not already
        currency: currency,
        name: "DL Institute",
        description: `Course Enrollment: ${
          formData.course || "A1 Beginner Level"
        }`,
        image: "https://your-logo-url.com/logo.png",
        handler: function (response) {
          if (onSuccess) onSuccess(response);
        },
        prefill: {
          name: formData.name || "",
          email: formData.email || "",
          contact: formData.phone || "",
        },
        notes: {
          course: formData.course || "A1 Beginner Level",
        },
        theme: {
          color: "#e11d48", // Red-600 to match existing design
        },
        modal: {
          ondismiss: function () {
            if (onError) onError(new Error("Payment canceled by user"));
          },
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error("Razorpay error:", error);
      if (onError) onError(error);
    }
  };

  return null;
};

export default RazorpayPayment;
