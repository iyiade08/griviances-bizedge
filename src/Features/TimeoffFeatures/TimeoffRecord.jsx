import { useState } from "react";
import micheal from "../../assets/celebrationicon/micheal.png";

const TimeoffRecord = () => {
  const timeoffRecords = [
    {
      id: 1,
      name: "john micheal",
      avatar: micheal,
      role: "lead designer",
      timestamp: "(2 Days)",
      startday: "jan 23",
      endday: "jan 25, 2022",
    },
    {
      id: 2,
      name: "john micheal",
      avatar: micheal,
      role: "lead designer",
      timestamp: "(2 Days)",
      startday: "jan 23",
      endday: "jan 25, 2022",
    },
    {
      id: 3,
      name: "john micheal",
      avatar: micheal,
      role: "lead designer",
      timestamp: "(2 Days)",
      startday: "jan 23",
      endday: "jan 25, 2022",
    },
  ];

  const [activeTab, setActiveTab] = useState("upcoming");

  return (
    <div className="flex flex-col w-[350px] border bg-[#fff] shadow-xl rounded-xl px-2">
      <div className="flex justify-between p-2 items-center">
        <p className="text-[#000] text-[20px] font-bold capitalize">
          timeoff record{" "}
        </p>
        <button>
          <p className="text-[10px] text-[#2898A4] capitalize">
            view all record
          </p>
        </button>
      </div>

      <div className="h-12 flex justify-between mb-2 border p-1 bg-[#E1E1E1] rounded-full">
        <button
          onClick={() => setActiveTab("upcoming")}
          className={
            activeTab === "upcoming"
              ? "flex items-center font-semibold py-2 px-6 bg-[#fff] rounded-full gap-1"
              : "font-bold text-[#000] border flex items-center px-2 ml-4"
          }
        >
          <p className="text-[#000] ">upcoming</p>
          <span className="w-6 h-6 rounded-full text-sm font bg-[#FF6666] text-[#fff] flex items-center justify-center">
            3
          </span>
        </button>
        <button
          onClick={() => setActiveTab("ongoing")}
          className={
            activeTab === "ongoing"
              ? "flex items-center font-semibold py-2 px-6 bg-[#fff] rounded-full gap-1"
              : "font-bold text-[#000] flex items-center px-2 mr-4"
          }
        >
          <p className="text-[#000] ">ongoing</p>
          <span className="w-6 h-6 rounded-full text-sm bg-[#FF6666] font-sans text-[#fff] flex items-center justify-center">
            3
          </span>
        </button>
      </div>

      {/* Wrapper with gap so cards don't visually merge */}
      <div className="flex flex-col gap-3 pb-3">
        {timeoffRecords.map((timeoffRecord) => (
          <div
            key={timeoffRecord.id}
            className="flex flex-col bg-[#FEF6E6] gap-2 rounded-lg p-3"
          >
            <div className="flex justify-between border-b border-[#FDEDCE] pb-2">
              <div className="flex items-center gap-3">
                <img
                  src={timeoffRecord.avatar}
                  className="w-[36px] h-[36px] ring-0 object-cover rounded-full"
                />
                <span className="flex flex-col items-start">
                  <p className="text-[14px]  font-sans font-semibold capitalize text-[#000]">
                    {timeoffRecord.name}
                  </p>
                  <p className="text-sm font-sans font-semibold capitalize text-[#545454]">
                    {timeoffRecord.role}
                  </p>
                </span>
              </div>
              <span className="bg-[#FCDC9C] capitalize text-[#946405] px-6 rounded-full my-2 font-bold mr-6 flex items-center justify-center text-xs">
                {timeoffRecord.timestamp}
              </span>
            </div>

            <div className="flex">
              <span className="flex gap-1 capitalize text-[10px]">
                <p className="text-[#545454] border-r border-r-[#878787] pr-2">
                  Start Date: <strong>{timeoffRecord.startday}</strong>
                </p>
                <p className="text-[#545454] font-sans pl-1">
                  End Date: <strong>{timeoffRecord.endday}</strong>
                </p>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimeoffRecord;
