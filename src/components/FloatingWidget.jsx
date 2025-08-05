import React from "react";
import Whatsapp from "../assets/widgets/Whatsapp.png";
import Phone from "../assets/widgets/Phone.png";

const FloatingWidget = () => {
  return (
    <div className="fixed bottom-5 right-5 flex flex-col items-end ">
      {/* WhatsApp Button with Default Message */}
      <a
        href="https://wa.me/9890591942?text=WhatsApp!%20Chat%20from%20the%20website!"
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 transition-all hover:scale-105"
      >
        <img src={Whatsapp} alt="WhatsApp" className="w-10 h-10" />
      </a>

      {/* Call Button */}
      <a
        href="tel:+919890591942"
        className="p-2 transition-all hover:scale-105"
      >
        <img src={Phone} alt="Call" className="w-10 h-10" />
      </a>
    </div>
  );
};

export default FloatingWidget;
