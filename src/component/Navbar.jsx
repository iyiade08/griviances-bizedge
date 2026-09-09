import logo from "../assets/Navbaricon/bizedge-logo.png";
import bars from "../assets/Navbaricon/bars-icon.png";
import home from "../assets/Navbaricon/home-icon.png";
import notification from "../assets/Navbaricon/notification-icon.png";
import info from "../assets/Navbaricon/info-icon.png";
import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
const employeeLinks = [
  {
    name: "home",
    path: "/",
  },
  {
    name: "people",
    path: "/people",
  },
  {
    name: "timeoff",
    path: "/timeoff",
  },
  {
    name: "benefits",
    path: "/benefits",
  },
  {
    name: "documents",
    path: "/documents",
  },
  {
    name: "payslips",
    path: "/payslips",
  },
  {
    name: "performance review",
    path: "/performance-review",
  },
  {
    name: "complaints",
    path: "/submittedcomplaint",
  },
  {
    name: "assets",
    path: "/assets",
  },
  {
    name: "tasks",
    path: "/tasks",
  },
];

const HrLinks = [
  { name: "overview", path: "/hrpage" },
  { name: "complaints", path: "/hrcomplaint" },
];

const Navbar = () => {
  const { user } = useAuth();
  const navbarLinks = user?.is_hr ? HrLinks : employeeLinks;
  const linkClass = ({ isActive }) =>
    isActive
      ? "font-normal font-semibold text-[16px] capitalize bg-[#EAF8FA] text-[#2898A4] border-b-2 border-b-[#2898A4] pb-1 px-3 rounded-t-xl"
      : "text-[#878787] font-normal font-semibold text-[16px] capitalize p-[10px]";

  return (
    <nav className=" flex flex-col fixed top-0 left-0 right-0 z-50 gap-4 max-w-[1350px] mx-auto bg-[#fff]">
      {/* logo part */}
      <div className="flex justify-between items-center shadow-sm  pb-3 px-3 p-2 mt-3">
        <img src={logo} alt="bizedge" />

        <div className="flex items-center">
          <div className="flex gap-8 items-center">
            <Link to="#">
              <img
                src={home}
                alt="home-icon"
                className=" w-[23px] h-[23px] text-[#A8A8A8]"
              />
            </Link>
            <Link to="#">
              <img
                src={bars}
                alt="home-icon"
                className="text-[#A8A8A8] w-[23px] h-[23px]"
              />
            </Link>
            <Link to="#">
              <img
                src={info}
                alt="home-icon"
                className="text-[#A8A8A8] w-[23px] h-[23px]"
              />
            </Link>
            <Link to="#" className="pr-6">
              <img
                src={notification}
                alt="home-icon"
                className="text-[#A8A8A8] w-[23px] h-[23px]"
              />
            </Link>
          </div>
          <div className="flex items-center border-l border-l-[#E1E1E1]  pl-6">
            <Link to="#">
              <span className="w-[23px] h-[23px] rounded-lg bg-[#FDEDCE] flex items-center justify-center font-semibold text-[#B8860B]">
                W
              </span>
            </Link>
          </div>
        </div>
      </div>
      {/* second part of the navbar */}
      <div className="flex justify-between items-center  w-[1185px]">
        {navbarLinks.map((link) => (
          <NavLink key={link.name} to={link.path} className={linkClass}>
            <span className="text-xl capitalize">{link.name}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
