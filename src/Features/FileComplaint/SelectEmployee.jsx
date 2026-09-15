import { useState } from "react";
import { ChevronDown } from "lucide-react";
import SelectPersonModal from "./SelectPersonalModal";

const SelectEmployee = ({ selectedEmployee, setSelectedEmployee }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col gap-y-1">
      <p className="text-base font-sans font-semibold">
        Select Employee you will like to make complaint about
      </p>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="w-full flex items-center font-sans justify-between border border-[#E1E1E1] rounded-md px-4 py-3 text-left"
      >
        <span className={selectedEmployee ? "text-[#000]" : "text-[#878787]"}>
          {selectedEmployee ? selectedEmployee.full_name : "Select employee"}
        </span>
        <ChevronDown className="w-4 h-4 font-sans text-[#878787]" />
      </button>

      <SelectPersonModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={(employee) => setSelectedEmployee(employee)}
        title="Select Employee"
      />
    </div>
  );
};

export default SelectEmployee;
