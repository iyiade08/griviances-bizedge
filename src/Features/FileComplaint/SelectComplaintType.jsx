import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

const complaintTypesByCategory = {
  general: [
    { value: "HOSTILE_WORK_ENVIRONMENT", label: "Hostile work environment" },
    {
      value: "HEALTH_SAFETY_REGULATIONS",
      label: "Violation of health and safety regulations",
    },
    { value: "UNSUSTAINABLE_WORKLOAD", label: "Unsustainable workload" },
    { value: "THEFT", label: "Theft" },
    {
      value: "AMBIGUOUSLY_DEFINED_EMPLOYEE_ROLE",
      label: "Ambiguously defined employee role",
    },
    {
      value: "NOT_ENOUGH_PERSONAL_TIME_OFF",
      label: "Not enough personal time off",
    },
    { value: "FAVOURITISM", label: "Favouritism" },
    { value: "DISCONNECT_WITH_LINE_MANAGER", label: "Disconnect with line manager" },
    {
      value: "OTHERS",
      label: "Others - Please specify in the description section",
    },
  ],
  employee: [
    { value: "ABUSIVE_CONDUCT", label: "Abusive conduct" },
    { value: "ASSAULT", label: "Assault" },
    { value: "DISCRIMINATION", label: "Discrimination" },
    { value: "DISCONNECT_WITH_LINE_MANAGER", label: "Disconnect with line manager" },
    { value: "FALSIFICATION_OF_DOCUMENT", label: "Falsification of Document" },
    { value: "HOSTILE_WORK_ENVIRONMENT", label: "Hostile work environment" },
    { value: "INSUBORDINATION", label: "Insubordination" },
    { value: "INTOXICATION", label: "Intoxication" },
    { value: "SEXUAL_HARASSMENT", label: "Sexual harassment" },
    { value: "THEFT", label: "Theft" },
    {
      value: "HEALTH_SAFETY_REGULATIONS",
      label: "Violation of health and safety regulations",
    },
    { value: "OTHER", label: "Other" },
  ],
};

const ComplaintTypeSelect = ({
  selected,
  setSelected,
  category = "general",
  label = "Select complaint type*",
  error,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const complaintTypes =
    complaintTypesByCategory[category] || complaintTypesByCategory.general;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedLabel = complaintTypes.find((t) => t.value === selected)?.label;

  return (
    <div className="flex flex-col gap-y-1 ">
      <p className="text-base font-sans font-semibold">{label}</p>
      {error && <p className="text-xs text-[#FF6666]">{error}</p>}

      <div className="relative" ref={dropdownRef} aria-required>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className={`w-full flex font-sans items-center justify-between border rounded-md px-4 py-3 text-left focus:outline-none focus:ring-1 focus:ring-[#2898A4] ${
            error ? "border-[#FF6666]" : "border-[#E1E1E1]"
          }`}
        >
          <span className={selected ? "text-[#000]" : "text-[#878787]"}>
            {selectedLabel || "Select complaint type*"}
          </span>
          <ChevronDown
            size={18}
            className={`text-[#878787] font-sans transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute scrollbar-hide left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50 max-h-72 overflow-y-auto">
            {complaintTypes.map((type, index) => (
              <button
                key={type.value}
                type="button"
                onClick={() => {
                  setSelected(type.value);
                  setIsOpen(false);
                }}
                className={`w-full text-left font-sans px-4 py-3 text-sm transition-colors ${
                  selected === type.value
                    ? "bg-[#EAF8FA] text-[#2898A4]"
                    : "text-gray-700 hover:bg-gray-50"
                } ${
                  index !== complaintTypes.length - 1
                    ? "border-b border-gray-100"
                    : ""
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplaintTypeSelect;
