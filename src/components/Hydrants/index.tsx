// pages/Hydrants.tsx
import React from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';

interface Hydrant {
  id: string;
  location: string;
  capacity: number;
  lastInspection: string;
  status: string;
  lat: number;
  lng: number;
}

const Hydrants: React.FC = () => {
  const hydrants: Hydrant[] = [
    { id: 'H001', location: '123 Main St & 1st Ave', capacity: 1000, lastInspection: '2023-09-15', status: 'Working', lat: 40.7128, lng: -74.0060 },
    { id: 'H002', location: '456 Oak St & 2nd Ave', capacity: 800, lastInspection: '2023-08-20', status: 'Needs Repair', lat: 40.7135, lng: -74.0055 },
    { id: 'H003', location: '789 Pine St & 3rd Ave', capacity: 1200, lastInspection: '2023-10-05', status: 'Working', lat: 40.7140, lng: -74.0070 },
    { id: 'H004', location: '321 Elm St & 4th Ave', capacity: 750, lastInspection: '2022-12-10', status: 'Out of Service', lat: 40.7150, lng: -74.0080 }
  ];

  const statusBodyTemplate = (rowData: Hydrant) => {
    const severity = rowData.status === 'Working' ? 'success' : 
                    rowData.status === 'Needs Repair' ? 'warning' : 'danger';
    
    return (
      <span className={`p-tag p-tag-${severity}`}>
        {rowData.status}
      </span>
    );
  };

  return (
    <div className="page-container">
      <h1>💧 Hydrants</h1>
      
      <div className="card">
        <DataTable value={hydrants} paginator rows={5} rowsPerPageOptions={[5, 10, 25]} 
                  className="p-datatable-gridlines">
          <Column field="id" header="Hydrant ID" sortable></Column>
          <Column field="location" header="Location" sortable></Column>
          <Column field="capacity" header="Capacity (GPM)" sortable></Column>
          <Column field="lastInspection" header="Last Inspection" sortable></Column>
          <Column field="status" header="Status" body={statusBodyTemplate} sortable></Column>
        </DataTable>
      </div>
      
      <div className="card mt-4">
        <h3>Map Overlay</h3>
        <div style={{ height: '300px', background: '#e9ecef', borderRadius: '6px', padding: '1rem', textAlign: 'center' }}>
          <i className="pi pi-map" style={{ fontSize: '2rem' }}></i>
          <p>Hydrant locations visualized on map</p>
          <div className="flex flex-wrap justify-content-center gap-2 mt-3">
            {hydrants.map(hydrant => (
              <span key={hydrant.id} className={`p-tag p-tag-${hydrant.status === 'Working' ? 'success' : 
                                              hydrant.status === 'Needs Repair' ? 'warning' : 'danger'}`}>
                {hydrant.id}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hydrants;