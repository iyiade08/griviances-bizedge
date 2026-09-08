import TimeOffRequest from "../Features/TimeoffFeatures/TimeOffRequest";
import TimeoffRecord from "../Features/TimeoffFeatures/TimeoffRecord";

const Timeoff = () => {
  return (
    <div className="p-2 flex gap-4">
      <TimeOffRequest />
      <TimeoffRecord />
    </div>
  );
};

export default Timeoff;
