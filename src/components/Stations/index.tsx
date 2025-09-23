// components/dashboard/Stations.tsx
import React from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';

interface Station {
  id: string;
  name: string;
  location: string;
  capacity: number;
  vehiclesAssigned: string[];
}

const Stations: React.FC = () => {
  const stations: Station[] = [
    { id: 'ST-001', name: 'Station 1', location: '123 Firefighter Ave', capacity: 20, vehiclesAssigned: ['Engine 1', 'Ladder 5', 'Ambulance 2'] },
    { id: 'ST-002', name: 'Station 2', location: '456 Rescue Rd', capacity: 15, vehiclesAssigned: ['Engine 2', 'Rescue 1'] },
    { id: 'ST-003', name: 'Station 3', location: '789 Emergency Ln', capacity: 25, vehiclesAssigned: ['Engine 3', 'Ladder 7', 'Ambulance 4', 'Command Unit 1'] },
  ];

  const vehiclesBodyTemplate = (rowData: Station) => {
    return (
      <div>
        {rowData.vehiclesAssigned.map((vehicle, index) => (
          <span key={index} className="inline-block bg-primary-100 text-primary-800 text-xs font-medium mr-1 px-2.5 py-0.5 rounded">
            {vehicle}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="card">
      <h2 className="mb-4">Fire Stations</h2>
      
      <DataTable value={stations}>
        <Column field="name" header="Station Name" sortable />
        <Column field="location" header="Location" />
        <Column field="capacity" header="Capacity" sortable />
        <Column field="vehiclesAssigned" header="Vehicles Assigned" body={vehiclesBodyTemplate} />
      </DataTable>
      
      <div className="mt-4">
        <h3>Map Integration</h3>
        <p className="text-color-secondary">Map visualization of station locations would be displayed here.</p>
      </div>
    </div>
  );
};

export default Stations;