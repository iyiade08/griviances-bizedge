import micheal from "../../assets/Benefitsicons/micheal.png";
const MyTeam = () => {
  const founders = [
    {
      name: "jordan micheal",
      role: "founder",
      avatar: micheal,
    },
    {
      name: "jordan micheal",
      role: "founder",
      avatar: micheal,
    },
    {
      name: "jordan micheal",
      role: "founder",
      avatar: micheal,
    },
    {
      name: "jordan micheal",
      role: "founder",
      avatar: micheal,
    },
  ];
  return (
    <div className=" flex flex-col w-[337px] rounded-xl border p-2 bg-[#fff] shadow-xl">
      <p className="text-[20px] font-bold capitalize">my teams</p>
      {founders.map((founder, index) => (
        <div
          key={`${founder.name}-${index}`}
          className="bg-[#E1E1E1]/50 py-2 flex mb-3 justify-between rounded-lg pl-3 mx-2 shadow-lg"
        >
          <span className="flex gap-2 items-center">
            <img
              src={founder.avatar}
              alt={founder.name}
              className="w-[36px] h-[36px] rounded-full object-cover"
            />
            <span className="flex items-start flex-col">
              <p className="text-[#171717]  font-sans capitalize text-[14px]  font-semibold">
                {founder.name}
              </p>
              <p className="text-[#171717] font-sans text-[12px]  capitalize">
                {founder.role}
              </p>
            </span>
          </span>
          <button className="bg-[#D6F2F5] font-sans text-[#545454] mr-6 px-4 my-3 rounded-lg font-semibold">
            contact
          </button>
        </div>
      ))}
    </div>
  );
};

export default MyTeam;
