import { useState } from "react";
import CalendarHeader from "./CalendarHeader";
import CalendarGrid from "./CalendarGrid";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const event = {
    newevent: [
      { id: 1, title: "some work..- metting" },
      { id: 2, title: "some work..- gym" },
      { id: 3, title: "some work..- workout" },
    ],
  };

  const [events] = useState(event);
  const handlePrev = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };
  const handleNext = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  return (
  <>
    <div>
      <CalendarHeader
        currentDate={currentDate}
        handlePrev={handlePrev}
        handleNext={handleNext}
        handleToday={handleToday}
      />

      {/* <CalendarGrid currentDate={currentDate} /> */}
    </div>
  </>
  )
};

export default Calendar;
