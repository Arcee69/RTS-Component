import { render, fireEvent } from "@testing-library/react";
import { screen } from "@testing-library/dom";
import "@testing-library/jest-dom";
import { describe, expect, it, vi } from "vitest";
import { Pagination } from "./Pagination";

describe("Pagination component", () => {
  const defaultProps = {
    currentPage: 1,
    totalItems: 45,
    itemsPerPage: 10,
    onPageChange: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the pagination component", () => {
    render(<Pagination {...defaultProps} />);

    expect(screen.getByTestId("pagination")).toBeInTheDocument();
  });

  it("displays correct page info", () => {
    render(<Pagination {...defaultProps} />);

    expect(screen.getByTestId("page-info")).toHaveTextContent("1 – 10 of 45");
  });

  it("displays correct page info for middle page", () => {
    render(<Pagination {...defaultProps} currentPage={3} />);

    expect(screen.getByTestId("page-info")).toHaveTextContent("21 – 30 of 45");
  });

  it("displays correct page info for last page", () => {
    render(<Pagination {...defaultProps} currentPage={5} />);

    expect(screen.getByTestId("page-info")).toHaveTextContent("41 – 45 of 45");
  });

  it("renders previous and next buttons", () => {
    render(<Pagination {...defaultProps} />);

    expect(screen.getByTestId("prev-button")).toBeInTheDocument();
    expect(screen.getByTestId("next-button")).toBeInTheDocument();
  });

  it("disables previous button on first page", () => {
    render(<Pagination {...defaultProps} currentPage={1} />);

    expect(screen.getByTestId("prev-button")).toBeDisabled();
  });

  it("disables next button on last page", () => {
    render(<Pagination {...defaultProps} currentPage={5} />);

    expect(screen.getByTestId("next-button")).toBeDisabled();
  });

  it("enables both buttons on middle page", () => {
    render(<Pagination {...defaultProps} currentPage={3} />);

    expect(screen.getByTestId("prev-button")).not.toBeDisabled();
    expect(screen.getByTestId("next-button")).not.toBeDisabled();
  });

  it("calls onPageChange with previous page when previous button is clicked", () => {
    const onPageChange = vi.fn();
    render(
      <Pagination {...defaultProps} currentPage={3} onPageChange={onPageChange} />
    );

    fireEvent.click(screen.getByTestId("prev-button"));

    expect(onPageChange).toHaveBeenCalledTimes(1);
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it("calls onPageChange with next page when next button is clicked", () => {
    const onPageChange = vi.fn();
    render(
      <Pagination {...defaultProps} currentPage={3} onPageChange={onPageChange} />
    );

    fireEvent.click(screen.getByTestId("next-button"));

    expect(onPageChange).toHaveBeenCalledTimes(1);
    expect(onPageChange).toHaveBeenCalledWith(4);
  });

  it("does not call onPageChange when previous button is clicked on first page", () => {
    const onPageChange = vi.fn();
    render(
      <Pagination {...defaultProps} currentPage={1} onPageChange={onPageChange} />
    );

    fireEvent.click(screen.getByTestId("prev-button"));

    expect(onPageChange).not.toHaveBeenCalled();
  });

  it("does not call onPageChange when next button is clicked on last page", () => {
    const onPageChange = vi.fn();
    render(
      <Pagination {...defaultProps} currentPage={5} onPageChange={onPageChange} />
    );

    fireEvent.click(screen.getByTestId("next-button"));

    expect(onPageChange).not.toHaveBeenCalled();
  });

  it("renders rows per page selector when onItemsPerPageChange is provided", () => {
    const onItemsPerPageChange = vi.fn();
    render(
      <Pagination {...defaultProps} onItemsPerPageChange={onItemsPerPageChange} />
    );

    expect(screen.getByText("Rows per page")).toBeInTheDocument();
    expect(screen.getByTestId("rows-per-page-button")).toBeInTheDocument();
  });

  it("does not render rows per page selector when onItemsPerPageChange is not provided", () => {
    render(<Pagination {...defaultProps} />);

    expect(screen.queryByText("Rows per page")).not.toBeInTheDocument();
    expect(screen.queryByTestId("rows-per-page-button")).not.toBeInTheDocument();
  });

  it("displays current items per page value", () => {
    const onItemsPerPageChange = vi.fn();
    render(
      <Pagination
        {...defaultProps}
        itemsPerPage={20}
        onItemsPerPageChange={onItemsPerPageChange}
      />
    );

    expect(screen.getByTestId("rows-per-page-button")).toHaveTextContent("20");
  });

  it("opens dropdown when rows per page button is clicked", () => {
    const onItemsPerPageChange = vi.fn();
    render(
      <Pagination {...defaultProps} onItemsPerPageChange={onItemsPerPageChange} />
    );

    fireEvent.click(screen.getByTestId("rows-per-page-button"));

    expect(screen.getByTestId("rows-per-page-dropdown")).toBeInTheDocument();
  });

  it("displays default items per page options", () => {
    const onItemsPerPageChange = vi.fn();
    render(
      <Pagination {...defaultProps} onItemsPerPageChange={onItemsPerPageChange} />
    );

    fireEvent.click(screen.getByTestId("rows-per-page-button"));

    expect(screen.getByTestId("rows-option-10")).toBeInTheDocument();
    expect(screen.getByTestId("rows-option-20")).toBeInTheDocument();
    expect(screen.getByTestId("rows-option-50")).toBeInTheDocument();
    expect(screen.getByTestId("rows-option-100")).toBeInTheDocument();
  });

  it("displays custom items per page options", () => {
    const onItemsPerPageChange = vi.fn();
    render(
      <Pagination
        {...defaultProps}
        onItemsPerPageChange={onItemsPerPageChange}
        itemsPerPageOptions={[5, 15, 25]}
      />
    );

    fireEvent.click(screen.getByTestId("rows-per-page-button"));

    expect(screen.getByTestId("rows-option-5")).toBeInTheDocument();
    expect(screen.getByTestId("rows-option-15")).toBeInTheDocument();
    expect(screen.getByTestId("rows-option-25")).toBeInTheDocument();
    expect(screen.queryByTestId("rows-option-10")).not.toBeInTheDocument();
  });

  it("calls onItemsPerPageChange when an option is selected", () => {
    const onItemsPerPageChange = vi.fn();
    render(
      <Pagination {...defaultProps} onItemsPerPageChange={onItemsPerPageChange} />
    );

    fireEvent.click(screen.getByTestId("rows-per-page-button"));
    fireEvent.click(screen.getByTestId("rows-option-20"));

    expect(onItemsPerPageChange).toHaveBeenCalledTimes(1);
    expect(onItemsPerPageChange).toHaveBeenCalledWith(20);
  });

  it("closes dropdown after selecting an option", () => {
    const onItemsPerPageChange = vi.fn();
    render(
      <Pagination {...defaultProps} onItemsPerPageChange={onItemsPerPageChange} />
    );

    fireEvent.click(screen.getByTestId("rows-per-page-button"));
    expect(screen.getByTestId("rows-per-page-dropdown")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("rows-option-20"));
    expect(screen.queryByTestId("rows-per-page-dropdown")).not.toBeInTheDocument();
  });

  it("closes dropdown when clicking outside", () => {
    const onItemsPerPageChange = vi.fn();
    render(
      <Pagination {...defaultProps} onItemsPerPageChange={onItemsPerPageChange} />
    );

    fireEvent.click(screen.getByTestId("rows-per-page-button"));
    expect(screen.getByTestId("rows-per-page-dropdown")).toBeInTheDocument();

    fireEvent.mouseDown(document.body);
    expect(screen.queryByTestId("rows-per-page-dropdown")).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(<Pagination {...defaultProps} className="custom-pagination" />);

    expect(screen.getByTestId("pagination")).toHaveClass("custom-pagination");
  });

  it("handles single page correctly", () => {
    render(<Pagination {...defaultProps} totalItems={5} itemsPerPage={10} />);

    expect(screen.getByTestId("page-info")).toHaveTextContent("1 – 5 of 5");
    expect(screen.getByTestId("prev-button")).toBeDisabled();
    expect(screen.getByTestId("next-button")).toBeDisabled();
  });

  it("handles exact page boundary correctly", () => {
    render(<Pagination {...defaultProps} totalItems={30} itemsPerPage={10} />);

    expect(screen.getByTestId("page-info")).toHaveTextContent("1 – 10 of 30");
  });

  it("has correct aria-labels for navigation buttons", () => {
    render(<Pagination {...defaultProps} />);

    expect(screen.getByTestId("prev-button")).toHaveAttribute(
      "aria-label",
      "Previous page"
    );
    expect(screen.getByTestId("next-button")).toHaveAttribute(
      "aria-label",
      "Next page"
    );
  });

  it("highlights current items per page option", () => {
    const onItemsPerPageChange = vi.fn();
    render(
      <Pagination
        {...defaultProps}
        itemsPerPage={10}
        onItemsPerPageChange={onItemsPerPageChange}
      />
    );

    fireEvent.click(screen.getByTestId("rows-per-page-button"));

    const option10 = screen.getByTestId("rows-option-10");
    expect(option10).toHaveClass("bg-PURPLE-100/10");
    expect(option10).toHaveClass("text-PURPLE-100");
  });

  it("toggles dropdown open and closed", () => {
    const onItemsPerPageChange = vi.fn();
    render(
      <Pagination {...defaultProps} onItemsPerPageChange={onItemsPerPageChange} />
    );

    // Open dropdown
    fireEvent.click(screen.getByTestId("rows-per-page-button"));
    expect(screen.getByTestId("rows-per-page-dropdown")).toBeInTheDocument();

    // Close dropdown
    fireEvent.click(screen.getByTestId("rows-per-page-button"));
    expect(screen.queryByTestId("rows-per-page-dropdown")).not.toBeInTheDocument();
  });
});
