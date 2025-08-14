import React, { useState, useMemo, useCallback, memo } from "react";
import { DATA } from "../data.js";
import "../styles/style.css";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import EditTableCell from "./EditTableCell.jsx";
import StatusCell from "./StatusCell.jsx";
import DateCell from "./DateCell.jsx";
import Filters from "./Filters.jsx";
import FilterPopover from "./FilterPopover.jsx";
import {
  Box,
  Button,
  ButtonGroup,
  Icon,
  Text,
  Portal,
  createListCollection,
} from "@chakra-ui/react";
import { Select } from "@chakra-ui/react";
import { FaSortAlphaDown } from "react-icons/fa";

import {
  MdOutlineKeyboardArrowRight,
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardDoubleArrowRight,
  MdOutlineKeyboardDoubleArrowLeft,
} from "react-icons/md";

// Memoized table row component for better performance
const TableRow = memo(({ row }) => (
  <tr key={row.id}>
    {row.getVisibleCells().map((cell) => (
      <td
        key={cell.id}
        style={{ width: cell.column.getSize() }}
        className={cell.column.id === "due" ? "date-cell" : ""}
      >
        {flexRender(cell.column.columnDef.cell, cell.getContext())}
      </td>
    ))}
  </tr>
));

TableRow.displayName = "TableRow";

const pageSizes = createListCollection({
  items: [
    { label: "10", value: "10" },
    { label: "20", value: "20" },
    { label: "30", value: "30" },
    { label: "50", value: "50" },
    { label: "100", value: "100" },
  ],
});

const TaskTable = () => {
  const [data, setData] = useState(DATA);
  const [columnFilters, setColumnFilters] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const updateData = useCallback((rowIndex, columnId, value) => {
    setIsLoading(true);
    setTimeout(() => {
      setData((prev) =>
        prev.map((row, index) =>
          index === rowIndex
            ? {
                ...row,
                [columnId]: value,
              }
            : row
        )
      );
      setIsLoading(false);
    }, 50); // Small delay to prevent flickering
  }, []);

  const columns = useMemo(
    () => [
   
      {
        accessorKey: "task",
        header: "Task",
        cell: EditTableCell,
        enableColumnFilter: true,
        filterFn: "includesString",
        meta: {
          updateData,
        },
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: StatusCell,
        enableColumnFilter: true,
        enableSorting: false,
        filterFn: (row, columnId, filterStatus) => {
          if (filterStatus.length == 0) return true;
          const status = row.getValue(columnId);
          return filterStatus.includes(status?.id);
        },
        meta: {
          updateData,
        },
      },
      {
        accessorKey: "due",
        header: "Due",
        cell: DateCell,
        meta: {
          updateData,
        },
      },
      {
        accessorKey: "notes",
        header: "Notes",
        cell: EditTableCell,
        meta: {
          updateData,
        },
      },
    ],
    [updateData]
  );

  const table = useReactTable({
    data,
    columns,
    getPaginationRowModel: getPaginationRowModel(),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      columnFilters,
    },
    onColumnFiltersChange: setColumnFilters,
    columnResizeMode: "onChange",
    initialState: {
      pagination: {
        pageSize: 10, // Show only 10 rows per page
      },
    },
    // Performance optimizations
    enableRowSelection: false,
    enableMultiRowSelection: false,
    debugTable: false,
    debugHeaders: false,
    debugColumns: false,
  });
  console.log(columnFilters);

  return (
    <div style={{ overflowX: "auto" }}>
      <Box spaceX={5}>
        <Filters
          columnFilters={columnFilters}
          setColumnFilters={setColumnFilters}
        />
        <FilterPopover
          columnFilters={columnFilters}
          setColumnFilters={setColumnFilters}
        />
      </Box>

      <Box position="relative">
        {isLoading && (
          <Box
            position="absolute"
            top="0"
            left="0"
            right="0"
            bottom="0"
            bg="rgba(255, 255, 255, 0.8)"
            zIndex="1"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Text>Loading...</Text>
          </Box>
        )}
        <table className="custom-table">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} style={{ position: "relative" }}>
                    {header.column.columnDef.header}
                    {header.column.getCanSort() && (
                      <Icon
                        cursor="pointer"
                        as={FaSortAlphaDown}
                        mx={3}
                        fontSize={14}
                        onClick={header.column.getToggleSortingHandler()}
                      />
                    )}
                    {
                      {
                        asc: "👆",
                        desc: "👇",
                      }[header.column.getIsSorted()]
                    }
                    <div
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                      className={`resizer ${
                        header.column.getIsResizing() ? "isResizing" : ""
                      }`}
                    />
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} row={row} />
            ))}
          </tbody>
        </table>
      </Box>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        mt={4}
      >
        <Box display="flex" alignItems="center" gap={2}>
          <Text fontSize="sm">
            Page {table.getState().pagination.pageIndex + 1} of{" "}
            {table.getPageCount()} ({table.getFilteredRowModel().rows.length}{" "}
            total rows)
          </Text>
        </Box>

        <Box display="flex" alignItems="center" gap={2}>
          <Text fontSize="sm">Show:</Text>
          <Select.Root
            collection={pageSizes}
            size="sm"
            width="80px"
            value={[String(table.getState().pagination.pageSize)]}
            onValueChange={(details) =>
              table.setPageSize(Number(details.value[0]))
            }
          >
            <Select.HiddenSelect />
            <Select.Control>
              <Select.Trigger>
                <Select.ValueText />
              </Select.Trigger>
              <Select.IndicatorGroup>
                <Select.Indicator />
              </Select.IndicatorGroup>
            </Select.Control>
            <Portal>
              <Select.Positioner>
                <Select.Content>
                  {pageSizes.items.map((pageSize) => (
                    <Select.Item item={pageSize} key={pageSize.value}>
                      {pageSize.label}
                      <Select.ItemIndicator />
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Positioner>
            </Portal>
          </Select.Root>

          <ButtonGroup size="sm" variant="outline">
            <Button
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
            >
              {" "}
              <MdOutlineKeyboardDoubleArrowLeft />
            </Button>
            <Button
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <MdOutlineKeyboardArrowLeft />
            </Button>
            <Button
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <MdOutlineKeyboardArrowRight />
            </Button>
            <Button
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
            >
              {" "}
              <MdOutlineKeyboardDoubleArrowRight />
            </Button>
          </ButtonGroup>
        </Box>
      </Box>
    </div>
  );
};

export default TaskTable;
