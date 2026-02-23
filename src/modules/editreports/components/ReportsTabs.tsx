import './ReportsTabs.css';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';


export default function ReportsTabs() {
    return (
        <Tabs defaultActiveKey="reports" id="reportsTabs" className="mb-3">
            <Tab eventKey="detail-file" title="Detail File">
                <div className="col-xs-12">Content for the Detail File tab</div>
            </Tab>
        </Tabs>
    );
}