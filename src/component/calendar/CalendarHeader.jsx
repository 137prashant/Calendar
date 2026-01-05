const CalendarHeader = ({currentDate,handlePrev,handleNext,handleToday}) =>{

    return (
        <>
        <button onClick={handlePrev}>
        back
        </button>
        <div>
            {/* {currentDate.toLocalString("default", {month: "long"})}{" "} */}
            {currentDate.getFullYear()}
        </div>
        </>
    )
}

export default CalendarHeader