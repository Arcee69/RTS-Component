import { render, screen } from "@testing-library/react";
import { fireEvent } from "@testing-library/dom";
import "@testing-library/jest-dom";
import { describe, it, expect, vi } from "vitest";
import { RangeDatePicker } from "./RangeDatePicker";

describe("RangeDatePicker", () => {
  it("renders the input element", () => {
    render(<RangeDatePicker />);
    expect(screen.getByTestId("range-date-input")).toBeInTheDocument();
  });

  it("renders a label when provided", () => {
    render(<RangeDatePicker label="Range" />);
    expect(screen.getByText("Range")).toBeInTheDocument();
  });

  it("hides the calendar by default", () => {
    render(<RangeDatePicker />);
    expect(screen.queryByTestId("range-calendar-dropdown")).not.toBeInTheDocument();
  });

  it("opens when the input is clicked", () => {
    render(<RangeDatePicker />);
    fireEvent.click(screen.getByTestId("range-date-input"));
    expect(screen.getByTestId("range-calendar-dropdown")).toBeInTheDocument();
  });

  it("renders two month panels when opened", () => {
    render(<RangeDatePicker />);
    fireEvent.click(screen.getByTestId("range-date-input"));
    expect(screen.getByTestId("left-month-year")).toBeInTheDocument();
    expect(screen.getByTestId("right-month-year")).toBeInTheDocument();
  });

  it("calls onRangeChange with start and null on first click", () => {
    const handleChange = vi.fn();
    render(<RangeDatePicker onRangeChange={handleChange} />);
    fireEvent.click(screen.getByTestId("range-date-input"));
    fireEvent.click(screen.getByTestId("day--1-10"));

    expect(handleChange).toHaveBeenCalled();
    const [start, end] = handleChange.mock.lastCall ?? [];
    expect(start).toBeTruthy();
    expect(end).toBeNull();
  });

  it("displays a pre-selected range in the input", () => {
    const start = new Date(2024, 5, 5);
    const end = new Date(2024, 5, 10);
    render(<RangeDatePicker startDate={start} endDate={end} />);
    expect(
      (screen.getByTestId("range-date-input") as HTMLInputElement).value
    ).toBe("05/06/2024 - 10/06/2024");
  });

  it("does not open when disabled", () => {
    render(<RangeDatePicker disabled />);
    fireEvent.click(screen.getByTestId("range-date-input"));
    expect(screen.queryByTestId("range-calendar-dropdown")).not.toBeInTheDocument();
  });

  it("does not open when toggle button is clicked and disabled", () => {
    render(<RangeDatePicker disabled />);
    fireEvent.click(screen.getByTestId("calendar-toggle"));
    expect(screen.queryByTestId("range-calendar-dropdown")).not.toBeInTheDocument();
  });

  it("renders Apply and Clear buttons", () => {
    render(<RangeDatePicker />);
    fireEvent.click(screen.getByTestId("range-date-input"));
    expect(screen.getByTestId("apply-range")).toBeInTheDocument();
    expect(screen.getByTestId("clear-range")).toBeInTheDocument();
  });

  it("renders prev and next month placeholder days", () => {
    render(<RangeDatePicker />);
    fireEvent.click(screen.getByTestId("range-date-input"));
    expect(screen.getAllByTestId(/prev-month--1-\d+/).length).toBeGreaterThan(0);
    expect(screen.getAllByTestId(/next-month-1-\d+/).length).toBeGreaterThan(0);
  });

  it("exposes toggling via the input and toggle button", () => {
    render(<RangeDatePicker />);
    fireEvent.click(screen.getByTestId("range-date-input"));
    expect(screen.getByTestId("range-calendar-dropdown")).toBeInTheDocument();
    fireEvent.click(screen.getByTestId("calendar-toggle"));
    expect(screen.queryByTestId("range-calendar-dropdown")).not.toBeInTheDocument();
  });
});
