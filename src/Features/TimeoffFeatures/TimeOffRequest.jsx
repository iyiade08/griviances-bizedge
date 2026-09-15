import { FaChevronRight, FaChevronLeft } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import AnnualTimeoffCard from "./AnnualTimeoffCard";

const RequestOtherTimeoffs = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const menuItems = [
    {
      label: "maternity timeoff",
      onClick: () => console.log("Report issue"),
    },
    {
      label: "paterntity timeoff",
      onClick: () => console.log("Expense request"),
    },
    {
      label: "pet time",
      onClick: () => console.log("File complaint"),
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className=" pt-1 relative inline-block" ref={dropdownRef}>
      <div className="flex rounded-lg overflow-hidden">
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="bg-[#4069D0] text-white capitalize font-semibold px-6 py-2 border-r-2 border-white hover:bg-[#4069D0] transition-colors"
        >
          request other timeoffs
        </button>
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="bg-[#4069D0] text-white px-2 py-2 border-l-2 border-l-white hover:bg-[#4069D0] transition-colors"
        >
          <ChevronDown
            size={18}
            className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-20">
          {menuItems.map((item, index) => (
            <button
              key={item.label}
              onClick={() => {
                item.onClick();
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors ${
                index !== menuItems.length - 1 ? "border-b border-gray-100" : ""
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const TimeOffRequest = ({ className }) => {
  const cardScrollRef = useRef(null);
  return (
    <div
      className={`${className} flex flex-col border w-[695px] px-6 py-4 space-y-3 bg-[#fff] rounded-xl shadow-xl`}
    >
      <div className="flex justify-between items-start">
        <div className="flex flex-col items-start gap-4">
          <p className="text-[#000] font-sans text-[22px] capitalize font-bold">
            timeoff
          </p>
          <span className="flex gap-3 items-center">
            <button onClick={() => cardScrollRef.current?.scrollLeft()}>
              <FaChevronLeft className="w-8 h-8 bg-[#EAF8FA] font-sans p-2 text-[#323232] rounded-lg" />
            </button>
            <button onClick={() => cardScrollRef.current?.scrollRight()}>
              <FaChevronRight className="w-8 h-8 bg-[#EAF8FA] p-2 text-[#323232] rounded-lg" />
            </button>
          </span>
        </div>
        <RequestOtherTimeoffs />
      </div>
      <AnnualTimeoffCard ref={cardScrollRef} />
    </div>
  );
};

export default TimeOffRequest;
