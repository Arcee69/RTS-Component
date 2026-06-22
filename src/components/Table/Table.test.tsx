import { render, fireEvent } from "@testing-library/react";
import { screen } from "@testing-library/dom";
import "@testing-library/jest-dom";
import { describe, expect, it, vi } from "vitest";
import { Table } from "./Table";
import type { Column } from "./Table";

interface TestData {
  id: string;
  name: string;
  email: string;
  status: string;
}

const mockData: TestData[] = [
  { id: "1", name: "John Doe", email: "john@example.com", status: "Active" },
  { id: "2", name: "Jane Smith", email: "jane@example.com", status: "Inactive" },
  { id: "3", name: "Bob Johnson", email: "bob@example.com", status: "Active" },
];

const mockColumns: Column<TestData>[] = [
  { key: "name", header: "Name" },
  { key: "email", header: "Email" },
  { key: "status", header: "Status" },
];

describe("Table component", () => {
  it("renders the table component", () => {
    render(<Table columns={mockColumns} data={mockData} />);

    expect(screen.getByTestId("table")).toBeInTheDocument();
  });

  it("renders table headers correctly", () => {
    render(<Table columns={mockColumns} data={mockData} />);

    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();
  });

  it("renders table data correctly", () => {
    render(<Table columns={mockColumns} data={mockData} />);

    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("john@example.com")).toBeInTheDocument();
    expect(screen.getByText("Jane Smith")).toBeInTheDocument();
    expect(screen.getByText("jane@example.com")).toBeInTheDocument();
    expect(screen.getByText("Bob Johnson")).toBeInTheDocument();
    expect(screen.getByText("bob@example.com")).toBeInTheDocument();
  });

  it("renders correct number of rows", () => {
    render(<Table columns={mockColumns} data={mockData} />);

    const rows = screen.getAllByTestId(/^table-row-/);
    expect(rows).toHaveLength(3);
  });

  it("displays empty message when data is empty", () => {
    render(<Table columns={mockColumns} data={[]} />);

    expect(screen.getByTestId("empty-message")).toBeInTheDocument();
    expect(screen.getByText("No data available")).toBeInTheDocument();
  });

  it("displays custom empty message", () => {
    render(
      <Table
        columns={mockColumns}
        data={[]}
        emptyMessage="No records found"
      />
    );

    expect(screen.getByText("No records found")).toBeInTheDocument();
  });

  it("calls onRowClick when a row is clicked", () => {
    const handleRowClick = vi.fn();
    render(
      <Table columns={mockColumns} data={mockData} onRowClick={handleRowClick} />
    );

    const firstRow = screen.getByTestId("table-row-0");
    fireEvent.click(firstRow);

    expect(handleRowClick).toHaveBeenCalledTimes(1);
    expect(handleRowClick).toHaveBeenCalledWith(mockData[0], 0);
  });

  it("renders custom cell content using render function", () => {
    const columnsWithRender: Column<TestData>[] = [
      { key: "name", header: "Name" },
      {
        key: "status",
        header: "Status",
        render: (item) => (
          <span data-testid="custom-status">{item.status.toUpperCase()}</span>
        ),
      },
    ];

    render(<Table columns={columnsWithRender} data={mockData} />);

    const customStatuses = screen.getAllByTestId("custom-status");
    expect(customStatuses).toHaveLength(3);
    expect(customStatuses[0]).toHaveTextContent("ACTIVE");
    expect(customStatuses[1]).toHaveTextContent("INACTIVE");
  });

  it("renders action column when renderActions is provided", () => {
    const renderActions = vi.fn((item: TestData) => (
      <button data-testid={`action-${item.id}`}>Action</button>
    ));

    render(
      <Table columns={mockColumns} data={mockData} renderActions={renderActions} />
    );

    expect(screen.getByTestId("action-1")).toBeInTheDocument();
    expect(screen.getByTestId("action-2")).toBeInTheDocument();
    expect(screen.getByTestId("action-3")).toBeInTheDocument();
    expect(renderActions).toHaveBeenCalledTimes(3);
  });

  it("applies custom className to table container", () => {
    render(
      <Table columns={mockColumns} data={mockData} className="custom-class" />
    );

    const tableContainer = screen.getByTestId("table").parentElement;
    expect(tableContainer).toHaveClass("custom-class");
  });

  it("applies custom headerClassName to header row", () => {
    render(
      <Table
        columns={mockColumns}
        data={mockData}
        headerClassName="custom-header"
      />
    );

    const headerRow = screen.getByTestId("table-header");
    expect(headerRow).toHaveClass("custom-header");
  });

  it("applies custom rowClassName as string", () => {
    render(
      <Table columns={mockColumns} data={mockData} rowClassName="custom-row" />
    );

    const rows = screen.getAllByTestId(/^table-row-/);
    rows.forEach((row) => {
      expect(row).toHaveClass("custom-row");
    });
  });

  // it("applies custom rowClassName as function", () => {
  //   const rowClassNameFn = (item: TestData, index: number) =>
  //     index % 2 === 0 ? "even-row" : "odd-row";

  //   render(
  //     <Table columns={mockColumns} data={mockData} rowClassName={rowClassNameFn} />
  //   );

  //   expect(screen.getByTestId("table-row-0")).toHaveClass("even-row");
  //   expect(screen.getByTestId("table-row-1")).toHaveClass("odd-row");
  //   expect(screen.getByTestId("table-row-2")).toHaveClass("even-row");
  // });

  it("applies column-specific className", () => {
    const columnsWithClass: Column<TestData>[] = [
      { key: "name", header: "Name", className: "name-column" },
      { key: "email", header: "Email" },
    ];

    const { container } = render(
      <Table columns={columnsWithClass} data={mockData} />
    );

    const nameCells = container.querySelectorAll(".name-column");
    expect(nameCells).toHaveLength(3);
  });

  it("applies column-specific headerClassName", () => {
    const columnsWithHeaderClass: Column<TestData>[] = [
      { key: "name", header: "Name", headerClassName: "name-header" },
      { key: "email", header: "Email" },
    ];

    const { container } = render(
      <Table columns={columnsWithHeaderClass} data={mockData} />
    );

    const nameHeader = container.querySelector(".name-header");
    expect(nameHeader).toBeInTheDocument();
    expect(nameHeader).toHaveTextContent("Name");
  });

  it("renders table body with correct test id", () => {
    render(<Table columns={mockColumns} data={mockData} />);

    expect(screen.getByTestId("table-body")).toBeInTheDocument();
  });

  it("adds cursor-pointer class when onRowClick is provided", () => {
    const handleRowClick = vi.fn();
    render(
      <Table columns={mockColumns} data={mockData} onRowClick={handleRowClick} />
    );

    const rows = screen.getAllByTestId(/^table-row-/);
    rows.forEach((row) => {
      expect(row).toHaveClass("cursor-pointer");
    });
  });

  it("does not add cursor-pointer class when onRowClick is not provided", () => {
    render(<Table columns={mockColumns} data={mockData} />);

    const rows = screen.getAllByTestId(/^table-row-/);
    rows.forEach((row) => {
      expect(row).not.toHaveClass("cursor-pointer");
    });
  });
});
