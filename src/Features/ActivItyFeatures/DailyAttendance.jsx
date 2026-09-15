import { useState } from "react";

const DailyAttendance = () => {
  const [activeTab, setActiveTab] = useState("present");

  return (
    <div className="flex flex-col items-center justify-center  gap-6 p-2 w-[240px] bg-[#fff] border shadow-lg rounded-xl">
      <div className="w-full space-y-6">
        <div className="flex flex-col items-center p-2 space-y-1 w-full">
          <p className="text-[13px] text-[#545454]">Daily Attendance</p>
          <p className="text-base text-[16px] capitalize font-semibold">
            Wednesday 27th, 2021
          </p>

          <span className="flex items-center justify-between w-[10vw]">
            <p className="text-[#000] capitalize text-sm">remote</p>
            <button className="bg-[#171717] text-[#fff] text-sm py-2 px-6 rounded-full">
              on-site
            </button>
          </span>
        </div>
        {/* second column */}
        <div className="flex flex-col self-end gap-3 rounded-xl bg-[#EBEFFA] p-4 w-full max-w-[220px]">
          <p className="text-sm text-center w-full text-[#545454]">
            Good Morning
          </p>

          {/* time display */}
          <div className="flex items-center justify-center gap-1">
            <span className="flex h-9 w-8 items-center justify-center rounded-md border border-[#D9D9D9] bg-white text-lg font-bold text-[#000]">
              0
            </span>
            <span className="flex h-9 w-8 items-center justify-center rounded-md border border-[#D9D9D9] bg-white text-lg font-bold text-[#000]">
              9
            </span>
            <span className="text-lg font-bold text-[#000]">:</span>
            <span className="flex h-9 w-8 items-center justify-center rounded-md border border-[#D9D9D9] bg-white text-lg font-bold text-[#000]">
              3
            </span>
            <span className="flex h-9 w-8 items-center justify-center rounded-md border border-[#D9D9D9] bg-white text-lg font-bold text-[#000]">
              0
            </span>
          </div>

          {/* clock in time pill */}
          <div className="flex items-center justify-center gap-1 self-center  border-y border-[#4069D0] bg-white px-4 py-2">
            <p className="text-xs text-[#878787]">Clock in time</p>
            <span className="text-xs font-medium text-[#545454]">00:00</span>
          </div>

          {/* clock in button */}
          <button className="w-full rounded-lg bg-[#4069D0] py-2 px-4 font-semibold text-white">
            Clock in
          </button>

          {/* status row */}
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={() => setActiveTab("status")}
              className={
                activeTab === "status"
                  ? "rounded-full bg-[#FAFAFA] px-4 py-1 text-sm font-sans font-semibold text-[#2898A4]"
                  : "text-sm text-[#545454] px-4 py-1 font-medium"
              }
            >
              Status
            </button>

            <button
              onClick={() => setActiveTab("present")}
              className={
                activeTab === "present"
                  ? "rounded-full bg-[#FAFAFA] px-4 py-1 text-sm font-medium text-[#2898A4]"
                  : "text-sm text-[#545454] px-4 py-1 font-medium"
              }
            >
              Present
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyAttendance;
