// pages/UserManagement.tsx
import React from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  station: string;
  status: string;
  lastLogin: string;
}

const UserManagement: React.FC = () => {
  const users: User[] = [
    { id: 'U001', name: 'John Smith', email: 'john@firedept.org', role: 'Administrator', station: 'Central', status: 'Active', lastLogin: '2023-10-15 08:30' },
    { id: 'U002', name: 'Jane Doe', email: 'jane@firedept.org', role: 'Officer', station: 'North', status: 'Active', lastLogin: '2023-10-14 14:22' },
    { id: 'U003', name: 'Mike Johnson', email: 'mike@firedept.org', role: 'Firefighter', station: 'South', status: 'Inactive', lastLogin: '2023-10-10 09:45' },
    { id: 'U004', name: 'Sarah Wilson', email: 'sarah@firedept.org', role: 'EMT', station: 'Central', status: 'Active', lastLogin: '2023-10-15 07:15' }
  ];

  const statusBodyTemplate = (rowData: User) => {
    const severity = rowData.status === 'Active' ? 'success' : 'danger';
    return <Tag value={rowData.status} severity={severity} />;
  };

  const roleBodyTemplate = (rowData: User) => {
    const severity = rowData.role === 'Administrator' ? 'danger' : 
                    rowData.role === 'Officer' ? 'warning' : 'info';
    return <Tag value={rowData.role} severity={severity} />;
  };

  return (
    <div className="page-container">
      <h1>👥 User Management</h1>
      
      <div className="card">
        <DataTable value={users} paginator rows={5} rowsPerPageOptions={[5, 10, 25]} 
                  className="p-datatable-gridlines">
          <Column field="name" header="Name" sortable></Column>
          <Column field="email" header="Email" sortable></Column>
          <Column field="role" header="Role" body={roleBodyTemplate} sortable></Column>
          <Column field="station" header="Station" sortable></Column>
          <Column field="status" header="Status" body={statusBodyTemplate} sortable></Column>
          <Column field="lastLogin" header="Last Login" sortable></Column>
        </DataTable>
      </div>
    </div>
  );
};

export default UserManagement;