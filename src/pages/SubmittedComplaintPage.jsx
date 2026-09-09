import { useState, useEffect } from "react";
import { FaSearch, FaChevronDown } from "react-icons/fa";
import Pagination from "../Features/SubmittedComplaints/Pagination";
import ColumnHeader from "../Features/SubmittedComplaints/ColumHeader";
import ComplaintRow from "../Features/SubmittedComplaints/ComplaintRow";
import { getComplaints, deleteComplaint } from "../utils/mockComplaints";
import Spinner from "../component/Spinner";
import logo from "../assets/Navbaricon/bizedge-logo.png";
import SubmittedComplaintAgainstYou from "../pages/SubmittedComplaintAgainstYou";
import { useNavigate } from "react-router-dom";

const SubmittedComplaint = () => {
  const statuses = [
    {
      label: "pending",
      onClick: () => console.log("clicked"),
    },
    {
      label: "open",
      onClick: () => console.log("clicked"),
    },
    {
      label: "close",
      onClick: () => console.log("clicked"),
    },
  ];
  const stages = [
    {
      label: "investigation",
      onclick: () => console.log("clicked"),
    },
    {
      label: "resolution",
      onclick: () => console.log("clicked"),
    },
  ];
  const selectedComplaintTypes = [
    {
      label: "sexual Assualt",
      onClick: () => console.log("clicked"),
    },
    {
      label: "theft",
      onClick: () => console.log("clicked"),
    },
    {
      label: "hostile work environment",
      onClick: () => console.log("clicked"),
    },
    {
      label: "violation of health",
      onClick: () => console.log("clicked"),
    },
    {
      label: "discrimination",
      onClick: () => console.log("clicked"),
    },
    {
      label: "intoxication",
      onClick: () => console.log("clicked"),
    },
    {
      label: "insurbordination",
      onClick: () => console.log("clicked"),
    },
    {
      label: "falsification of document",
      onClick: () => console.log("clicked"),
    },
    {
      label: "others",
      onClick: () => console.log("clicked"),
    },
  ];
  const navigate = useNavigate();
  const [sortDirection, setSortDirection] = useState("desc");
  const [selectedIds, setSelectedIds] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("reportedByYou");
  const [isOpen, setIsOpen] = useState(false);
  const [stageOpen, setStageOpen] = useState(false);
  const [selectedComplaintType, setSelectedComplaintType] = useState(false);

  useEffect(() => {
    const fetchComplaints = async () => {
      setLoading(true);
      try {
        const data = await getComplaints();
        setComplaints(data);
      } catch (error) {
        console.error("Error fetching complaints", error);
      } finally {
        setLoading(false);
      }
    };
    fetchComplaints();
  }, []);

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const allSelected =
    complaints.length > 0 && selectedIds.length === complaints.length;

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(complaints.map((item) => item.id));
    }
  };

  const handleDelete = async (id) => {
    try {
      const updated = await deleteComplaint(id);
      setComplaints(updated);
      setSelectedIds((prev) => prev.filter((i) => i !== id));
    } catch (error) {
      console.error(error);
      alert("Deleting complaints isn't available yet.");
    } finally {
      setOpenMenuId(null);
    }
  };

  return (
    <div className="relative mt-10 flex flex-col space-y-4  min-h-screen p-8 md:p-16">
      {/* watermark */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src={logo}
          alt="bizedge-logo"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] opacity-[0.05] select-none z-0"
        />
      </div>
      <div className="relative w-[1102px] z-10 flex flex-col space-y-2 mx-auto">
        <div className="flex justify-between items-center mt-10 px-2">
          <p className="text-[#000000] text-[24px] font-black-sans font-semibold capitalize text-center">
            complaints
          </p>
          <button type="button" onClick={() => navigate("/complaint")}>
            <p className="text-[#fff] py-2 px-6 font-black-sans rounded-lg bg-[#2898A4] capitalize text-center">
              file a complaint
            </p>
          </button>
        </div>

        <div className="flex flex-col p-2">
          <div className="w-[15vw] flex items-center justify-between px-1 h-12 mb-5 rounded-full bg-[#E1E1E1]">
            <button
              onClick={() => setActiveTab("reportedByYou")}
              type="button"
              className={
                activeTab === "reportedByYou"
                  ? "bg-[#fff] px-2 py-2 capitalize rounded-full"
                  : "text-base px-2 py-2 capitalize"
              }
            >
              <p className="text-md font-black-sans capitalize">
                reported by you
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("againstYou")}
              className="pr-1"
            >
              <p
                className={
                  activeTab === "againstYou"
                    ? "bg-[#fff] px-2 py-2 capitalize font-black-sans leading-relaxed rounded-full"
                    : "text-md px-2 py-2 capitalize font-black-sans leading-relaxed"
                }
              >
                against you
              </p>
            </button>
          </div>

          <div className="flex justify-between items-center mb-6">
            <div className="flex justify-between w-[71%]">
              <div className="flex  items-center bg-[#E1E1E1]/50 border rounded-lg  ">
                <span className="px-3 flex items-center">
                  <button type="button">
                    <FaSearch className="text-[#000]/50 text-lg rounded-l-lg" />
                  </button>
                </span>
                <input
                  type="text"
                  className="w-[15vw] h-10 bg-transparent outline-none pr-3 placeholder:text-md placeholder:text-[#000]/50 placeholder:capitalize rounded-r-lg"
                  placeholder="search complaint"
                />
              </div>
              <div className="flex relative items-center bg-[#E1E1E1]/50 px-5 rounded-lg gap-3 border ">
                <p className="text-[#000]/50 font-black-sans capitalize font-black-sans leading-rela text-base">
                  complaint type
                </p>
                <button
                  onClick={() => setSelectedComplaintType((prev) => !prev)}
                  type="button"
                >
                  <FaChevronDown
                    className={`transition-transform text-[#000]/50 duration-200 ${selectedComplaintType ? "rotate-180" : ""}`}
                  />
                </button>
                {selectedComplaintType && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-10">
                    {selectedComplaintTypes.map((selectedComplaint, index) => (
                      <button
                        onClick={() => {
                          selectedComplaint.onClick();
                          setSelectedComplaintType(false);
                        }}
                        className={`w-full px-4 capitalize text-left p-4 font-black-sans text-gray-700 hoverLbg-gray-50 transition-colors ${
                          index !== selectedComplaintTypes.length - 1
                            ? "border-b border-gray-100"
                            : ""
                        }`}
                      >
                        {selectedComplaint.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {/* status modal */}
              <div className="flex relative items-center bg-[#E1E1E1]/50 px-5 border rounded-lg gap-4">
                <p className="text-[#000]/50 font-black-sans capitalize leading-relaxed text-base">
                  status
                </p>
                <button
                  onClick={() => setIsOpen((prev) => !prev)}
                  type="button"
                >
                  <FaChevronDown
                    className={`transition-transform text-[#000]/50 duration-200 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 capitalize bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-10">
                    {statuses.map((item, index) => (
                      <button
                        key={item.label}
                        onClick={() => {
                          item.onClick();
                          setIsOpen(false);
                        }}
                        className={`w-full px-4 py-3 font-black-sans capitalize text-left p-4 text-gray-700 hover:bg-gray-50 transition-colors ${
                          index !== statuses.length - 1
                            ? "border-b border-gray-100"
                            : ""
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {/* stage modal */}
              <div className="flex relative items-center bg-[#E1E1E1]/50 px-5 border rounded-lg gap-4">
                <p className="text-[#000]/50 font-black-sans capitalize leading-relaxed text-base">
                  stage
                </p>
                <button
                  onClick={() => setStageOpen((prev) => !prev)}
                  type="button"
                >
                  <FaChevronDown
                    className={`transition-transform text-[#000]/50 duration-200 ${stageOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {stageOpen && (
                  <div className="absolute right-0 left-0 top-full mt-2 w-56 capitalize bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-10">
                    {stages.map((stage, index) => (
                      <button
                        key={stage.label}
                        onClick={() => {
                          stage.onclick();
                          setStageOpen(false);
                        }}
                        className={`w-full px-4 py-3 capitalize text-left p-4 font-black-sans text-gray-700 hover:bg-gray-50 transition-colors ${
                          index !== stages.length - 1
                            ? "border-b border-gray-100"
                            : ""
                        }`}
                      >
                        {stage.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {activeTab === "reportedByYou" ? (
              <Pagination
                start={complaints.length === 0 ? 0 : 1}
                end={complaints.length}
                total={complaints.length}
                onPrev={() => {}}
                onNext={() => {}}
              />
            ) : (
              <Pagination
                start={complaints.length === 0 ? 0 : 1}
                end={complaints.length}
                total={complaints.length}
                onPrev={() => {}}
                onNext={() => {}}
              />
            )}
          </div>

          {/* header row — widths now mirror ComplaintRow exactly */}
          <div className="flex items-center bg-[#E1E1E1]/50 w-full shadow-lg border mb-2 p-2">
            <div className="w-[13%] flex items-center gap-2">
              <ColumnHeader
                label="Date Reported"
                checked={allSelected}
                onCheck={toggleSelectAll}
                sortDirection={sortDirection}
                onSortClick={() =>
                  setSortDirection((d) => (d === "asc" ? "desc" : "asc"))
                }
              />
            </div>
            <p className="w-[13%] font-black-sans text-md capitalize text-[#000]">
              Complaint Type
            </p>
            <p className="w-[13%] font-black-sans text-md capitalize text-[#000]">
              filed against
            </p>
            <p className="w-[13%] text-md font-black-sans capitalize text-[#000]">
              witness
            </p>
            <p className="w-[13%] text-md font-black-sans capitalize text-[#000]">
              status
            </p>
            <p className="w-[13%] text-md font-black-sans capitalize text-[#000]">
              stage
            </p>
            <p className="w-[13%] text-md font-black-sans capitalize text-[#000]">
              decision
            </p>
            <div className="w-[6%]" />
          </div>

          <div className="flex flex-col">
            {loading ? (
              <Spinner loading={loading} size={50} />
            ) : complaints.length === 0 ? (
              <p className="text-center font-black-sans text-[#878787] py-8">
                No complaints filed yet.
              </p>
            ) : activeTab === "reportedByYou" ? (
              complaints.map((item) => (
                <ComplaintRow
                  key={item.id}
                  item={item}
                  checked={selectedIds.includes(item.id)}
                  onCheck={() => toggleSelect(item.id)}
                  isMenuOpen={openMenuId === item.id}
                  onMenuClick={() =>
                    setOpenMenuId((prev) => (prev === item.id ? null : item.id))
                  }
                  onDelete={() => handleDelete(item.id)}
                />
              ))
            ) : (
              <SubmittedComplaintAgainstYou />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmittedComplaint;
