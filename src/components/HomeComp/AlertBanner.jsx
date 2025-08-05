import {
  XMarkIcon,
  ClockIcon,
  PhoneIcon,
  DevicePhoneMobileIcon,
} from "@heroicons/react/20/solid";

export default function AlertBanner() {
  const phoneNumbers = [
    { number: "9890591942", display: "9890591942" },
    { number: "9422727544", display: "9422727544" },
    { number: "7972959118", display: "7972959118" },
  ];

  return (
    <div
      className="relative isolate items-center justify-center gap-x-6 overflow-hidden px-6 py-2.5 sm:px-3.5 hidden md:flex"
      style={{
        background: "#c31432",
        background: "-webkit-linear-gradient(to right, #240b36, #c31432)",
        background: "linear-gradient(to right, #240b36, #c31432)",
      }}
    >
      {/* Left Background */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-[max(-7rem,calc(50%-52rem))] -z-10 -translate-y-1/2 transform-gpu blur-2xl"
      >
        <div
          style={{
            clipPath:
              "polygon(74.8% 41.9%, 97.2% 73.2%, 100% 34.9%, 92.5% 0.4%, 87.5% 0%, 75% 28.6%, 58.5% 54.6%, 50.1% 56.8%, 46.9% 44%, 48.3% 17.4%, 24.7% 53.9%, 0% 27.9%, 11.9% 74.2%, 24.9% 54.1%, 68.6% 100%, 74.8% 41.9%)",
          }}
          className="w-[36.0625rem] bg-black opacity-30"
        />
      </div>

      {/* Right Background */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-[max(45rem,calc(50%+8rem))] -z-10 -translate-y-1/2 transform-gpu blur-2xl"
      >
        <div
          style={{
            clipPath:
              "polygon(74.8% 41.9%, 97.2% 73.2%, 100% 34.9%, 92.5% 0.4%, 87.5% 0%, 75% 28.6%, 58.5% 54.6%, 50.1% 56.8%, 46.9% 44%, 48.3% 17.4%, 24.7% 53.9%, 0% 27.9%, 11.9% 74.2%, 24.9% 54.1%, 68.6% 100%, 74.8% 41.9%)",
          }}
          className="w-[36.0625rem] bg-black opacity-30"
        />
      </div>

      {/* Desktop View Only */}
      <p className="text-sm text-white flex items-center space-x-2 font-inter">
        <ClockIcon className="h-4 w-4" />
        <span>Mon-Sat 8:00 to 20:00 | </span>
        <span>For Admissions Contact: </span>
        <DevicePhoneMobileIcon className="h-4 w-4" />
        {phoneNumbers.map((phone, index) => (
          <span key={phone.number}>
            <a href={`tel:${phone.number}`} className="hover:underline">
              {phone.display}
            </a>
            {index < phoneNumbers.length - 1 && " / "}
          </span>
        ))}
      </p>
    </div>
  );
}
