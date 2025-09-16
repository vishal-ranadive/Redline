// pages/Training.tsx
import React, { useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dropdown } from 'primereact/dropdown';
import { ProgressBar } from 'primereact/progressbar';

interface Training {
  id: string;
  name: string;
  date: string;
  instructor: string;
  status: string;
  personnel: string[];
  certification: string;
}

const Training: React.FC = () => {
  const [selectedPersonnel, setSelectedPersonnel] = useState<any>(null);
  const [selectedCertification, setSelectedCertification] = useState<any>(null);

  const personnelOptions = [
    { label: 'All Personnel', value: null },
    { label: 'John Smith', value: 'John Smith' },
    { label: 'Jane Doe', value: 'Jane Doe' },
    { label: 'Mike Johnson', value: 'Mike Johnson' }
  ];

  const certificationOptions = [
    { label: 'All Certifications', value: null },
    { label: 'Firefighter I', value: 'FF1' },
    { label: 'Firefighter II', value: 'FF2' },
    { label: 'EMT', value: 'EMT' },
    // { label: HAZMAT, value: 'HAZMAT' }
  ];

  const trainings: Training[] = [
    { id: 'T001', name: 'SCBA Training', date: '2023-10-15', instructor: 'Captain Brown', 
      status: 'Completed', personnel: ['John Smith', 'Jane Doe'], certification: 'FF1' },
    { id: 'T002', name: 'Ladder Operations', date: '2023-10-20', instructor: 'Lt. Wilson', 
      status: 'Pending', personnel: ['Mike Johnson'], certification: 'FF2' },
    { id: 'T003', name: 'HAZMAT Response', date: '2023-10-25', instructor: 'Specialist Davis', 
      status: 'Scheduled', personnel: ['John Smith', 'Mike Johnson'], certification: 'HAZMAT' },
    { id: 'T004', name: 'EMT Recertification', date: '2023-11-01', instructor: 'Dr. Miller', 
      status: 'Pending', personnel: ['Jane Doe'], certification: 'EMT' }
  ];

  const statusBodyTemplate = (rowData: Training) => {
    const severity = rowData.status === 'Completed' ? 'success' : 
                    rowData.status === 'Scheduled' ? 'info' : 'warning';
    
    return (
      <span className={`p-tag p-tag-${severity}`}>
        {rowData.status}
      </span>
    );
  };

  const personnelBodyTemplate = (rowData: Training) => {
    return (
      <div>
        {rowData.personnel.map((person, index) => (
          <span key={index} className="p-tag p-tag-info mr-1">{person}</span>
        ))}
      </div>
    );
  };

  const compliancePercentage = 75; // Mock compliance percentage

  return (
    <div className="page-container">
      <h1>📚 Training</h1>
      
      <div className="grid">
        <div className="col-12 lg:col-8">
          <div className="card">
            <div className="flex flex-wrap gap-3 mb-4">
              <div className="flex flex-column gap-2">
                <label htmlFor="personnel">Personnel</label>
                <Dropdown id="personnel" value={selectedPersonnel} onChange={(e) => setSelectedPersonnel(e.value)} 
                          options={personnelOptions} />
              </div>
              <div className="flex flex-column gap-2">
                <label htmlFor="certification">Certification Type</label>
                <Dropdown id="certification" value={selectedCertification} onChange={(e) => setSelectedCertification(e.value)} 
                          options={certificationOptions} />
              </div>
            </div>
            
            <DataTable value={trainings} paginator rows={5}>
              <Column field="name" header="Training Name" sortable></Column>
              <Column field="date" header="Date" sortable></Column>
              <Column field="instructor" header="Instructor" sortable></Column>
              <Column field="status" header="Status" body={statusBodyTemplate} sortable></Column>
              <Column field="personnel" header="Personnel" body={personnelBodyTemplate}></Column>
              <Column field="certification" header="Certification" sortable></Column>
            </DataTable>
          </div>
        </div>
        
        <div className="col-12 lg:col-4">
          <div className="card">
            <h3>Certification Compliance</h3>
            <ProgressBar value={compliancePercentage} className="mb-3"></ProgressBar>
            <p>{compliancePercentage}% of personnel are currently compliant with required certifications</p>
            
            <h3>Upcoming Training</h3>
            <ul className="list-none p-0">
              {trainings.filter(t => t.status === 'Scheduled').map(training => (
                <li key={training.id} className="mb-2 p-2 border-round surface-border">
                  <strong>{training.name}</strong><br />
                  <small>{training.date} with {training.instructor}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Training;