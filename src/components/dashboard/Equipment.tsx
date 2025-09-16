// components/dashboard/Equipment.tsx
import React, { useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';
import { TabView, TabPanel } from 'primereact/tabview';

interface Equipment {
  id: string;
  type: string;
  model: string;
  purchaseDate: string;
  status: string;
  nextMaintenance: string;
}

const Equipment: React.FC = () => {
  const [equipment, setEquipment] = useState<Equipment[]>([
    { id: 'EQ-001', type: 'Fire Engine', model: 'Pierce Enforcer', purchaseDate: '2020-05-15', status: 'In Service', nextMaintenance: '2023-11-15' },
    { id: 'EQ-002', type: 'Ladder Truck', model: 'E-One Cyclone II', purchaseDate: '2018-08-22', status: 'In Service', nextMaintenance: '2023-10-30' },
    { id: 'EQ-003', type: 'Ambulance', model: 'Ford F-450', purchaseDate: '2021-03-10', status: 'Under Repair', nextMaintenance: '2023-12-05' },
    { id: 'EQ-004', type: 'Rescue Vehicle', model: 'Spartan ERV', purchaseDate: '2019-11-18', status: 'In Service', nextMaintenance: '2023-11-20' },
    { id: 'EQ-005', type: 'Command Unit', model: 'Chevy Tahoe', purchaseDate: '2017-06-05', status: 'Retired', nextMaintenance: 'N/A' },
  ]);

  const statusBodyTemplate = (rowData: Equipment) => {
    let severity = null;
    switch (rowData.status) {
      case 'In Service':
        severity = 'success';
        break;
      case 'Under Repair':
        severity = 'warning';
        break;
      case 'Retired':
        severity = 'danger';
        break;
      default:
        severity = 'info';
    }
    return <Tag value={rowData.status} severity={severity} />;
  };

  return (
    <div className="card">
      <h2 className="mb-4">Equipment Management</h2>
      
      <TabView>
        <TabPanel header="Equipment List">
          <DataTable value={equipment} paginator rows={5}>
            <Column field="id" header="ID" sortable />
            <Column field="type" header="Type" sortable />
            <Column field="model" header="Model" sortable />
            <Column field="purchaseDate" header="Purchase Date" sortable />
            <Column field="status" header="Status" body={statusBodyTemplate} sortable />
            <Column field="nextMaintenance" header="Next Maintenance" sortable />
          </DataTable>
        </TabPanel>
        
        <TabPanel header="Gear Inspections">
          <p>Gear inspection details would be displayed here.</p>
        </TabPanel>
      </TabView>
    </div>
  );
};

export default Equipment;