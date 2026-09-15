import { useRef, useState } from "react";
import { FaArrowLeft, FaCircleInfo } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import SelectComplaintType from "../Features/FileComplaint/SelectComplaintType";
import DateSelector from "../Features/FileComplaint/DateSelector";
import { FileImage } from "lucide-react";
import { FaTimes } from "react-icons/fa";
import SelectWitness from "../Features/FileComplaint/SelectWitness";
import SelectEmployee from "../Features/FileComplaint/SelectEmployee";
import { addComplaint } from "../utils/mockComplaints";
import { useAuth } from "../context/AuthContext";

const ChoiceButton = ({ active, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className="flex items-center gap-2 focus:outline-none"
  >
    <span
      className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${
        active ? "border-[#2898A4]" : "border-[#6F6F6F]"
      }`}
    >
      {active && <span className="h-2 w-2 rounded-full bg-[#2898A4]" />}
    </span>
    <span
      className={`text-base ${
        active ? "font-semibold text-[#2898A4]" : "font-medium text-[#545454]"
      }`}
    >
      {children}
    </span>
  </button>
);

const ErrorText = ({ children }) =>
  children ? <p className="text-xs text-[#FF6666]">{children}</p> : null;

const ComplaintsPage = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const { user } = useAuth();
  const isHr = user?.is_hr;

  const [activeTab, setActiveTab] = useState("general complaint");
  const [showinfo, setShowInfo] = useState(false);
  const [selectedRecipient, setSelectedRecipient] = useState("hr");
  const [activeFrequency, setActiveFrequency] = useState("one_time");
  const [selectedComplaintType, setSelectedComplaintType] = useState("");
  const [dateChosen, setDateChosen] = useState(null);
  const [description, setDescription] = useState("");
  const [filedAgainstEmployee, setFiledAgainstEmployee] = useState(null);
  const [witnesses, setWitnesses] = useState([]);
  const [occurrenceCount, setOccurrenceCount] = useState("");
  const [documents, setDocuments] = useState([]);
  const [errors, setErrors] = useState({});

  // HR-only fields
  const [filingFor, setFilingFor] = useState("employee");
  const [complainantEmployee, setComplainantEmployee] = useState(null);

  const isEmployeeComplaint = activeTab === "an employee";
  const isRepeatBehavior = activeFrequency === "repeat_behavior";

  const recipients = [
    { value: "hr", label: "HR" },
    { value: "line manager", label: "Line Manager" },
    { value: "both", label: "Both" },
  ];

  const clearError = (key) => {
    setErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const handleComplaintKindChange = (complaintKind) => {
    setActiveTab(complaintKind);
    setSelectedComplaintType("");
    setErrors({});

    if (complaintKind === "general complaint") {
      setFiledAgainstEmployee(null);
      setWitnesses([]);
      setOccurrenceCount("");
      setActiveFrequency("one_time");
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!selectedComplaintType) {
      nextErrors.complaintType =
        "This is a compulsory field. Select complaint type";
    }

    if (isEmployeeComplaint && !filedAgainstEmployee) {
      nextErrors.employee = "This is a compulsory field. Select employee";
    }

    if (!description.trim()) {
      nextErrors.description = isEmployeeComplaint
        ? "This is a compulsory field. Enter description"
        : "This is a compulsory field. Provide description";
    }

    if (isEmployeeComplaint && !dateChosen) {
      nextErrors.date = isRepeatBehavior
        ? "This is a compulsory field. Select most recent date"
        : "This is a compulsory field. Select date of incident";
    }

    if (isEmployeeComplaint && isRepeatBehavior && !occurrenceCount.trim()) {
      nextErrors.occurrenceCount = "This is a compulsory field. Enter a number";
    }

    if (isHr && filingFor === "employee" && !complainantEmployee) {
      nextErrors.complainant = "This is a compulsory field. Select complainant";
    }

    return nextErrors;
  };

  const handleSubmitComplaint = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      toast.error("Please complete the required fields");
      return;
    }

    try {
      await addComplaint({
        complaintType: selectedComplaintType,
        date: dateChosen,
        description,
        submittedTo: activeTab,
        recipient: selectedRecipient,
        frequency: activeFrequency,
        occurrenceCount: occurrenceCount.trim(),
        filedAgainstId: filedAgainstEmployee ? filedAgainstEmployee.id : null,
        witnessIds: witnesses.map((witness) => witness.id),
        documents: documents.map((file) => file.name),
        // HR-only
        isHr,
        filingFor: isHr ? filingFor : null,
        complainantId:
          isHr && filingFor === "employee" && complainantEmployee
            ? complainantEmployee.id
            : null,
      });
      toast.success("Complaint filed successfully");
      navigate(isHr ? "/hrpage" : "/submittedcomplaint");
    } catch (err) {
      toast.error("Failed to file complaint");
      console.error(err);
    }
  };

  const handleDocumentChange = (event) => {
    const selectedFiles = Array.from(event.target.files || []);
    setDocuments((current) => [...current, ...selectedFiles]);
    event.target.value = "";
  };

  const removeDocument = (indexToRemove) => {
    setDocuments((current) =>
      current.filter((_, index) => index !== indexToRemove),
    );
  };

  const descriptionLabel = isEmployeeComplaint
    ? "Description of Incident*"
    : "Provide description of complaint in details*";
  const dateLabel = isEmployeeComplaint
    ? isRepeatBehavior
      ? "Most recent date of incident*"
      : "Date of Incident*"
    : "Incident Date -  (If Date related)";

  return (
    <div className="mt-40 min-h-screen genLayout">
      <form
        onSubmit={handleSubmitComplaint}
        className="mx-auto flex w-[480px] max-w-full flex-col space-y-8"
      >
        <div className="flex flex-col items-start gap-y-3 border-b border-b-[#E1E1E1] pb-5">
          <Link to="/" className="flex items-center gap-2">
            <FaArrowLeft className="h-4 w-4 text-[#545454]" />
            <p className="text-[#545454]">Back</p>
          </Link>
          <div className="flex flex-col gap-y-1">
            <p className="text-xl font-bold text-[#000]">File A Complaint</p>
            <p className="text-base text-[#878787]">
              Make a grievance about an employee or general working conditions
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-y-5">
          {isHr && (
            <div className="flex flex-col gap-y-3 border-b border-b-[#E1E1E1] pb-4">
              <div className="flex flex-col gap-y-2">
                <p className="text-base font-semibold">
                  Is this complaint for an employee or on behalf of the
                  company?*
                </p>
                <div className="flex h-12 items-center gap-x-16 rounded-md border border-[#E1E1E1] bg-[#F4F4F4] px-5">
                  <ChoiceButton
                    active={filingFor === "employee"}
                    onClick={() => setFilingFor("employee")}
                  >
                    For Employee
                  </ChoiceButton>
                  <ChoiceButton
                    active={filingFor === "company"}
                    onClick={() => setFilingFor("company")}
                  >
                    On behalf of the company
                  </ChoiceButton>
                </div>
              </div>

              {filingFor === "employee" && (
                <SelectEmployee
                  label="Select Complainant*"
                  placeholder="Select Employee"
                  selectedEmployee={complainantEmployee}
                  setSelectedEmployee={(employee) => {
                    setComplainantEmployee(employee);
                    clearError("complainant");
                  }}
                  error={errors.complainant}
                />
              )}
            </div>
          )}

          <div className="flex flex-col gap-y-2">
            <p className="text-base font-semibold">
              Is this a general complaint or it’s about another employee?*
            </p>
            <div className="flex h-12 items-center gap-x-20 rounded-md border border-[#E1E1E1] bg-[#F4F4F4] px-5">
              <ChoiceButton
                active={activeTab === "general complaint"}
                onClick={() => handleComplaintKindChange("general complaint")}
              >
                General Complaint
              </ChoiceButton>
              <ChoiceButton
                active={activeTab === "an employee"}
                onClick={() => handleComplaintKindChange("an employee")}
              >
                An Employee
              </ChoiceButton>
            </div>
          </div>

          {isEmployeeComplaint && (
            <SelectEmployee
              selectedEmployee={filedAgainstEmployee}
              setSelectedEmployee={(employee) => {
                setFiledAgainstEmployee(employee);
                clearError("employee");
              }}
              error={errors.employee}
            />
          )}

          <SelectComplaintType
            selected={selectedComplaintType}
            setSelected={(type) => {
              setSelectedComplaintType(type);
              clearError("complaintType");
            }}
            category={isEmployeeComplaint ? "employee" : "general"}
            label={
              isEmployeeComplaint
                ? "Select Incident you're complaining about*"
                : "Select complaint type*"
            }
            error={errors.complaintType}
          />

          {isEmployeeComplaint && (
            <>
              <div className="flex flex-col gap-2">
                <p className="text-base font-bold text-[#000]">
                  {descriptionLabel}
                </p>
                <ErrorText>{errors.description}</ErrorText>
                <textarea
                  placeholder="Enter description here"
                  rows={7}
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    clearError("description");
                  }}
                  className={`w-full rounded-md border px-4 py-3 text-[16px] font-normal focus:outline-none focus:ring-1 focus:ring-[#2898A4] ${
                    errors.description
                      ? "border-[#FF6666]"
                      : "border-[#E1E1E1]"
                  }`}
                />
              </div>

              <div className="flex flex-col gap-2">
                <span className="flex flex-col gap-1">
                  <p className="text-base font-bold text-[#000]">Frequency*</p>
                  <p className="text-sm text-[#545454]">
                    Is this a one time or a repeat behavior from the respondent?
                  </p>
                </span>
                <div className="flex h-12 items-center gap-x-16 rounded-md border border-[#E1E1E1] bg-[#F4F4F4] px-5">
                  <ChoiceButton
                    active={activeFrequency === "one_time"}
                    onClick={() => setActiveFrequency("one_time")}
                  >
                    One Time
                  </ChoiceButton>
                  <ChoiceButton
                    active={activeFrequency === "repeat_behavior"}
                    onClick={() => setActiveFrequency("repeat_behavior")}
                  >
                    Repeat Behavior
                  </ChoiceButton>
                </div>
              </div>

              {isRepeatBehavior && (
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-semibold">
                    How many times has this incident occurred *
                  </p>
                  <ErrorText>{errors.occurrenceCount}</ErrorText>
                  <input
                    type="number"
                    min="1"
                    placeholder="Enter a number"
                    value={occurrenceCount}
                    onChange={(e) => {
                      setOccurrenceCount(e.target.value);
                      clearError("occurrenceCount");
                    }}
                    className={`rounded-md border p-3 text-left text-base outline-none placeholder:text-base placeholder:text-[#636262]/50 focus:outline-none ${
                      errors.occurrenceCount
                        ? "border-[#FF6666]"
                        : "border-[#E1E1E1]"
                    }`}
                  />
                </div>
              )}
            </>
          )}

          <DateSelector
            chosenDate={dateChosen}
            setChosenDate={(date) => {
              setDateChosen(date);
              clearError("date");
            }}
            label={dateLabel}
            error={errors.date}
          />

          {!isEmployeeComplaint && (
            <div className="flex flex-col gap-2">
              <p className="text-base font-bold text-[#000]">
                {descriptionLabel}
              </p>
              <ErrorText>{errors.description}</ErrorText>
              <textarea
                placeholder="Description"
                rows={8}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  clearError("description");
                }}
                className={`w-full rounded-md border px-4 py-3 text-[16px] font-normal focus:outline-none focus:ring-1 focus:ring-[#2898A4] ${
                  errors.description ? "border-[#FF6666]" : "border-[#E1E1E1]"
                }`}
              />
            </div>
          )}

          {isEmployeeComplaint && (
            <SelectWitness
              selectedWitnesses={witnesses}
              setSelectedWitnesses={setWitnesses}
            />
          )}

          <div className="flex flex-col gap-2">
            <span className="relative flex items-center gap-2">
              <p className="text-base font-bold text-[#000]">
                {isEmployeeComplaint
                  ? "Who would you like to send this complaint to"
                  : "Submit complaint to*"}
              </p>
              <button
                type="button"
                onClick={() => setShowInfo((prev) => !prev)}
              >
                <FaCircleInfo className="h-4 w-4 rounded-full bg-[#2898A4] text-[#fff]" />
              </button>
              {showinfo && (
                <p className="absolute top-8 z-10 w-80 rounded-lg border border-[#2898A4] bg-[#D6F2F5] p-3 text-sm text-[#545454]">
                  All complaints submitted to the HR can only be viewed by the
                  HR while all complaints submitted to the line manager can be
                  viewed by the HR and line manager.
                </p>
              )}
            </span>
            <div className="flex flex-col gap-3 rounded-md border border-[#E1E1E1] bg-[#F4F4F4] p-3">
              <p className="text-base text-[#545454]">
                Who should be able to see this complaint ?
              </p>
              <div className="flex gap-6">
                {recipients.map((recipient) => (
                  <ChoiceButton
                    key={recipient.value}
                    active={selectedRecipient === recipient.value}
                    onClick={() => setSelectedRecipient(recipient.value)}
                  >
                    {recipient.label}
                  </ChoiceButton>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-base font-bold">Documents (Optional)</p>
            <p className="text-sm text-[#878787]">
              Add documents or image to your complaint
            </p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={handleDocumentChange}
            />
            {documents.length === 0 ? (
              <div className="flex min-h-24 items-center justify-center rounded-md border border-[#E1E1E1] bg-[#FAFAFA] p-4">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-md border border-dashed border-[#2898A4] bg-[#EAF8FA] px-8 py-3 font-semibold text-[#2898A4] focus:outline-none"
                >
                  Add Document or Image
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {documents.map((file, index) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="flex items-center justify-between rounded-md border border-dashed border-[#2898A4] bg-[#EAF8FA] p-2"
                  >
                    <span className="flex items-center gap-2">
                      <FileImage className="h-5 w-5 text-[#2898A4]" />
                      <span className="text-sm font-semibold text-[#2898A4]">
                        {file.name}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => removeDocument(index)}
                      className="focus:outline-none"
                    >
                      <FaTimes className="h-4 w-4 text-[#545454]" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-1/2 rounded-md bg-[#EAF8FA] px-6 py-3 font-semibold text-[#2898A4] focus:outline-none"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="w-1/2 rounded-md bg-[#2898A4] px-6 py-3 font-semibold text-[#fff] focus:outline-none"
          >
            File Complaint
          </button>
        </div>
      </form>
    </div>
  );
};

export default ComplaintsPage;
