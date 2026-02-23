import React, { useState } from 'react';
import { ReportsTableComponent } from '../components/ReportsTable/ReportsTableComponent';
import PortStatsTableComponent from '../components/PortStatsTable/PortStatsTableComponent';
import DatePicker from 'react-datepicker';
import './PortStatsPage.css';
import 'react-datepicker/dist/react-datepicker.css';

export default function PortStatsPage() {
    const [servicer, setServicer] = useState<string>("");
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);

    const isMonthEnd = (date: Date) => {
        const nextDay = new Date(date);
        nextDay.setDate(nextDay.getDate() + 1);
        return nextDay.getMonth() !== date.getMonth();
    };

    const filterMonthEndDates = (date: Date) => {
        return isMonthEnd(date);
    };

    const isValidReportDate = () => {
        if (selectedDate) {
            if (selectedDate?.toDateString() === new Date('12/31/2025').toDateString()) {
                return true;
            } else {
                return false;
            }
        }
    }

    const handleCreateReport = () => {
        console.log('Create Report');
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
                        <DatePicker
                            selected={selectedDate}
                            onChange={(date: Date | null) => setSelectedDate(date)}
                            filterDate={filterMonthEndDates}
                            dateFormat="MM/dd/yyyy"
                        />
                        &nbsp; 
                        {!isValidReportDate() && (selectedDate !== null && selectedDate !== undefined) && (
                            <button className="btn btn-primary btn-sm" onClick={handleCreateReport}>Create Report</button>
                        )}                                       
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
                        {(servicer !== "none" && servicer !== "") && (
                            <React.Fragment>
                                <div className="col-xs-12">
                                    {servicer === "GFC" && (
                                        <p className="tableReportsNote">*** Any changes to the GFC reports must be initiated in the GSC reports.***</p>
                                    )} 
                                    
                                    {servicer === "GSC" && (
                                        <p></p>
                                    )}

                                    <ReportsTableComponent servicer={servicer} selectedDate={selectedDate ?? new Date()} />
                                </div>   
                                <div className="col-xs-12">
                                    <div id="portStatsTableComponentContainer">
                                        <PortStatsTableComponent />
                                    </div>
                                </div>  
                            </React.Fragment>
                        )}    
                    </section>
                )}
            </div>
        </div>
    );
}