import React from 'react';
import './DataTable.css';

export type Column<T> = {
  key: keyof T | string;
  header: string;
  render?: (value: unknown, row: T, rowIndex: number) => React.ReactNode;
  align?: "left" | "center" | "right";
  width?: string | number;
};

export type DataTableProps<T> = {
  data: T[];
  columns: Column<T>[];
  caption?: string;
  emptyMessage?: string;
  onRowClick?: (row: T, rowIndex: number) => void;
  getRowKey?: (row: T, rowIndex: number) => React.Key;
  className?: string;
  striped?: boolean;
  bordered?: boolean;

  page?: number;
  pageSize?: number;
  searchInput?: string;
  totalItems?: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSearchKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onClearSearch: () => void;
};

export function DataTable<T>({
  data,
  columns,
  emptyMessage = "No data to display.",
  page,
  pageSize,
  searchInput,
  totalItems,
  onPageChange,
  onPageSizeChange,
  onSearchChange,
  onSearchKeyDown,
  onClearSearch,
  onRowClick,
  getRowKey
}: DataTableProps<T>) {
  
  const safeTotalItems =
    typeof totalItems === 'number' && Number.isFinite(totalItems) ? totalItems : 0;

  const safePageSize =
    typeof pageSize === 'number' && Number.isFinite(pageSize) && pageSize > 0 ? pageSize : 1;

  const safePage =
    typeof page === 'number' && Number.isFinite(page) && page > 0 ? page : 1;

  const totalPages = Math.max(1, Math.ceil(safeTotalItems / safePageSize));

  const goToFirst = () => onPageChange(1);
  const goToPrev  = () => onPageChange(Math.max(1, safePage - 1));
  const goToNext  = () => onPageChange(Math.min(totalPages, safePage + 1));
  const goToLast  = () => onPageChange(totalPages);

  const hasData = Array.isArray(data) && data.length > 0;
  const hasPagingInfo = Number.isFinite(totalItems) && Number.isFinite(pageSize) &&
    Number.isFinite(page) &&
    pageSize! > 0;

  return (
    <div className="row">
      <div className="row align-items-center g-2 my-3">
        <div className="col-auto">
          <label className="mb-0">
            Show &nbsp;
            <select value={pageSize} onChange={onPageSizeChange}>
              {[10, 20, 50, 100].map(ps => (
                <option key={ps} value={ps}>{ps}</option>
              ))}
            </select>
          </label>
          &nbsp; entries
        </div>

        <div className="col d-flex justify-content-end">
          <div className="input-group" style={{ maxWidth: 480, minWidth: 260 }}>
            <span className="input-group-text" id="search-addon">Search</span>
            <input
              type="text"
              className="form-control"
              placeholder="Type to search…"
              aria-label="Search line items"
              aria-describedby="search-addon"
              value={searchInput}
              onChange={onSearchChange}
              onKeyDown={onSearchKeyDown}
            />
            <button
              className="btn-large btn-outline-secondary"
              type="button"
              onClick={onClearSearch}
              disabled={!searchInput?.trim()}
            >
              Clear
            </button>
          </div>
        </div>
      </div>
      
      <div className="col-xs-12">
        <table className="table dt-responsive no-wrap data-table-striped">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  style={{ textAlign: col.align ?? "left", width: col.width }}
                  scope="col"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data?.length === 0 ? (
              <tr>
                <td colSpan={columns.length} style={{ textAlign: "center", opacity: 0.8 }}>
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data?.map((row, rowIndex) => {
                const key = getRowKey?.(row, rowIndex) ?? rowIndex;
                const rowClass = rowIndex % 2 === 0 ? "odd" : "even";
                const rowStyle: React.CSSProperties = onRowClick ? { cursor: "pointer" } : {};

                return (
                  <tr
                    key={key}
                    className={rowClass}
                    role={onRowClick ? "button" : undefined}
                    onClick={onRowClick ? () => onRowClick(row, rowIndex) : undefined}
                    style={Object.keys(rowStyle).length > 0 ? rowStyle : undefined}
                  >
                    {columns.map((col) => {
                      let raw: unknown;

                      if (typeof col.key === "string" && row && typeof row === "object" && row !== null && col.key in row) {
                        raw = (row as Record<string, unknown>)[col.key];
                      } else if (typeof col.key !== "undefined" && row && typeof row === "object" && row !== null) {
                        raw = (row as Record<string | number | symbol, unknown>)[col.key as keyof typeof row];
                      } else {
                        raw = undefined;
                      }

                      const content = col.render ? col.render(raw, row, rowIndex) : raw;

                      return (
                        <td key={String(col.key)} style={{ textAlign: col.align ?? "left" }}>
                          {content as React.ReactNode}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {hasData && hasPagingInfo && (
        <div>
            <div className="pagination" style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button className="btn-large" disabled={safePage <= 1} onClick={goToFirst}>First</button>
              <button className="btn-large" disabled={safePage <= 1} onClick={goToPrev}>Previous</button>
              <span>
                Page {safePage} of {totalPages} ({safeTotalItems?.toLocaleString()} items)
              </span>
              <button className="btn-large" disabled={safePage >= totalPages} onClick={goToNext}>Next</button>
              <button className="btn-large" disabled={safePage >= totalPages} onClick={goToLast}>Last</button>
            </div>
        </div>
      )}
    </div>
  );
}