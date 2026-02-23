import React from 'react';
import ToggleButton from '../../../portstats/components/ToggleButton/ToggleButton';

interface Column {
  header: string;
  accessor: string;
  buttonClassName: string;
  className: string;
  type?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}

interface DynamicTableProps {
  tableId: string;
  className: string;
  columns: Column[];
  data: Record<string, unknown>[];
}

const DynamicTable: React.FC<DynamicTableProps> = ({ tableId, className, columns, data }) => {
  return (
    <table id={tableId} className={className}>
      {/* Table Header */}
      <thead>
        <tr>
          {columns.map((column, index) => (
            <th key={index} style={{ textAlign: 'center' }} className={column.className}>{column.header}</th>
          ))}
        </tr>
      </thead>

      {/* Table Body */}
      <tbody>
        {data.map((row: Record<string, unknown>, rowIndex: number) => (
          <tr key={rowIndex}>
            {columns.map((column, colIndex) => {
              const cellValue = row[column.accessor] as React.ReactNode;
              if (column.type === 'button') {
                if (data[rowIndex].reportTitle === "Number of Properties" && colIndex === 2) {
                  console.log(data[rowIndex]);
                  return (
                    <td style={{ textAlign: 'center' }} key={colIndex}></td>
                  );
                } else {
                  return (
                    <td style={{ textAlign: 'center' }} key={colIndex}>
                      <button className={column.buttonClassName} onClick={column.onClick} data-row-index={rowIndex}>
                        {typeof cellValue === "string" || typeof cellValue === "number" ? cellValue : ''}
                      </button>
                    </td>
                  );
                }
                
              } else if (column.type === 'toggle') {
                if (column.header === "Locked" && rowIndex !== 11) {
                  return (
                    <td style={{ textAlign: 'center' }} key={colIndex}>
                      <ToggleButton data-row-index={rowIndex} onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                        const toggleValue = event.target.checked;
                        console.log(toggleValue);
                        return false;
                      }} isToggled={data[rowIndex].locked as boolean} />
                    </td>
                  );
                } else {
                  return (
                    <td style={{ textAlign: 'center' }} key={colIndex}></td>
                  );                
                }
              } else {
                return (
                  <td key={colIndex}>
                    {typeof cellValue === "string" || typeof cellValue === "number" || React.isValidElement(cellValue)
                      ? cellValue
                      : ''}
                  </td>
                );
              }
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DynamicTable;