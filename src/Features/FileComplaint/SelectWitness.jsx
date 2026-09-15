import { useState } from "react";
import { ChevronDown, X } from "lucide-react";
import SelectPersonModal from "./SelectPersonalModal";

const getEmployeeName = (employee) =>
  employee?.full_name ||
  employee?.name ||
  `${employee?.first_name || ""} ${employee?.last_name || ""}`.trim();

const SelectWitness = ({ selectedWitnesses = [], setSelectedWitnesses }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const witnesses = Array.isArray(selectedWitnesses)
    ? selectedWitnesses
    : selectedWitnesses
      ? [selectedWitnesses]
      : [];

  const removeWitness = (id) => {
    setSelectedWitnesses(witnesses.filter((witness) => witness.id !== id));
  };

  return (
    <div className="flex flex-col gap-y-1">
      <p className="text-base font-sans font-semibold">Witnesses (Optional)</p>
      <p className="text-sm text-[#878787]">
        Select any employee(s) that was a witness to this incidence
      </p>
      <div
        role="button"
        tabIndex={0}
        onClick={() => setIsModalOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsModalOpen(true);
          }
        }}
        className="w-full min-h-12 flex items-center font-sans justify-between border border-[#E1E1E1] rounded-md px-4 py-2 text-left cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#2898A4]"
      >
        {witnesses.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {witnesses.map((witness) => (
              <span
                key={witness.id}
                className="flex items-center gap-2 rounded-md bg-[#F2F2F2] px-3 py-1 text-sm text-[#545454]"
              >
                {getEmployeeName(witness)}
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    removeWitness(witness.id);
                  }}
                  aria-label={`Remove ${getEmployeeName(witness)}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        ) : (
          <span className="text-[#878787]">Select Witness(es)</span>
        )}
        <ChevronDown className="w-4 h-4 font-sans text-[#878787]" />
      </div>

      <SelectPersonModal
        key={witnesses.map((witness) => witness.id).join("-")}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={(employees) => setSelectedWitnesses(employees)}
        title="Select Witness"
        confirmLabel="Select Employee"
        multiple
        selectedPeople={witnesses}
      />
    </div>
  );
};

export default SelectWitness;
