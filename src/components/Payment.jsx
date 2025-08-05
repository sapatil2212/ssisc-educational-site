import React, { useEffect } from "react";

const Payment = ({ amount, currency, onSuccess, onClose }) => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handlePayment = async () => {
    const options = {
      key: "rzp_live_NSUL4Icj2JZpQh", // Replace with your Razorpay key
      amount: amount * 100, // Amount in paise (e.g., 1000 paise = ₹10)
      currency: currency,
      name: "DL Institute",
      description: "Course Enrollment",
      image: "https://your-logo-url.com/logo.png",
      handler: function (response) {
        onSuccess(response);
      },
      prefill: {
        name: "John Doe",
        email: "john@example.com",
        contact: "9999999999",
      },
      notes: {
        address: "Razorpay Corporate Office",
      },
      theme: {
        color: "#F37254",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div>
      <button onClick={handlePayment}>Pay Now</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
};

export default Payment;
