import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MoreActionsDropdown = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const menuItems = [
    { label: "Report Asset issue", onClick: () => console.log("Report issue") },
    { label: "Expense Request", onClick: () => console.log("Expense request") },
    { label: "File a complaint", onClick: () => navigate("/complaint") },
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
    <div className="relative inline-block" ref={dropdownRef}>
      <div className="flex rounded-lg overflow-hidden">
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="bg-[#4069D0] font-sans text-white font-semibold px-6 py-2 border-r-2 border-white hover:bg-[#4069D0] transition-colors"
        >
          More Actions
        </button>
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="bg-[#4069D0] text-white font-sans px-2 py-2 border-l-2 border-l-white hover:bg-[#4069D0] transition-colors"
        >
          <ChevronDown
            size={18}
            className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 font-sans capitalize bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-20">
          {menuItems.map((item, index) => (
            <button
              key={item.label}
              onClick={() => {
                item.onClick();
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-3 text-gray-700 font-sans hover:bg-gray-50 transition-colors ${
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

const Welcome = () => {
  return (
    <div className="flex justify-between items-center">
      <div className="flex flex-col space-y-1 text-xl">
        <p className="text-base text-[#000000]">Good Morning,</p>
        <p className="text-2xl font-semibold text-[#000]">
          Williams Oluwadamilare
        </p>
      </div>
      <MoreActionsDropdown />
    </div>
  );
};

export default Welcome;
