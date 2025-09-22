// pages/SystemSettings.tsx
import React, { useState } from 'react';
import { TabView, TabPanel } from 'primereact/tabview';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputSwitch } from 'primereact/inputswitch';
import { Tag } from 'primereact/tag';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface Permission {
  module: string;
  access: boolean;
}

interface Role {
  name: string;
  permissions: Permission[];
}

const SystemSettings: React.FC = () => {
  const [users] = useState<User[]>([
    { id: 'U001', name: 'John Smith', email: 'john@firedept.org', role: 'Administrator' },
    { id: 'U002', name: 'Jane Doe', email: 'jane@firedept.org', role: 'Officer' },
    { id: 'U003', name: 'Mike Johnson', email: 'mike@firedept.org', role: 'Firefighter' }
  ]);

  const [roles] = useState<Role[]>([
    { 
      name: 'Administrator', 
      permissions: [
        { module: 'Gear Inspections', access: true },
        { module: 'Stations', access: true },
        { module: 'Maps', access: true },
        { module: 'Hydrants', access: true },
        { module: 'Preplans', access: true },
        { module: 'Reports', access: true },
        { module: 'Training', access: true },
        { module: 'Scheduling', access: true },
        { module: 'User Management', access: true }
      ]
    },
    { 
      name: 'Officer', 
      permissions: [
        { module: 'Gear Inspections', access: true },
        { module: 'Stations', access: true },
        { module: 'Maps', access: true },
        { module: 'Hydrants', access: true },
        { module: 'Preplans', access: true },
        { module: 'Reports', access: true },
        { module: 'Training', access: true },
        { module: 'Scheduling', access: true },
        { module: 'User Management', access: false }
      ]
    },
    { 
      name: 'Firefighter', 
      permissions: [
        { module: 'Gear Inspections', access: true },
        { module: 'Stations', access: false },
        { module: 'Maps', access: true },
        { module: 'Hydrants', access: true },
        { module: 'Preplans', access: true },
        { module: 'Reports', access: false },
        { module: 'Training', access: true },
        { module: 'Scheduling', access: false },
        { module: 'User Management', access: false }
      ]
    }
  ]);

  const [systemNotifications, setSystemNotifications] = useState({
    emailAlerts: true,
    maintenanceReminders: true,
    inspectionDue: true,
    shiftChanges: false
  });

  const roleBodyTemplate = (rowData: User) => {
    const severity = rowData.role === 'Administrator' ? 'danger' : 
                    rowData.role === 'Officer' ? 'warning' : 'info';
    return <Tag value={rowData.role} severity={severity} />;
  };

  const permissionBodyTemplate = (permission: Permission) => {
    return (
      <InputSwitch checked={permission.access} onChange={() => {}} />
    );
  };

  return (
    <div className="page-container">
      <h1>⚙️ System Settings</h1>
      
      <div className="card">
        <TabView>
          <TabPanel header="User Management">
            <DataTable value={users} paginator rows={5}>
              <Column field="name" header="Name" sortable></Column>
              <Column field="email" header="Email" sortable></Column>
              <Column field="role" header="Role" body={roleBodyTemplate} sortable></Column>
            </DataTable>
          </TabPanel>
          
          {/* <TabPanel header="Roles & Permissions">
            <div className="grid">
              {roles.map(role => (
                <div key={role.name} className="col-12 md:col-6 lg:col-4">
                  <div className="p-3 border-round surface-card">
                    <h3>{role.name}</h3>
                    {role.permissions.map(permission => (
                      <div key={permission.module} className="flex justify-content-between align-items-center mb-2">
                        <span>{permission.module}</span>
                        <InputSwitch checked={permission.access} onChange={() => {}} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TabPanel> */}

          <TabPanel header="Roles & Permissions">
  <h3>Role & Permission Matrix</h3>
  <DataTable value={roles[0].permissions}>
    <Column field="module" header="Module" />
    {roles.map((role) => (
      <Column
        key={role.name}
        header={role.name}
        body={(perm: Permission) => {
          const rolePermission = role.permissions.find(
            (p) => p.module === perm.module
          );
          return (
            <InputSwitch
              checked={rolePermission?.access || false}
              onChange={() => {}}
            />
          );
        }}
      />
    ))}
  </DataTable>
</TabPanel>



          
          <TabPanel header="System Preferences">
            <h3>General Settings</h3>
            <div className="grid">
              <div className="col-12 md:col-6">
                <div className="flex flex-column gap-3">
                  <div className="flex justify-content-between align-items-center">
                    <label htmlFor="theme">Dark Mode</label>
                    <InputSwitch id="theme" checked={false} onChange={() => {}} />
                  </div>
                  <div className="flex justify-content-between align-items-center">
                    <label htmlFor="language">Language</label>
                    <select className="p-inputtext" id="language" style={{ width: '120px' }}>
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </TabPanel>
          
          <TabPanel header="Notifications">
            <h3>Notification Preferences</h3>
            <div className="grid">
              <div className="col-12 md:col-6">
                <div className="flex flex-column gap-3">
                  {Object.entries(systemNotifications).map(([key, value]) => (
                    <div key={key} className="flex justify-content-between align-items-center">
                      <label htmlFor={key} className="capitalize">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </label>
                      <InputSwitch 
                        id={key} 
                        checked={value} 
                        onChange={(e) => setSystemNotifications({...systemNotifications, [key]: e.value})} 
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabPanel>
        </TabView>
      </div>
    </div>
  );
};

export default SystemSettings;