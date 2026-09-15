import { useState, useEffect } from "react";
import { FaSearch, FaChevronDown } from "react-icons/fa";
import { X } from "lucide-react";
import Pagination from "../Features/SubmittedComplaints/Pagination";
import ColumnHeader from "../Features/SubmittedComplaints/ColumHeader";
import ComplaintRow from "../Features/SubmittedComplaints/ComplaintRow";
import { getComplaints } from "../utils/mockComplaints";
import Spinner from "../component/Spinner";
import logo from "../assets/Navbaricon/bizedge-logo.png";
import { useNavigate } from "react-router-dom";

const complaintTypeFilters = [
  { value: "Sexual Assault", label: "Sexual assault" },
  { value: "Theft", label: "Theft" },
  { value: "Hostile work environment", label: "Hostile work environment" },
  {
    value: "Violation of health and safety regulations",
    label: "Violation of health and safety regulations",
  },
  { value: "Discrimination", label: "Discrimination" },
  { value: "Intoxication", label: "Intoxication" },
  { value: "Insubordination", label: "Insubordination" },
  { value: "Falsification of Document", label: "Falsification of Document" },
  { value: "Others", label: "Others" },
];

const statusFilters = [
  { value: "Pending", label: "Pending" },
  { value: "Open", label: "Open" },
  { value: "Closed", label: "Closed" },
];

const stageFilters = [
  { value: "Investigation", label: "Investigation" },
  { value: "Resolution", label: "Resolution" },
];

const formatVisibility = (visibility) => {
  const labels = {
    hr: "HR",
    line_manager: "Line Manager",
    both: "Both",
  };

  return labels[visibility] || visibility || "N/A";
};

const FilterDropdown = ({
  label,
  value,
  options,
  isOpen,
  onToggle,
  onSelect,
}) => (
  <div className="relative flex h-10 min-w-36 items-center justify-between gap-3 rounded-lg border border-[#E1E1E1] bg-[#F7F7F7] px-4">
    <p className="text-base text-[#545454]">{value || label}</p>
    <button type="button" onClick={onToggle}>
      <FaChevronDown
        className={`text-[#878787] transition-transform duration-200 ${
          isOpen ? "rotate-180" : ""
        }`}
      />
    </button>
    {isOpen && (
      <div className="absolute left-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-lg border border-gray-100 bg-white shadow-lg">
        {options.map((option, index) => (
          <button
            type="button"
            key={option.value}
            onClick={() => onSelect(option.value)}
            className={`w-full px-4 py-3 text-left text-sm text-gray-700 transition-colors hover:bg-gray-50 ${
              index !== options.length - 1 ? "border-b border-gray-100" : ""
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    )}
  </div>
);

const DetailBlock = ({ label, children, wide = false }) => (
  <div className={wide ? "col-span-2 flex flex-col gap-2" : "flex flex-col gap-2"}>
    <p className="text-sm font-semibold text-[#545454]">{label}</p>
    <div className="rounded-lg bg-[#F4F4F4] px-4 py-3 text-sm text-[#878787]">
      {children || "N/A"}
    </div>
  </div>
);

const ComplaintDetailsDrawer = ({ complaint, onClose }) => {
  if (!complaint) return null;

  const isEmployeeComplaint = complaint.category === "employee";
  const frequency =
    complaint.frequency === "repeat_behavior" ? "Repeat Behavior" : "One Time";
  const documents = Array.isArray(complaint.documents)
    ? complaint.documents
    : [];

  return (
    <div className="fixed inset-0 z-[70] flex justify-end bg-black/25">
      <aside className="flex h-full w-[520px] max-w-full flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E1E1E1] px-6 py-5">
          <div>
            <p className="text-xl font-bold text-[#000]">
              {isEmployeeComplaint
                ? `Complaint: ${complaint.complaintType}`
                : "General Complaint"}
            </p>
            {!isEmployeeComplaint && (
              <p className="text-sm text-[#878787]">
                Submitted on: {complaint.dateReported}
              </p>
            )}
          </div>
          <button type="button" onClick={onClose}>
            <X className="h-5 w-5 text-[#171717]" />
          </button>
        </div>

        <div className="border-b border-[#E1E1E1] px-6">
          <button
            type="button"
            className="border-b-2 border-[#2898A4] bg-[#EAF8FA] px-7 py-3 font-semibold text-[#2898A4]"
          >
            Details
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 py-6">
          {isEmployeeComplaint && (
            <DetailBlock label="Filed Against" wide>
              {complaint.filedAgainst}
            </DetailBlock>
          )}

          <DetailBlock
            label={isEmployeeComplaint ? "Incident Date" : "Incident Type"}
            wide
          >
            {isEmployeeComplaint
              ? complaint.dateOfComplaint
              : complaint.complaintType}
          </DetailBlock>

          {isEmployeeComplaint && (
            <div className="grid grid-cols-2 gap-4">
              <DetailBlock label="Frequency">{frequency}</DetailBlock>
              <DetailBlock label="No of times">
                {complaint.occurrence_count || "N/A"}
              </DetailBlock>
            </div>
          )}

          {isEmployeeComplaint && (
            <DetailBlock label="Reported to" wide>
              {formatVisibility(complaint.visibility)}
            </DetailBlock>
          )}

          <DetailBlock label="Description" wide>
            {complaint.description}
          </DetailBlock>

          {isEmployeeComplaint && complaint.witness !== "N/A" && (
            <DetailBlock label="Witnesses" wide>
              {complaint.witness}
            </DetailBlock>
          )}

          {documents.length > 0 && (
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-[#545454]">Documents</p>
              {documents.map((document, index) => (
                <div
                  key={`${document}-${index}`}
                  className="rounded-md border border-dashed border-[#2898A4] bg-[#EAF8FA] px-4 py-3 text-sm font-semibold text-[#2898A4]"
                >
                  {document}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="px-6 pb-8">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-lg bg-[#2898A4] py-3 font-semibold text-white"
          >
            Close
          </button>
        </div>
      </aside>
    </div>
  );
};

const SubmittedComplaint = () => {
  const navigate = useNavigate();
  const [sortDirection, setSortDirection] = useState("desc");
  const [selectedIds, setSelectedIds] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("reportedByYou");
  const [openFilter, setOpenFilter] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [complaintTypeFilter, setComplaintTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [stageFilter, setStageFilter] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const isAgainstYou = activeTab === "againstYou";

  useEffect(() => {
    const fetchComplaints = async () => {
      setLoading(true);
      setSelectedIds([]);
      setOpenMenuId(null);
      try {
        const data = await getComplaints(
          isAgainstYou ? "against_me" : "reported_by_me",
        );
        setComplaints(data);
      } catch (error) {
        console.error("Error fetching complaints", error);
      } finally {
        setLoading(false);
      }
    };
    fetchComplaints();
  }, [isAgainstYou]);

  const filteredComplaints = complaints.filter((complaint) => {
    const matchesSearch = complaint.complaintType
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesComplaintType =
      !complaintTypeFilter || complaint.complaintType === complaintTypeFilter;
    const matchesStatus = !statusFilter || complaint.status === statusFilter;
    const matchesStage = !stageFilter || complaint.stage === stageFilter;

    return (
      matchesSearch && matchesComplaintType && matchesStatus && matchesStage
    );
  });

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const allSelected =
    filteredComplaints.length > 0 &&
    selectedIds.length === filteredComplaints.length;

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredComplaints.map((item) => item.id));
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchTerm("");
    setStatusFilter("");
    setStageFilter("");
    setComplaintTypeFilter("");
  };

  const handleViewComplaint = (complaint) => {
    setSelectedComplaint(complaint);
    setOpenMenuId(null);
  };

  return (
    <div className="relative mt-10 flex min-h-screen flex-col space-y-4 p-8 md:p-16">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={logo}
          alt="bizedge-logo"
          className="absolute left-1/2 top-1/2 z-0 w-[500px] -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.05]"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-[1102px] max-w-full flex-col space-y-6">
        <div className="mt-10 flex items-center justify-between px-2">
          <p className="text-[24px] font-semibold text-[#000000]">
            Complaints
          </p>
          <button
            type="button"
            onClick={() => navigate("/complaint")}
            className="rounded-lg bg-[#2898A4] px-10 py-3 font-semibold text-[#fff]"
          >
            File A Complaint
          </button>
        </div>

        <div className="flex flex-col p-2">
          <div className="mb-6 flex h-10 w-fit items-center rounded-full bg-[#F2F2F2] p-1 shadow-sm">
            <button
              onClick={() => handleTabChange("reportedByYou")}
              type="button"
              className={`rounded-full px-5 py-2 text-sm focus:outline-none ${
                activeTab === "reportedByYou"
                  ? "bg-[#fff] font-semibold text-[#545454]"
                  : "font-medium text-[#545454]"
              }`}
            >
              Reported By You
            </button>

            <button
              type="button"
              onClick={() => handleTabChange("againstYou")}
              className={`rounded-full px-5 py-2 text-sm focus:outline-none ${
                activeTab === "againstYou"
                  ? "bg-[#fff] font-semibold text-[#545454]"
                  : "font-medium text-[#545454]"
              }`}
            >
              Against You
            </button>
          </div>

          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-10 items-center rounded-lg border border-[#E1E1E1] bg-[#F7F7F7]">
                <span className="flex items-center px-3">
                  <FaSearch className="text-base text-[#878787]" />
                </span>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-full w-[260px] bg-transparent pr-3 text-sm outline-none placeholder:text-[#878787]"
                  placeholder="Search complaints"
                />
              </div>

              {!isAgainstYou && (
                <FilterDropdown
                  label="Complaint type"
                  value={complaintTypeFilter}
                  options={complaintTypeFilters}
                  isOpen={openFilter === "complaintType"}
                  onToggle={() =>
                    setOpenFilter((current) =>
                      current === "complaintType" ? null : "complaintType",
                    )
                  }
                  onSelect={(value) => {
                    setComplaintTypeFilter(value);
                    setOpenFilter(null);
                  }}
                />
              )}

              <FilterDropdown
                label="Status"
                value={statusFilter}
                options={statusFilters}
                isOpen={openFilter === "status"}
                onToggle={() =>
                  setOpenFilter((current) =>
                    current === "status" ? null : "status",
                  )
                }
                onSelect={(value) => {
                  setStatusFilter(value);
                  setOpenFilter(null);
                }}
              />

              <FilterDropdown
                label="Stage"
                value={stageFilter}
                options={stageFilters}
                isOpen={openFilter === "stage"}
                onToggle={() =>
                  setOpenFilter((current) =>
                    current === "stage" ? null : "stage",
                  )
                }
                onSelect={(value) => {
                  setStageFilter(value);
                  setOpenFilter(null);
                }}
              />
            </div>

            <Pagination
              start={filteredComplaints.length === 0 ? 0 : 1}
              end={filteredComplaints.length}
              total={filteredComplaints.length}
              onPrev={() => {}}
              onNext={() => {}}
            />
          </div>

          <div className="flex items-center rounded-t-lg border border-[#E1E1E1] bg-[#F7F7F7] p-3">
            <div
              className={`flex items-center gap-2 ${
                isAgainstYou ? "w-[20%]" : "w-[16%]"
              }`}
            >
              <ColumnHeader
                label={isAgainstYou ? "Date Of Complaint" : "Date Reported"}
                checked={allSelected}
                onCheck={toggleSelectAll}
                sortDirection={sortDirection}
                onSortClick={() =>
                  setSortDirection((d) => (d === "asc" ? "desc" : "asc"))
                }
              />
            </div>
            <p
              className={`text-md font-semibold text-[#545454] ${
                isAgainstYou ? "w-[26%]" : "w-[18%]"
              }`}
            >
              Complaint Type
            </p>
            {!isAgainstYou && (
              <p className="text-md w-[18%] font-semibold text-[#545454]">
                Filed Against
              </p>
            )}
            <p className="text-md w-[14%] font-semibold text-[#545454]">
              Status
            </p>
            <p className="text-md w-[14%] font-semibold text-[#545454]">
              Stage
            </p>
            <p
              className={`text-md font-semibold text-[#545454] ${
                isAgainstYou ? "w-[20%]" : "w-[14%]"
              }`}
            >
              Decision
            </p>
            <div className="w-[6%]" />
          </div>

          <div className="flex flex-col border-x border-b border-[#E1E1E1]">
            {loading ? (
              <Spinner loading={loading} size={50} />
            ) : filteredComplaints.length === 0 ? (
              <p className="py-24 text-center text-base font-semibold text-[#878787]">
                You have no records yet.
              </p>
            ) : (
              filteredComplaints.map((item) => (
                <ComplaintRow
                  key={item.id}
                  item={item}
                  checked={selectedIds.includes(item.id)}
                  onCheck={() => toggleSelect(item.id)}
                  isMenuOpen={openMenuId === item.id}
                  onMenuClick={() =>
                    setOpenMenuId((prev) => (prev === item.id ? null : item.id))
                  }
                  onView={() => handleViewComplaint(item)}
                  variant={activeTab}
                />
              ))
            )}
          </div>
        </div>
      </div>

      <ComplaintDetailsDrawer
        complaint={selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
      />
    </div>
  );
};

export default SubmittedComplaint;
