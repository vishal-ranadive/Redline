// components/dashboard/Incidents.tsx
import React, { useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';

interface Incident {
  id: string;
  type: string;
  location: string;
  status: string;
  assignedUnits: string[];
  timeStarted: string;
  timeline?: TimelineEvent[];
  resources?: Resource[];
}

interface TimelineEvent {
  time: string;
  event: string;
}

interface Resource {
  type: string;
  quantity: number;
}

const Incidents: React.FC = () => {
  const [incidents, setIncidents] = useState<Incident[]>([
    {
      id: 'INC-001',
      type: 'Structure Fire',
      location: '123 Main St',
      status: 'Active',
      assignedUnits: ['Engine 1', 'Ladder 5', 'Battalion 2'],
      timeStarted: '2023-10-10 14:30',
      timeline: [
        { time: '14:30', event: 'Alarm received' },
        { time: '14:32', event: 'Units dispatched' },
        { time: '14:38', event: 'First unit on scene' }
      ],
      resources: [
        { type: 'Firefighters', quantity: 15 },
        { type: 'Water (gallons)', quantity: 5000 }
      ]
    },
    {
      id: 'INC-002',
      type: 'Medical Emergency',
      location: '456 Oak Ave',
      status: 'Contained',
      assignedUnits: ['Ambulance 3', 'Engine 2'],
      timeStarted: '2023-10-10 10:15'
    },
    {
      id: 'INC-003',
      type: 'Vehicle Accident',
      location: '789 Pine Rd',
      status: 'Extinguished',
      assignedUnits: ['Engine 4', 'Rescue 1'],
      timeStarted: '2023-10-09 16:45'
    }
  ]);

  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [globalFilter, setGlobalFilter] = useState('');

  const statusBodyTemplate = (rowData: Incident) => {
    let severity = null;
    switch (rowData.status) {
      case 'Active':
        severity = 'danger';
        break;
      case 'Contained':
        severity = 'warning';
        break;
      case 'Extinguished':
        severity = 'success';
        break;
      default:
        severity = 'info';
    }
    return <Tag value={rowData.status} severity={severity} />;
  };

  const assignedUnitsBodyTemplate = (rowData: Incident) => {
    return (
      <div>
        {rowData.assignedUnits.map((unit, index) => (
          <Tag key={index} value={unit} className="mr-1 mb-1" />
        ))}
      </div>
    );
  };

  const actionBodyTemplate = (rowData: Incident) => {
    return (
      <div>
        <Button
          icon="pi pi-eye"
          className="p-button-rounded p-button-info p-button-text mr-1"
          onClick={() => {
            setSelectedIncident(rowData);
            setDialogVisible(true);
          }}
        />
        <Button icon="pi pi-pencil" className="p-button-rounded p-button-success p-button-text" />
      </div>
    );
  };

  const statusOptions = ['Active', 'Contained', 'Extinguished'];

  return (
    <div className="card">
      <div className="flex justify-content-between align-items-center mb-4">
        <h2>Active Incidents</h2>
        <span className="p-input-icon-left">
          <i className="pi pi-search" />
          <InputText
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Search incidents"
          />
        </span>
      </div>

      <DataTable
        value={incidents}
        paginator
        rows={5}
        globalFilter={globalFilter}
        emptyMessage="No incidents found."
      >
        <Column field="id" header="ID" sortable />
        <Column field="type" header="Type" sortable />
        <Column field="location" header="Location" sortable />
        <Column field="status" header="Status" body={statusBodyTemplate} sortable />
        <Column field="assignedUnits" header="Assigned Units" body={assignedUnitsBodyTemplate} />
        <Column field="timeStarted" header="Time Started" sortable />
        <Column body={actionBodyTemplate} header="Actions" />
      </DataTable>

      <Dialog
        header="Incident Details"
        visible={dialogVisible}
        style={{ width: '50vw' }}
        onHide={() => setDialogVisible(false)}
      >
        {selectedIncident && (
          <div>
            <div className="grid">
              <div className="col-6">
                <h4>Basic Information</h4>
                <p><strong>ID:</strong> {selectedIncident.id}</p>
                <p><strong>Type:</strong> {selectedIncident.type}</p>
                <p><strong>Location:</strong> {selectedIncident.location}</p>
                <p><strong>Status:</strong> {selectedIncident.status}</p>
                <p><strong>Time Started:</strong> {selectedIncident.timeStarted}</p>
              </div>
              <div className="col-6">
                <h4>Assigned Units</h4>
                {selectedIncident.assignedUnits.map((unit, index) => (
                  <Tag key={index} value={unit} className="mr-1 mb-1" />
                ))}
              </div>
            </div>

            {selectedIncident.timeline && (
              <div className="mt-4">
                <h4>Timeline</h4>
                {selectedIncident.timeline.map((event, index) => (
                  <div key={index} className="flex align-items-start mb-2">
                    <div className="font-bold text-gray-500 mr-3">{event.time}</div>
                    <div>{event.event}</div>
                  </div>
                ))}
              </div>
            )}

            {selectedIncident.resources && (
              <div className="mt-4">
                <h4>Resources Used</h4>
                {selectedIncident.resources.map((resource, index) => (
                  <div key={index} className="flex justify-content-between mb-1">
                    <span>{resource.type}</span>
                    <span>{resource.quantity}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4 flex justify-content-end">
              <Button label="Assign Personnel" icon="pi pi-users" className="p-button-info mr-2" />
              <Button label="Update Status" icon="pi pi-refresh" className="p-button-warning mr-2" />
              <Button label="Add Notes" icon="pi pi-pencil" className="p-button-success" />
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
};

export default Incidents;