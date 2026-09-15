import { useRef, useEffect } from "react";
import { FaEllipsisV } from "react-icons/fa";

const ComplaintRow = ({
  item,
  checked,
  onCheck,
  isMenuOpen,
  onMenuClick,
  onView,
  variant = "reportedByYou",
}) => {
  const menuRef = useRef(null);
  const isAgainstYou = variant === "againstYou";

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onMenuClick();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen, onMenuClick]);

  return (
    <div className="flex items-center border-b border-[#E1E1E1] p-3">
      <div
        className={`flex items-center gap-2 ${isAgainstYou ? "w-[20%]" : "w-[16%]"}`}
      >
        <input
          type="checkbox"
          checked={checked}
          onChange={onCheck}
          className="h-4 w-4 cursor-pointer rounded border-gray-300 accent-[#2898A4]"
        />
        <span className="text-sm text-gray-700">
          {isAgainstYou ? item.dateOfComplaint : item.dateReported}
        </span>
      </div>
      <p className={`text-sm text-gray-700 ${isAgainstYou ? "w-[26%]" : "w-[18%]"}`}>
        {item.complaintType}
      </p>
      {!isAgainstYou && (
        <p className="w-[18%] text-sm text-gray-700">{item.filedAgainst}</p>
      )}
      <p className="w-[14%] text-sm text-gray-700">{item.status}</p>
      <p className="w-[14%] text-sm text-gray-700">{item.stage}</p>
      <p className={`text-sm text-gray-700 ${isAgainstYou ? "w-[20%]" : "w-[14%]"}`}>
        {item.decision}
      </p>
      <div className="relative flex w-[6%] justify-end" ref={menuRef}>
        <button type="button" onClick={onMenuClick}>
          <FaEllipsisV size={14} className="text-gray-500" />
        </button>

        {isMenuOpen && (
          <div className="absolute right-0 top-6 z-50 w-40 overflow-hidden rounded-md border border-gray-100 bg-white shadow-lg">
            <button
              type="button"
              onClick={onView}
              className="w-full px-4 py-3 text-left text-sm text-gray-700 transition-colors hover:bg-gray-50"
            >
              View complaint
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplaintRow;
