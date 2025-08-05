import React, { useState, useRef } from "react";
import {
  Share2,
  Copy,
  Facebook,
  Twitter,
  Linkedin,
  Mail,
  X,
} from "lucide-react";

const ShareButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const copyToClipboard = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const shareOptions = [
    {
      name: "Facebook",
      icon: Facebook,
      color: "#1877F2",
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        window.location.href
      )}`,
    },
    {
      name: "Twitter",
      icon: Twitter,
      color: "#1DA1F2",
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(
        window.location.href
      )}&text=${encodeURIComponent("Check out this German course!")}`,
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      color: "#0A66C2",
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        window.location.href
      )}`,
    },
    {
      name: "WhatsApp",
      icon: WhatsAppIcon,
      color: "#25D366",
      url: `https://wa.me/?text=${encodeURIComponent(
        "Check out this German course: " + window.location.href
      )}`,
    },
    {
      name: "Email",
      icon: Mail,
      color: "#EA4335",
      url: `mailto:?subject=${encodeURIComponent(
        "Check out this German course!"
      )}&body=${encodeURIComponent(
        "I thought you might be interested in this German course: " +
          window.location.href
      )}`,
    },
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center gap-2 py-2 px-4 rounded-md font-medium transition-colors border border-gray-300 hover:bg-gray-50 text-gray-700 w-full"
      >
        <Share2 className="h-5 w-5" />
        <span className="text-md">Share This Course</span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-full bg-white rounded-md shadow-lg border border-gray-200 z-10">
          <div className="p-2">
            <button
              onClick={copyToClipboard}
              className="flex items-center w-full gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
            >
              <Copy className="h-4 w-4" />
              <span>{copied ? "Copied!" : "Copy link"}</span>
            </button>

            <div className="my-2 border-t border-gray-200"></div>

            {shareOptions.map((option) => (
              <a
                key={option.name}
                href={option.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center w-full gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
                onClick={(e) => {
                  if (option.name !== "Email" && option.name !== "WhatsApp") {
                    e.preventDefault();
                    window.open(
                      option.url,
                      "share-popup",
                      "height=600,width=600"
                    );
                  }
                  setIsOpen(false);
                }}
              >
                <option.icon
                  className="h-4 w-4"
                  style={{ color: option.color }}
                />
                <span>Share on {option.name}</span>
              </a>
            ))}

            <div className="my-2 border-t border-gray-200"></div>

            <button
              onClick={() => setIsOpen(false)}
              className="flex items-center w-full gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
            >
              <X className="h-4 w-4" />
              <span>Cancel</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Custom WhatsApp Icon component since it's not included in lucide-react
const WhatsAppIcon = (props) => (
  <svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.195 2.105 3.195 5.1 4.485.714.3 1.27.48 1.704.629.714.227 1.365.195 1.88.121.574-.091 1.767-.721 2.016-1.426.255-.705.255-1.29.18-1.425-.074-.135-.27-.21-.57-.345z" />
    <path d="M20.52 3.449C12.831-3.984.106 1.407.101 11.893c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652c7.905 4.27 17.661-1.4 17.665-10.449 0-3.176-1.24-6.165-3.495-8.411zm-3.493 18.768c-2.38 1.181-5.03 1.495-7.585.87-1.8-.44-3.441-1.291-4.799-2.485L2.291 21.1l1.014-3.678-1.997-3.201C.526 9.539 1.939 4.221 6.7 1.924c4.27-2.062 9.391-.751 12.265 3.133 2.714 3.695 1.86 8.876-1.938 12.515z" />
  </svg>
);

export default ShareButton;
