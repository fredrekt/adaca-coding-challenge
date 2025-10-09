import React, { memo, useMemo } from "react";
import Spinner from "./Spinner";

interface Column<T> {
  header: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
}

interface TableProps<T> {
  isLoading: boolean;
  columns: Column<T>[];
  data: T[];
  className?: string;
}

const Table = memo(
  <T extends Record<string, unknown>>({
    isLoading,
    columns,
    data,
    className,
  }: TableProps<T>) => {
    const renderData = useMemo(() => {
      if (isLoading) {
        return (
          <tr>
            <td className="py-16 text-center" colSpan={columns.length}>
              <div className="w-full flex items-center justify-center">
                <Spinner />
              </div>
            </td>
          </tr>
        );
      }

      if (!Array.isArray(data) || !data.length) {
        return (
          <tr>
            <td
              className="py-6 text-center text-gray-500"
              colSpan={columns.length}
            >
              No data available
            </td>
          </tr>
        );
      }

      return data.map((row, rowIndex) => {
        const rowKey = (row.id as string) || `row-${rowIndex}`;

        return (
          <tr key={rowKey} className="hover:bg-gray-50 transition-colors">
            {columns.map((column, colIndex) => {
              const cellKey = `${rowKey}-col-${colIndex}`;

              return (
                <td
                  key={cellKey}
                  className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                >
                  {typeof column.accessor === "function"
                    ? column.accessor(row)
                    : (row[column.accessor] as React.ReactNode)}
                </td>
              );
            })}
          </tr>
        );
      });
    }, [isLoading, data, columns]);

    const renderHeaders = useMemo(() => {
      return columns.map((column, index) => (
        <th
          key={column.header || `col-${index}`}
          scope="col"
          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
        >
          {column.header}
        </th>
      ));
    }, [columns]);

    return (
      <div
        className={`overflow-x-auto overflow-y-auto shadow-md sm:rounded-lg ${className}`}
      >
        <table className="min-w-full w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 sticky top-0 z-10 shadow-sm">
            <tr>{renderHeaders}</tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {renderData}
          </tbody>
        </table>
      </div>
    );
  }
) as <T extends Record<string, unknown>>(
  props: TableProps<T>
) => React.ReactElement;

const TableComponent = Table as typeof Table & { displayName: string };
TableComponent.displayName = "Table";

export default TableComponent;
