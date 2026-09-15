import { useState } from "react";
import { Calendar } from "lucide-react";
import DatePickerModal from "./DatePickerModal";

const DateSelector = ({
  chosenDate,
  setChosenDate,
  label = "Incident Date -  (If Date related)",
  error,
}) => {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  const getOrdinalSuffix = (day) => {
    if (day > 3 && day < 21) return "th";
    return ["th", "st", "nd", "rd"][day % 10] || "th";
  };

  const formatDate = (date) => {
    if (!date) return "";

    const day = date.getDate();
    const month = date.toLocaleString("en-US", { month: "short" });
    return `${day}${getOrdinalSuffix(day)} ${month}. ${date.getFullYear()}`;
  };

  return (
    <div className="flex flex-col gap-y-1">
      <p className="text-base font-semibold">{label}</p>
      {error && <p className="text-xs text-[#FF6666]">{error}</p>}
      <button
        type="button"
        onClick={() => setIsDatePickerOpen(true)}
        className={`w-full flex items-center justify-between border rounded-md px-4 py-3 text-left focus:outline-none focus:ring-1 focus:ring-[#2898A4] ${
          error ? "border-[#FF6666]" : "border-[#E1E1E1]"
        }`}
      >
        <span className={chosenDate ? "text-[#000]" : "text-[#878787]"}>
          {chosenDate ? formatDate(chosenDate) : "Choose Date"}
        </span>
        <Calendar className="w-4 h-4 font-sans text-[#878787]" />
      </button>

      <DatePickerModal
        isOpen={isDatePickerOpen}
        onClose={() => setIsDatePickerOpen(false)}
        initialDate={chosenDate}
        onSubmit={(date) => {
          setChosenDate(date);
          setIsDatePickerOpen(false);
        }}
      />
    </div>
  );
};

export default DateSelector;
