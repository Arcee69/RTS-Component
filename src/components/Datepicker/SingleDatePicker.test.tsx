import { render, screen } from "@testing-library/react";
import { fireEvent } from "@testing-library/dom";
import "@testing-library/jest-dom";
import { describe, it, expect, vi } from "vitest";
import { SingleDatePicker } from "./SingleDatePicker";

describe("SingleDatePicker", () => {
  it("renders the input element", () => {
    render(<SingleDatePicker />);
    expect(screen.getByTestId("single-date-input")).toBeInTheDocument();
  });

  it("renders a label when provided", () => {
    render(<SingleDatePicker label="Date" />);
    expect(screen.getByText("Date")).toBeInTheDocument();
  });

  it("hides the calendar by default", () => {
    render(<SingleDatePicker />);
    expect(screen.queryByTestId("calendar-dropdown")).not.toBeInTheDocument();
  });

  it("opens when the input is clicked", () => {
    render(<SingleDatePicker />);
    fireEvent.click(screen.getByTestId("single-date-input"));
    expect(screen.getByTestId("calendar-dropdown")).toBeInTheDocument();
  });

  it("opens when the toggle button is clicked", () => {
    render(<SingleDatePicker />);
    fireEvent.click(screen.getByTestId("calendar-toggle"));
    expect(screen.getByTestId("calendar-dropdown")).toBeInTheDocument();
  });

  it("closes when a date is selected", () => {
    render(<SingleDatePicker value={new Date(2024, 5, 1)} />);
    fireEvent.click(screen.getByTestId("single-date-input"));
    fireEvent.click(screen.getByTestId("day-15"));
    expect(screen.queryByTestId("calendar-dropdown")).not.toBeInTheDocument();
  });

  it("toggles off when toggle button is clicked again", () => {
    render(<SingleDatePicker />);
    fireEvent.click(screen.getByTestId("single-date-input"));
    expect(screen.getByTestId("calendar-dropdown")).toBeInTheDocument();
    fireEvent.click(screen.getByTestId("calendar-toggle"));
    expect(screen.queryByTestId("calendar-dropdown")).not.toBeInTheDocument();
  });

  it("initializes with the given value", () => {
    const date = new Date(2024, 5, 15);
    render(<SingleDatePicker value={date} />);
    expect((screen.getByTestId("single-date-input") as HTMLInputElement).value).toBe(
      "15/06/2024"
    );
  });

  it("calls onChange with a valid date", () => {
    const handleChange = vi.fn();
    render(
      <SingleDatePicker onChange={handleChange} value={new Date(2024, 5, 1)} />
    );
    fireEvent.click(screen.getByTestId("single-date-input"));
    fireEvent.click(screen.getByTestId("day-15"));

    expect(handleChange).toHaveBeenCalled();
    const selected = handleChange.mock.lastCall?.[0] as Date;
    expect(selected).toBeDefined();
    expect(selected.getDate()).toBe(15);
    expect(selected.getMonth()).toBe(5);
    expect(selected.getFullYear()).toBe(2024);
  });

  it("navigates to the previous month", () => {
    render(<SingleDatePicker />);
    fireEvent.click(screen.getByTestId("single-date-input"));
    const before = screen.getByTestId("current-month-year").textContent;
    fireEvent.click(screen.getByTestId("prev-month"));
    expect(screen.getByTestId("current-month-year").textContent).not.toBe(before);
  });

  it("navigates to the next month", () => {
    render(<SingleDatePicker />);
    fireEvent.click(screen.getByTestId("single-date-input"));
    const before = screen.getByTestId("current-month-year").textContent;
    fireEvent.click(screen.getByTestId("next-month"));
    expect(screen.getByTestId("current-month-year").textContent).not.toBe(before);
  });

  it("does not open when disabled", () => {
    render(<SingleDatePicker disabled />);
    fireEvent.click(screen.getByTestId("single-date-input"));
    expect(screen.queryByTestId("calendar-dropdown")).not.toBeInTheDocument();
  });

  it("does not open when toggle button is clicked and disabled", () => {
    render(<SingleDatePicker disabled />);
    fireEvent.click(screen.getByTestId("calendar-toggle"));
    expect(screen.queryByTestId("calendar-dropdown")).not.toBeInTheDocument();
  });

  it("renders prev and next month placeholder days", () => {
    render(<SingleDatePicker />);
    fireEvent.click(screen.getByTestId("single-date-input"));
    expect(screen.getAllByTestId("prev-month-day").length).toBeGreaterThan(0);
    expect(screen.getAllByTestId("next-month-day").length).toBeGreaterThan(0);
  });

  it("displays today in the calendar", () => {
    render(<SingleDatePicker />);
    fireEvent.click(screen.getByTestId("single-date-input"));
    const today = new Date();
    expect(screen.getByTestId(`day-${today.getDate()}`)).toBeInTheDocument();
  });
});
