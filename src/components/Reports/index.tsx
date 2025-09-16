// pages/Reports.tsx
import React, { useState } from 'react';
import { TabView, TabPanel } from 'primereact/tabview';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Calendar } from 'primereact/calendar';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';

interface Report {
  id: string;
  date: string;
  type: string;
  station: string;
  details: string;
}

const Reports: React.FC = () => {
  const [dateRange, setDateRange] = useState<any>(null);
  const [selectedStation, setSelectedStation] = useState<any>(null);
  const [selectedType, setSelectedType] = useState<any>(null);

  const stations = [
    { label: 'All Stations', value: null },
    { label: 'Central Station', value: 'Central' },
    { label: 'North Station', value: 'North' },
    { label: 'South Station', value: 'South' }
  ];

  const reportTypes = [
    { label: 'All Types', value: null },
    { label: 'Incident', value: 'Incident' },
    { label: 'Training', value: 'Training' },
    { label: 'Equipment', value: 'Equipment' }
  ];

  const incidentReports: Report[] = [
    { id: 'R001', date: '2023-10-15', type: 'Incident', station: 'Central', details: 'Structure fire at 123 Main St' },
    { id: 'R002', date: '2023-10-10', type: 'Incident', station: 'North', details: 'Vehicle accident on Highway' },
    { id: 'R003', date: '2023-10-05', type: 'Incident', station: 'South', details: 'Medical emergency response' }
  ];

  const trainingReports: Report[] = [
    { id: 'R004', date: '2023-10-12', type: 'Training', station: 'Central', details: 'SCBA training session' },
    { id: 'R005', date: '2023-10-08', type: 'Training', station: 'North', details: 'Ladder operations training' },
    { id: 'R006', date: '2023-10-03', type: 'Training', station: 'South', details: 'HAZMAT response training' }
  ];

  const equipmentReports: Report[] = [
    { id: 'R007', date: '2023-10-14', type: 'Equipment', station: 'Central', details: 'Monthly vehicle inspection' },
    { id: 'R008', date: '2023-10-09', type: 'Equipment', station: 'North', details: 'Gear maintenance report' },
    { id: 'R009', date: '2023-10-04', type: 'Equipment', station: 'South', details: 'Hydrant inspection results' }
  ];

  const exportReport = (format: string) => {
    console.log(`Exporting report in ${format} format`);
    // Actual export functionality would go here
  };

  return (
    <div className="page-container">
      <h1>📊 Reports</h1>
      
      <div className="card">
        <div className="flex flex-wrap gap-3 mb-4">
          <div className="flex flex-column gap-2">
            <label htmlFor="dateRange">Date Range</label>
            <Calendar id="dateRange" value={dateRange} onChange={(e) => setDateRange(e.value)} selectionMode="range" readOnlyInput />
          </div>
          <div className="flex flex-column gap-2">
            <label htmlFor="station">Station</label>
            <Dropdown id="station" value={selectedStation} onChange={(e) => setSelectedStation(e.value)} options={stations} />
          </div>
          <div className="flex flex-column gap-2">
            <label htmlFor="type">Report Type</label>
            <Dropdown id="type" value={selectedType} onChange={(e) => setSelectedType(e.value)} options={reportTypes} />
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          <Button label="Export to PDF" icon="pi pi-file-pdf" onClick={() => exportReport('PDF')} className="p-button-help" />
          <Button label="Export to Excel" icon="pi pi-file-excel" onClick={() => exportReport('Excel')} className="p-button-success" />
        </div>

        <TabView>
          <TabPanel header="Incident Reports">
            <DataTable value={incidentReports} paginator rows={5}>
              <Column field="id" header="Report ID"></Column>
              <Column field="date" header="Date" sortable></Column>
              <Column field="station" header="Station" sortable></Column>
              <Column field="details" header="Details"></Column>
            </DataTable>
          </TabPanel>
          
          <TabPanel header="Training Reports">
            <DataTable value={trainingReports} paginator rows={5}>
              <Column field="id" header="Report ID"></Column>
              <Column field="date" header="Date" sortable></Column>
              <Column field="station" header="Station" sortable></Column>
              <Column field="details" header="Details"></Column>
            </DataTable>
          </TabPanel>
          
          <TabPanel header="Equipment Reports">
            <DataTable value={equipmentReports} paginator rows={5}>
              <Column field="id" header="Report ID"></Column>
              <Column field="date" header="Date" sortable></Column>
              <Column field="station" header="Station" sortable></Column>
              <Column field="details" header="Details"></Column>
            </DataTable>
          </TabPanel>
        </TabView>
      </div>
    </div>
  );
};

export default Reports;