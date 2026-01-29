import { useState } from 'react';
import ReportsTableComponent from '../components/ReportsTable/ReportsTableComponent';
import { DatePickerGS } from 'SAMReactComponents';
import './PortStatsPage.css';
import 'react-datepicker/dist/react-datepicker.css';

export default function PortStatsPage() {
    const [servicer, setServicer] = useState<string>("");
    const [startDate, setStartDate] = useState<string>("");

    const isValidReportDate = () => {
        if (startDate) {
            return true;
        } else {
            return false;
        }
    }

    const handleSelectServicer = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedServicer = event.target.value;
 
        setServicer(selectedServicer.toString());
    }

    return (
        <div className="container PortStats">
            <header className="divHeader">
                <h1>Greystone Portfolio Statistics - Reports</h1>
            </header>
            <div className="divBody">
                <section id="sectionCreate" className="col-xs-12">
                    <div className="col-xs-12 row">
                        <label className="bold inputLabel" htmlFor="inputCreateDate">
                        Month End Reports &nbsp;
                        <DatePickerGS 
                            selected={startDate ? new Date(startDate) : null} 
                            hide={false}
                            showMonthYearPicker={false}
                            showMonthDropdown={false}
                            showYearDropdown={false}
                            hasError={false}
                            dateFormat="MM/dd/yyyy"
                            showTimeInput={false}
                            showTimeSelect={false}
                            onChange={(date: Date | null) => {
                                if (date) {
                                    setStartDate(date.toLocaleDateString());
                                } else {
                                    setStartDate("");
                                }
                        }} />
                        </label>
                    </div>
                </section>
                <hr/>
                {isValidReportDate() && (
                    <section id="sectionReports" className="col-xs-12">
                        <div className="col-xs-12">
                            <label className="bold inputLabel" htmlFor="selectServicer">Select Servicer &nbsp;</label>                   
                            <select id="selectServicer" onChange={handleSelectServicer}>
                                <option value="none">Choose Servicer</option>
                                <option value="GFC">GFC</option>
                                <option value="GSC">GSC</option>
                            </select>
                            <br />
                        </div>  
                        <div className="col-xs-12">
                            <br/>
                            <ReportsTableComponent servicer={servicer} />
                        </div>   
                        <div className="col-xs-12"></div>      
                    </section>
                )}
            </div>
        </div>
    );
}