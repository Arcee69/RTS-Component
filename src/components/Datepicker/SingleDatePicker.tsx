import { useState, useRef, useEffect } from "react";

interface SingleDatePickerProps {
  value?: Date | null;
  onChange?: (date: Date | null) => void;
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

const SingleDatePicker = ({
  value,
  onChange,
  placeholder = "DD/MM/YYYY",
  label,
  className = "",
  disabled = false,
}: SingleDatePickerProps) => {
  const today = new Date();

  const base = value ?? today;
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [displayed, setDisplayed] = useState({
    month: base.getMonth(),
    year: base.getFullYear(),
  });
  const [inputValue, setInputValue] = useState(() =>
    value ? formatDate(value) : ""
  );
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputValue(value ? formatDate(value) : "");
  }, [value]);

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

  const selectDate = (day: number) => {
    const date = new Date(displayed.year, displayed.month, day);
    setInputValue(formatDate(date));
    onChange?.(date);
    setIsOpen(false);
  };

  const daysInMonth = getDaysInMonth(displayed.year, displayed.month);
  const firstDay = getFirstDayOfMonth(displayed.year, displayed.month);
  const prevMonthDaysCount = getDaysInMonth(
    displayed.month === 0 ? displayed.year - 1 : displayed.year,
    displayed.month === 0 ? 11 : displayed.month - 1
  );
  const total = firstDay + daysInMonth;
  const remaining = total % 7 === 0 ? 0 : 7 - (total % 7);

  return (
    <div
      className={`relative inline-block ${className}`}
      ref={containerRef}
      data-testid="single-datepicker"
    >
      {label && (
        <label className="block text-sm font-sans mb-1 text-gray-700">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          readOnly
          value={inputValue}
          placeholder={placeholder}
          disabled={disabled}
          data-testid="single-date-input"
          className="border border-purple-600 rounded p-2 pr-10 w-64 bg-white"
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
          data-testid="calendar-dropdown"
          className="absolute top-full left-0 z-50 mt-1 bg-white border rounded-xl shadow-lg p-4 w-72"
        >
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              data-testid="prev-month"
              className="p-1 rounded hover:bg-purple-100"
              onClick={() =>
                setDisplayed((prev) => {
                  if (prev.month === 0) {
                    return { month: 11, year: prev.year - 1 };
                  }
                  return { month: prev.month - 1, year: prev.year };
                })
              }
            >
              ‹
            </button>
            <span
              data-testid="current-month-year"
              className="font-sans font-semibold"
            >
              {MONTHS[displayed.month]} {displayed.year}
            </span>
            <button
              type="button"
              data-testid="next-month"
              className="p-1 rounded hover:bg-purple-100"
              onClick={() =>
                setDisplayed((prev) => {
                  if (prev.month === 11) {
                    return { month: 0, year: prev.year + 1 };
                  }
                  return { month: prev.month + 1, year: prev.year };
                })
              }
            >
              ›
            </button>
          </div>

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
                  key={`prev-${day}`}
                  disabled
                  data-testid="prev-month-day"
                  className="p-2 text-center text-gray-300 rounded cursor-default"
                >
                  {day}
                </button>
              );
            })}

            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const date = new Date(displayed.year, displayed.month, day);
              const isToday = isSameDay(date, today);
              const isSelected =
                !!value && isSameDay(date, value);
              const isHovered = !!hoveredDate && isSameDay(date, hoveredDate);
              const isWeekend = date.getDay() === 0 || date.getDay() === 6;

              let className =
                "p-2 text-center text-sm rounded transition hover:scale-105";
              if (isSelected) className += " bg-purple-600 text-white font-medium";
              else if (isHovered) className += " bg-purple-300 text-white";
              else if (isToday)
                className += " border border-purple-600 text-purple-600 font-medium";
              else if (isWeekend) className += " text-red-300";
              else className += " text-gray-800";

              return (
                <button
                  key={`day-${day}`}
                  data-testid={`day-${day}`}
                  data-disabled="false"
                  className={className}
                  onClick={() => selectDate(day)}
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
                  key={`next-${day}`}
                  disabled
                  data-testid="next-month-day"
                  className="p-2 text-center text-gray-300 rounded cursor-default"
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export { SingleDatePicker };
