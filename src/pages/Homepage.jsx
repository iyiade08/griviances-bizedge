import Welcome from "../component/Welcome";
import Activity from "../component/Activity";
import Timeoff from "../component/Timeoff";
import Benefits from "../component/Benefits";

const Homepage = () => {
  return (
    <div className="flex flex-col min-h-screen gap-4 p-2 genLayout mt-[120px]">
      <Welcome />
      <Activity />
      <Timeoff />
      <Benefits />
    </div>
  );
};

export default Homepage;
