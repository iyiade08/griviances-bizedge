import { useState } from "react";
import { ChevronDown } from "lucide-react";
import SelectPersonModal from "./SelectPersonalModal";

const getEmployeeName = (employee) =>
  employee?.full_name ||
  employee?.name ||
  `${employee?.first_name || ""} ${employee?.last_name || ""}`.trim();

const SelectEmployee = ({
  selectedEmployee,
  setSelectedEmployee,
  label = "Select employee you would like to make complaint about*",
  placeholder = "Select Employee",
  error,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col gap-y-1">
      <p className="text-base font-sans font-semibold">{label}</p>
      {error && <p className="text-xs text-[#FF6666]">{error}</p>}
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className={`w-full flex items-center font-sans justify-between border rounded-md px-4 py-3 text-left focus:outline-none focus:ring-1 focus:ring-[#2898A4] ${
          error ? "border-[#FF6666]" : "border-[#E1E1E1]"
        }`}
      >
        <span className={selectedEmployee ? "text-[#000]" : "text-[#878787]"}>
          {selectedEmployee ? getEmployeeName(selectedEmployee) : placeholder}
        </span>
        <ChevronDown className="w-4 h-4 font-sans text-[#878787]" />
      </button>

      <SelectPersonModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={(employee) => setSelectedEmployee(employee)}
        title="Select Employee"
        confirmLabel="Select Employee"
      />
    </div>
  );
};

export default SelectEmployee;
