import { DataTable, type Column } from '../../../helpers/tables/DataTable/DataTable';

export default function PortStatsTableComponent() {
    const data = [
        { LoanCategory: "ATAX Portfolio", PriorUPB: "66,847,833.97", PrinPayments: "1,000,000.00", NewLoanAmt: "100,000.00", PayOffs: "10,000.00", Sect32Advances: "1,000.00", ConstAdvances: "1,111,000.00", OtherAdj: "1,111,000.00", TaxandIns: "1,111,000.00", OtherResBal: "1,111,000.00", CurrentUPB: "1,111,000.00", CountOfType: 100, RC_Comment:"Hello", Total:"1,111,000.00"},
        { LoanCategory: "Bridge to Small", PriorUPB: "66,847,833.97", PrinPayments: "1,000,000.00", NewLoanAmt: "100,000.00", PayOffs: "10,000.00", Sect32Advances: "1,000.00", ConstAdvances: "1,111,000.00", OtherAdj: "1,111,000.00", TaxandIns: "1,111,000.00", OtherResBal: "1,111,000.00", CurrentUPB: "1,111,000.00", CountOfType: 100, RC_Comment:"Hello", Total:"1,111,000.00"},
        { LoanCategory: "Commercial Mortgage Backed Securities", PriorUPB: "66,847,833.97", PrinPayments: "1,000,000.00", NewLoanAmt: "100,000.00", PayOffs: "10,000.00", Sect32Advances: "1,000.00", ConstAdvances: "1,111,000.00", OtherAdj: "1,111,000.00", TaxandIns: "1,111,000.00", OtherResBal: "1,111,000.00", CurrentUPB: "1,111,000.00", CountOfType: 100, RC_Comment:"Hello", Total:"1,111,000.00"},
    ];

    // The error is that the 'Column' type does not support a 'data' property.
    // Typically, DataTable column definitions expect a 'key', 'field', or similar property for mapping.
    // Let's assume our Column type expects 'key' (you may adjust based on your actual Column type).
    // Fix: Use correct property name ('key' instead of 'title') and correct type annotation.
    // Since 'Column' is not defined in this file, we'll define the columns object compatible with datatables.net-react, 
    // whose columns expect 'data' for the field mapping.

    const columns = [
        { 
            key: 'LoanCategory',
            data: 'LoanCategory', 
            header: 'Loan Category', 
            width: '375px', 
            align: 'left',
            render: function(value: string) {
                return <span>{value}</span>;
            }
        },
        { 
            key: 'PriorUPB',
            data: 'PriorUPB', 
            header: 'Prior UPB', 
            width: '100px', 
            align: 'center',
            render: function(value: string) {
                return <input className="portStatsTableInput" type="text" value={value} disabled />;
            }
        },
        { 
            key: 'PrinPayments',
            data: 'PrinPayments', 
            header: 'Principal Payments', 
            width: '100px', 
            render: function(value: string) {
                return <input className="portStatsTableInput" type="text" value={value} disabled />;
            }
        },
        { 
            key: 'NewLoanAmt',
            data: 'NewLoanAmt', 
            header: 'New Loan Amount', 
            width: '100px', 
            align: 'center',
            render: function(value: string) {
                return <input className="portStatsTableInput" type="text" value={value} disabled />;
            }
        },
        { 
            key: 'PayOffs',
            data: 'PayOffs', 
            header: 'Pay Offs', 
            width: '100px', 
            align: 'center',
            render: function(value: string) {
                return <input className="portStatsTableInput" type="text" value={value} disabled />;
            }
        },
        { 
            key: 'Sect32Advances',
            data: 'Sect32Advances', 
            header: 'Section 32 Advances', 
            width: '100px', 
            align: 'center',
            render: function(value: string) {
                return <input className="portStatsTableInput" type="text" value={value} disabled />;
            }
        },
        { 
            key: 'ConstAdvances',
            data: 'ConstAdvances', 
            header: 'Construction Advances', 
            width: '100px', 
            align: 'center',
            render: function(value: string) {
                return <input className="portStatsTableInput" type="text" value={value} disabled />;
            } 
        },
        { 
            key: 'OtherAdj',
            data: 'OtherAdj', 
            header: 'Other Adjustments', 
            width: '100px', 
            align: 'center',
            render: function(value: string) {
                return <input className="portStatsTableInput" type="text" value={value} disabled />;
            } 
        },
        { 
            key: 'TaxandIns',
            data: 'TaxandIns', 
            header: 'Tax and Insurance', 
            width: '100px', 
            align: 'center',
            render: function(value: string) {
                return <input className="portStatsTableInput" type="text" value={value} disabled />;
            }
        },
        { 
            key: 'OtherResBal',
            data: 'OtherResBal', 
            header: 'Other Reserve Balance', 
            width: '100px', 
            align: 'center',
            render: function(value: string) {
                return <input className="portStatsTableInput" type="text" value={value} disabled />;
            } 
        },
        { 
            key: 'CurrentUPB',
            data: 'CurrentUPB', 
            header: 'Current UPB', 
            align: 'center',
            width: '100px', render: function(value: string) {
                return <input className="portStatsTableInput" type="text" value={value} disabled />;
            } 
        },
        { 
            key: 'CountOfType',
            data: 'CountOfType', 
            header: 'Count Of Type', 
            width: '100px', 
            align: 'center',
            render: function(value: string) {
                return <input className="portStatsTableInput" type="text" value={value} disabled />;
            } 
        },
        { 
            key: 'RC_Comment',
            data: 'RC_Comment', 
            header: 'RC Comment', 
            width: '150px',
            align: 'left',
            render: function(value: string) {
                return <textarea className="portStatsTableTextarea" value={value} disabled />;
            } 
        },
        { 
            key: 'Total',
            data: 'Total', 
            header: 'Total', 
            width: '100px', 
            align: 'center',
            render: function(value: string) {
                return <input className="portStatsTableInput" type="text" value={value} disabled />;
            } 
        }
    ];

    return (
        <div id="portStatsTableContainer">
            <DataTable
                data={data}
                columns={columns as Column<typeof data[0]>[]}
                onPageChange={() => {}}
                onPageSizeChange={() => {}}
                onSearchChange={() => {}}
                onSearchKeyDown={() => {}}
                onClearSearch={() => {}}
                onSort={() => {}}
                onRowClick={(row: typeof data[0], rowIndex: number) => {
                    console.log(row);
                    console.log(rowIndex);
                }}
            />
        </div>
    );
}