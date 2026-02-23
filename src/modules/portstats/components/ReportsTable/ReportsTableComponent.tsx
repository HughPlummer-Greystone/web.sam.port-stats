import DynamicTable from '../../../helpers/tables/DynamicTable/DynamicTable';


export const ReportsTableComponent = ({ servicer, selectedDate }: { servicer: string, selectedDate: Date }) => {

    const REPORT_BASE_URL = "http://rs.greystone.int/ReportServer/Pages/ReportViewer.aspx?%2f";
    const REPORT_URL_STAGE = "UAT";
    const REPORT_URL_PROD = "PRODUCTION"

    function runReport(report: string, servicer: string, selectedDate: Date) {
        let rptName = '';
        let rptDomain;
        let portStat;

        if (servicer === 'GFC') {
            portStat = 1;
        } else if (servicer === 'GSC') {
            portStat = 0;
        }

        const endDate = selectedDate.getMonth() + 1 + '/' + selectedDate.getDate() + '/' + selectedDate.getFullYear();

        const urlParam ={
            ReportDate: endDate,
            PortStat: portStat
        }

        switch (report) {
            case 'Escrow Balances - UPB is 0':
                { 
                    rptName = "Port Stats - Escrow Balances - UPB 0";
                    break; 
                }
            case 'Loans Added':
                { 
                    rptName = "Port Stats - Loans Added";
                    break; 
                }
            case 'Loans Removed':
                { 
                    rptName = "Port Stats - Loans Removed";
                    break; 
                }
            case 'Monthly Delinquent Report - 30 Day':
                { 
                    rptName = "Port Stats - Monthly Delinquent Report - 30 Day";
                    break; 
                }
            case 'Monthly Delinquent Report - 60 Day':
                { 
                    rptName = "Port Stats - Monthly Delinquent Report - 60 Day";
                    break; 
                }
            case 'State Stats':
                { 
                    rptName = "Port Stats - State Stats";
                    break; 
                }
            case 'T & I Advances':
                { 
                    rptName = "Port Stats - TI Advances";
                    break; 
                }
            case 'Weighted Average Interest Rate':
                { 
                    rptName = "Port Stats - Weighted Average Interest Rate";
                    break; 
                }
            case 'Weighted Average Service Fee':
                { 
                    rptName = "Port Stats - Weighted Average Service Fee Rate";
                    break; 
                }
            case 'Reconciliation Report':
                { 
                    rptName = "Port Stats - Reconciliation";
                    break; 
                }
            case 'Detail File':
                { 
                    rptName = "Port Stats - Detail File";
                    break; 
                }
            case 'Number of Properties':
                { 
                    rptName = "Port Stats - Number of Properties";
                    break; 
                }
            default:
                break;
        }

        if (window.location.href.indexOf("nonprod") !== -1 || window.location.href.indexOf("localhost") !== -1) {
            rptDomain = REPORT_URL_STAGE;
        }
        else {
            rptDomain = REPORT_URL_PROD;
        }

        const urlParamQueryString = new URLSearchParams(
            Object.fromEntries(
                Object.entries(urlParam).map(([key, value]) => [key, value !== undefined ? String(value) : ""])
            )
        );

        const urlParsedParams = "&" + urlParamQueryString;
        const reportUrl = REPORT_BASE_URL + rptDomain + "%2fSAM/Portfolio%20Statistics/" + rptName + urlParsedParams;

        window.open(reportUrl, "PortStats", "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=yes, resizable=no width=1200  height=800");

    }
    
    function overwriteReport(report: string, servicer: string, selectedDate: Date) {
        let rptName = '';

        const endDate = selectedDate.getMonth() + 1 + '/' + selectedDate.getDate() + '/' + selectedDate.getFullYear();

        switch (report) {
            case 'Escrow Balances - UPB is 0':
                { 
                    rptName = "PSEscrowBalances";
                    break; 
                }
            case 'Loans Added':
                { 
                    rptName = "PSLoansAdded";
                    break; 
                }
            case 'Loans Removed':
                { 
                    rptName = "PSLoansRemoved";
                    break; 
                }
            case 'Monthly Delinquent Report - 30 Day':
                { 
                    rptName = "PSDelinquent";
                    break; 
                }
            case 'Monthly Delinquent Report - 60 Day':
                { 
                    rptName = "PSDelinquent30";
                    break; 
                }
            case 'State Stats':
                { 
                    rptName = "PStateStats";
                    break; 
                }
            case 'T & I Advances':
                { 
                    rptName = "PSTIAdvances";
                    break; 
                }
            case 'Weighted Average Interest Rate':
                { 
                    rptName = "PSWeightedAvgIntRate";
                    break; 
                }
            case 'Weighted Average Service Fee':
                { 
                    rptName = "PSWeightedAvgSF";
                    break; 
                }
            case 'Reconciliation Report':
                { 
                    rptName = "PSReconciliation";
                    break; 
                }
            case 'Detail File':
                { 
                    rptName = "PSDetailFile";
                    break; 
                }
            default:
                break;
        }

        console.log(rptName,report,servicer,endDate);
    }

    const data = [
        { reportTitle: "Escrow Balances - UPB is 0", runReport: "Run Report", overwriteReport: "Overwrite", locked: false },
        { reportTitle: "Loans Added", runReport: "Run Report", overwriteReport: "Overwrite", locked: true },
        { reportTitle: "Loans Removed", runReport: "Run Report", overwriteReport: "Overwrite", locked: true },
        { reportTitle: "Monthly Delinquent Report - 30 Day", runReport: "Run Report", overwriteReport: "Overwrite", locked: true },
        { reportTitle: "Monthly Delinquent Report - 60 Day", runReport: "Run Report", overwriteReport: "Overwrite", locked: true },
        { reportTitle: "State Stats", runReport: "Run Report", overwriteReport: "Overwrite", locked: true },
        { reportTitle: "T & I Advances", runReport: "Run Report", overwriteReport: "Overwrite", locked: true },
        { reportTitle: "Weighted Average Interest Rate", runReport: "Run Report", overwriteReport: "Overwrite", locked: true },
        { reportTitle: "Weighted Average Service Fee", runReport: "Run Report", overwriteReport: "Overwrite", locked: true },
        { reportTitle: "Reconciliation Report", runReport: "Run Report", overwriteReport: "Overwrite", locked: true },
        { reportTitle: "Detail File", runReport: "Run Report", overwriteReport: "Overwrite", locked: false },
        { reportTitle: "Number of Properties", runReport: "Run Report", overwriteReport: "", locked: "" },
    ];

    const initialColumns = [
        { 
            header: 'Report Title', 
            accessor: 'reportTitle', 
            className: 'reportTitle',
            type: 'text',
            buttonClassName: '',
            onClick: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                console.log(event);
                return false;
            },
        },
        { 
            header: 'Run Report', 
            accessor: 'runReport',  
            className: 'runReport',
            type: 'button',
            buttonClassName: 'btn btn-primary btn-sm runReport',
            onClick: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                const rowIndex = event.currentTarget?.getAttribute('data-row-index');
                const report = data[Number(rowIndex)].reportTitle;
       
                runReport(report, servicer, selectedDate);
            }
        }
    ];

    const displayColumns = servicer === 'GSC'
        ? [
            ...initialColumns,
            { 
                header: 'Overwrite', 
                accessor: 'overwriteReport', 
                className: 'overwriteReport',
                type: 'button',
                buttonClassName: 'btn btn-danger btn-sm overwriteReport',
                onClick: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                    const rowIndex = event.currentTarget?.getAttribute('data-row-index');
                    const report = data[Number(rowIndex)].reportTitle;
       
                    overwriteReport(report, servicer, selectedDate);
                }
            },
            { 
                header: 'Locked', 
                accessor: 'locked', 
                className: 'locked', 
                type: 'toggle', 
                buttonClassName: 'text-center',
                onClick: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                    const rowIndex = event.currentTarget?.getAttribute('data-row-index');

                    console.log(data[Number(rowIndex)].locked);
                    return false;
                },
            }
        ]
        : initialColumns;

    return (
        <div>
            {(servicer !== "none" && servicer !== "") && (
                <DynamicTable
                    tableId="tableReports"
                    className="table table-striped"
                    columns={displayColumns}
                    data={data}
                />
            )}
        </div>
    );
}