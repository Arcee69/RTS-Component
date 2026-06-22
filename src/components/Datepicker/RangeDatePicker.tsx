import { useState, useRef, useEffect } from "react";

interface RangeDatePickerProps {
  startDate?: Date | null;
  endDate?: Date | null;
  onRangeChange?: (start: Date | null, end: Date | null) => void;
  placeholder?: string;
  label?: string;
  className?: string;
  disabled?: boolean;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const WEEK_DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const getDaysInMonth = (year: number, month: number) =>
  new Date(year, month + 1, 0).getDate();

const getFirstDayOfMonth = (year: number, month: number) =>
  new Date(year, month, 1).getDay();

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const pad = (n: number) => String(n).padStart(2, "0");

const formatDate = (date: Date) =>
  `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;

const RangeDatePicker = ({
  startDate,
  endDate,
  onRangeChange,
  placeholder = "DD/MM/YYYY - DD/MM/YYYY",
  label,
  className = "",
  disabled = false,
}: RangeDatePickerProps) => {
  const today = new Date();
  const defaultStart = startDate ?? today;
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [selectingEnd, setSelectingEnd] = useState(false);
  const [displayed, setDisplayed] = useState({
    month: defaultStart.getMonth(),
    year: defaultStart.getFullYear(),
  });
  const [inputValue, setInputValue] = useState(() => {
    if (startDate && endDate) {
      return `${formatDate(startDate)} - ${formatDate(endDate)}`;
    }
    return "";
  });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (startDate && endDate) {
      setInputValue(`${formatDate(startDate)} - ${formatDate(endDate)}`);
    } else if (startDate) {
      setInputValue(`${formatDate(startDate)} - `);
    } else {
      setInputValue("");
    }
  }, [startDate, endDate]);

  useEffect(() => {
    const onDocClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const selectDate = (day: number, calendarMonth: number, calendarYear: number) => {
    const date = new Date(calendarYear, calendarMonth, day);

    if (!selectingEnd || !startDate) {
      setSelectingEnd(true);
      onRangeChange?.(date, null);
      setDisplayed({ month: calendarMonth, year: calendarYear });
    } else {
      let finalStart = startDate;
      let finalEnd = date;

      if (date < startDate) {
        finalStart = date;
        finalEnd = startDate;
      }

      onRangeChange?.(finalStart, finalEnd);
      setSelectingEnd(false);
      setIsOpen(false);
    }
  };

  const prevMonth = () => {
    setDisplayed((prev) => {
      if (prev.month === 0) {
        return { month: 11, year: prev.year - 1 };
      }
      return { month: prev.month - 1, year: prev.year };
    });
  };

  const nextMonth = () => {
    setDisplayed((prev) => {
      if (prev.month === 11) {
        return { month: 0, year: prev.year + 1 };
      }
      return { month: prev.month + 1, year: prev.year };
    });
  };

  const isInRange = (date: Date) => {
    if (!startDate || !endDate) return false;
    const min = startDate < endDate ? startDate : endDate;
    const max = startDate < endDate ? endDate : startDate;
    return date >= min && date <= max;
  };

  const renderMonth = (monthOffset: number) => {
    const monthOffsetFinal =
      displayed.month + monthOffset === 12
        ? { month: 0, year: displayed.year + 1 }
        : displayed.month + monthOffset === 13
        ? { month: 1, year: displayed.year + 1 }
        : { month: displayed.month + monthOffset, year: displayed.year };
    const calendarYear = displayed.month + monthOffset > 11 ? displayed.year + 1 : displayed.year;
    const correctMonth =
      displayed.month + monthOffset > 11
        ? displayed.month + monthOffset - 12
        : displayed.month + monthOffset;

    const daysInMonth = getDaysInMonth(calendarYear, correctMonth);
    const firstDay = getFirstDayOfMonth(calendarYear, correctMonth);
    const prevMonthDaysCount = getDaysInMonth(
      correctMonth === 0 ? calendarYear - 1 : calendarYear,
      correctMonth === 0 ? 11 : correctMonth - 1
    );
    const total = firstDay + daysInMonth;
    const remaining = total % 7 === 0 ? 0 : 7 - (total % 7);

    return (
      <div
        data-testid={`calendar-month-${monthOffset === -1 ? "left" : "right"}`}
        key={`${calendarYear}-${correctMonth}`}
      >
        <div className="grid grid-cols-7 gap-1">
          {WEEK_DAYS.map((day) => (
            <div
              key={day}
              className="text-center text-xs text-gray-400 py-1"
            >
              {day}
            </div>
          ))}

          {Array.from({ length: firstDay }).map((_, i) => {
            const day = prevMonthDaysCount - firstDay + 1 + i;
            return (
              <button
                key={`prev-${monthOffset}-${day}`}
                disabled
                data-testid={`prev-month-${monthOffset}-${day}`}
                className={`p-2 text-center rounded text-sm cursor-default ${
                  monthOffset === -1 ? "prev-month-day" : ""
                }`}
              >
                {day}
              </button>
            );
          })}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const date = new Date(calendarYear, correctMonth, day);
            const isToday = isSameDay(date, today);
            const isStart = startDate ? isSameDay(date, startDate) : false;
            const isEnd = endDate ? isSameDay(date, endDate) : false;
            const inRange = !isStart && !isEnd && isInRange(date);
            const isSelected = isStart || isEnd;
            const isWeekend = date.getDay() === 0 || date.getDay() === 6;

            let className =
              "p-2 text-center text-sm rounded transition hover:scale-105";
            if (isSelected) className += " bg-purple-600 text-white font-medium";
            else if (inRange) className += " bg-purple-300 text-white";
            else if (isToday)
              className += " border border-purple-600 text-purple-600 font-medium";
            else if (isWeekend) className += " text-red-300";
            else className += " text-gray-800";

            return (
              <button
                key={`day-${monthOffset}-${day}`}
                data-testid={`day-${monthOffset}-${day}`}
                className={className}
                onClick={() => selectDate(day, correctMonth, calendarYear)}
                onMouseEnter={() => setHoveredDate(date)}
                onMouseLeave={() => setHoveredDate(null)}
              >
                {day}
              </button>
            );
          })}

          {Array.from({ length: remaining }).map((_, i) => {
            const day = i + 1;
            return (
              <button
                key={`next-${monthOffset}-${day}`}
                disabled
                data-testid={`next-month-${monthOffset}-${day}`}
                className={`p-2 text-center rounded text-gray-300 cursor-default ${
                  monthOffset === 1 ? "next-month-day" : ""
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className={`relative inline-block ${className}`} ref={containerRef} data-testid="range-datepicker">
      {label && (
        <label className="block text-sm font-sans mb-1 text-gray-700">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type="text"
          readOnly
          value={inputValue}
          placeholder={placeholder}
          disabled={disabled}
          data-testid="range-date-input"
          className="border border-purple-600 rounded p-2 pr-10 w-72 bg-white"
          onClick={() => !disabled && setIsOpen((prev) => !prev)}
        />
        <button
          type="button"
          disabled={disabled}
          data-testid="calendar-toggle"
          className="absolute right-2 top-1/2 -translate-y-1/2"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen((prev) => !prev);
          }}
        >
          📅
        </button>
      </div>

      {isOpen && (
        <div
          data-testid="range-calendar-dropdown"
          className="absolute top-full left-0 z-50 mt-1 bg-white border rounded-xl shadow-lg p-4 w-fit"
        >
          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <button
                  type="button"
                  data-testid="left-prev-month"
                  className="p-1 rounded hover:bg-purple-100"
                  onClick={prevMonth}
                >
                  ‹
                </button>
                <span
                  data-testid="left-month-year"
                  className="font-sans font-semibold"
                >
                  {MONTHS[displayed.month]} {displayed.year}
                </span>
                <div className="w-7" />
              </div>
              {renderMonth(-1)}
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-7" />
                <span
                  data-testid="right-month-year"
                  className="font-sans font-semibold"
                >
                  {MONTHS[
                    displayed.month === 11 ? 0 : displayed.month + 1
                  ]}{" "}
                  {displayed.month === 11 ? displayed.year + 1 : displayed.year}
                </span>
                <button
                  type="button"
                  data-testid="right-next-month"
                  className="p-1 rounded hover:bg-purple-100"
                  onClick={nextMonth}
                >
                  ›
                </button>
              </div>
              {renderMonth(1)}
            </div>
          </div>

          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              data-testid="apply-range"
              className="px-4 py-1 bg-purple-600 text-white rounded text-sm"
              onClick={() => {
                setIsOpen(false);
                setSelectingEnd(false);
              }}
            >
              Apply
            </button>
            <button
              type="button"
              data-testid="clear-range"
              className="px-4 py-1 border rounded text-sm"
              onClick={() => {
                onRangeChange?.(null, null);
                setSelectingEnd(false);
                setIsOpen(false);
                setInputValue("");
              }}
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export { RangeDatePicker };
