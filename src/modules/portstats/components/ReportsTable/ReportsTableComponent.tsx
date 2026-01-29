//import Button from '../../../helpers/buttons/Button';
import { ReactTable, ToggleButton } from 'SAMReactComponents';

interface ReportsTableComponentProps {
    servicer: unknown;
}

export default function ReportsTableComponent({ servicer }: ReportsTableComponentProps) {
    console.log(servicer);

    const data = [
        {
            ReportTitle: 'Escrow Balances - UPB is 0',
            RunReport: 'Run Report',
            OverwriteReport: 'Overwrite Report',
            Locked: 'Locked',
        },
    ];

    const columns = [
        {
            header: 'Report Title',
            accessor: 'ReportTitle',
        },
        {
            header: 'Run Report',
            accessor: 'RunReport',
        },
        {
            header: 'Overwrite Report',
            accessor: 'OverwriteReport',
        },
        {
            header: 'Locked',
            accessor: 'Locked',
            render: (value: boolean) => (
                <ToggleButton
                    value={value}
                    onChange={() => {
                        console.log("e.target.checked");
                    }}
                />
            ),
        },
    ];

    return (
        <div>
            <ReactTable data={data} columns={columns} />
        </div>
    );
}