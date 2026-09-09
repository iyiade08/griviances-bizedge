import Pagination from "../Features/SubmittedComplaints/Pagination";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { getComplaintsAgainstEmployee } from "../utils/mockComplaints";

const SubmittedComplaintAgainstYou = () => {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const data = await getComplaintsAgainstEmployee();
        setComplaints(data);
      } catch (error) {
        console.error("Error fetching complaints against you", error);
      }
    };
    fetchComplaints();
  }, []);

  return (
    <div className="flex flex-col">
      {complaints.length === 0 ? (
        <p className="text-center text-[#878787] py-8">
          No complaints filed against you.
        </p>
      ) : (
        complaints.map((item) => (
          <div key={item.id} className="flex items-center border-b p-2">
            <div className="w-[13%] flex items-center gap-2">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-gray-300 cursor-pointer"
              />
              <p className="text-sm text-gray-700">{item.dateReported}</p>
            </div>
            <p className="w-[13%] text-sm text-gray-700">
              {item.complaintType}
            </p>
            <p className="w-[13%] text-sm text-gray-700">
              {item.filedAgainst || "N/A"}
            </p>
            <p className="w-[13%] text-sm text-gray-700">
              {item.witness || "N/A"}
            </p>
            <p className="w-[13%] text-sm text-gray-700 capitalize">
              {item.status}
            </p>
            <p className="w-[13%] text-sm text-gray-700">
              {item.stage || "N/A"}
            </p>
            <p className="w-[13%] text-sm text-gray-700">
              {item.decision || "N/A"}
            </p>
            <div className="w-[6%]" />
          </div>
        ))
      )}
    </div>
  );
};

export default SubmittedComplaintAgainstYou;
