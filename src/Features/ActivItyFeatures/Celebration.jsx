import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import birthdayicon from "../../assets/celebrationicon/birthdayicon.png";
import micheal from "../../assets/celebrationicon/micheal.png";
import { useState, useRef, useLayoutEffect } from "react";

const Celebration = () => {
  const birthdays = [
    {
      name: "John Micheal",
      role: "Leader Designer",
      avatar: micheal,
      birthdayicon: birthdayicon,
      date: "jan 23",
    },
    {
      name: "John Micheal",
      role: "Leader Designer",
      avatar: micheal,
      birthdayicon: birthdayicon,
      date: "jan 23",
    },
    {
      name: "John Micheal",
      role: "Leader Designer",
      avatar: micheal,
      birthdayicon: birthdayicon,
      date: "jan 23",
    },
    {
      name: " Micheal",
      role: "Leader Designer",
      avatar: micheal,
      birthdayicon: birthdayicon,
      date: "jan 23",
    },
    {
      name: " lilly",
      role: "Leader Designer",
      avatar: micheal,
      birthdayicon: birthdayicon,
      date: "jan 23",
    },
  ];

  const VISIBLE_COUNT = 2;
  const GAP = 12; // must match the gap value below (gap-3 = 12px)

  const [activeIndex, setActiveIndex] = useState(0);
  const [translateY, setTranslateY] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState(null); // "next" | "prev"
  const [itemHeight, setItemHeight] = useState(0);

  const firstItemRef = useRef(null);

  // measure a single card's height so we know how far to slide
  useLayoutEffect(() => {
    if (firstItemRef.current) {
      setItemHeight(firstItemRef.current.offsetHeight);
    }
  }, []);

  const step = itemHeight + GAP;

  const next = () => {
    if (isAnimating || itemHeight === 0) return;
    setDirection("next");
    setIsAnimating(true);
    setTranslateY(-step); // slide the whole window up by one row
  };

  const previous = () => {
    if (isAnimating || itemHeight === 0) return;
    setDirection("prev");
    setIsAnimating(true);
    setTranslateY(step); // slide the whole window down by one row
  };

  // called when the CSS transition finishes
  const handleTransitionEnd = () => {
    if (!isAnimating) return;

    if (direction === "next") {
      setActiveIndex((prev) => (prev + 1) % birthdays.length);
    } else if (direction === "prev") {
      setActiveIndex(
        (prev) => (prev - 1 + birthdays.length) % birthdays.length,
      );
    }

    // snap back to 0 with no transition, now that activeIndex has shifted
    setIsAnimating(false);
    setDirection(null);
    setTranslateY(0);
  };

  // Render one extra card before and after the visible window so there's
  // something to reveal while sliding, in both directions.
  const getBirthdayAt = (offset) => {
    const index =
      (activeIndex + offset + birthdays.length * 10) % birthdays.length;
    return birthdays[index];
  };

  const renderList = Array.from(
    { length: VISIBLE_COUNT + 2 },
    (_, i) => getBirthdayAt(i - 1), // start one before activeIndex
  );

  return (
    <div className=" flex flex-col p-2 space-y-2 bg-[#fff] border w-[350px] shadow-lg rounded-lg">
      <p className="font-bold text-[#000] text-[20px] capitalize">
        celebration
      </p>
      <div className="bg-[#E1E1E1] h-12 rounded-full flex items-center mx-2">
        <span className="bg-[#fff] text-[#000] ml-2 capitalize  text-base font-sans font-semibold py-2 px-6 rounded-full text-center">
          birthday
        </span>
      </div>
      <div className="flex flex-col mt-10 w-full ">
        <div className="flex justify-between p-2 z-10 mb-2 bg-[#fff]">
          <p className="text-[#878787] font-sans text-[14px] capitalize">
            Today
          </p>
          <button onClick={next}>
            <FaChevronUp className="w-[9px] h-[16px] text-[#000]" />
          </button>
        </div>

        {/* viewport - clips everything outside the visible window */}
        <div
          className="overflow-hidden"
          style={{ height: itemHeight ? step * VISIBLE_COUNT - GAP : "auto" }}
        >
          {/* sliding track - starts shifted up by one row so the "extra"
              top card sits just out of view, then translateY moves it */}
          <div
            className="flex flex-col gap-3"
            style={{
              transform: `translateY(${-step + translateY}px)`,
              transition: isAnimating ? "transform 300ms ease-in-out" : "none",
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {renderList.map((birthday, index) => (
              <div
                key={`${birthday.name}-${birthday.date}-${index}`}
                ref={index === 0 ? firstItemRef : null}
                className="bg-[#EBEFFA] flex p-4 justify-between border mx-2 rounded-lg items-center"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={birthday.avatar}
                    alt={birthday.name}
                    className="w-[36px] h-[36px] object-cover rounded-full ring-0"
                  />
                  <span className="flex flex-col">
                    <p className="text-[14px] font-sans font-bold text-[#545454] capitalize">
                      {birthday.name}
                    </p>
                    <p className="text-[10px] font-sans font-semibold  font-base text-[#545454] capitalize">
                      {birthday.role}
                    </p>
                  </span>
                </div>
                <div className="flex flex-col items-center pr-2">
                  <img
                    src={birthday.birthdayicon}
                    alt="birthday icon"
                    className="text-[#545454] w-6 h-6"
                  />
                  <p className="text-[#171717] text-base capitalize">
                    {birthday.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between py-2 bg-[#fff] z-10">
          <p className="text-[#878787] text-[14px] capitalize">
            Upcoming Birthdays
          </p>
          <button onClick={previous}>
            <FaChevronDown className="w-[9px] h-[16px] text-[#000]" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Celebration;
