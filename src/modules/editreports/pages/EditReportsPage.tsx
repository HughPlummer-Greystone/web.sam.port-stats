import './EditReportsPage.css';
import ReportsTabs from '../components/ReportsTabs';

export default function EditReportsPage() {
    return (
        <div className="container Details">
            <header className="divHeader">
                <h1>Greystone Portfolio Statistics - Edit Reports</h1>
            </header>
            <div className="divBody">
                <br/>
                <section id="sectionEditReports" className="col-xs-12">
                    <ReportsTabs />
                </section>
            </div>
        </div>
    );
}