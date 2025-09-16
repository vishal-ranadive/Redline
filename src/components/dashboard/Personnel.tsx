// components/dashboard/Personnel.tsx
import React, { useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';

interface Personnel {
  id: string;
  name: string;
  rank: string;
  certifications: string[];
  assignedStation: string;
  dutyStatus: string;
  contactInfo?: ContactInfo;
  trainingHistory?: TrainingRecord[];
  shiftSchedule?: Shift[];
  medicalRecords?: MedicalRecord[];
}

interface ContactInfo {
  phone: string;
  email: string;
  emergencyContact: string;
}

interface TrainingRecord {
  date: string;
  course: string;
  instructor: string;
  status: string;
}

interface Shift {
  date: string;
  startTime: string;
  endTime: string;
  type: string;
}

interface MedicalRecord {
  date: string;
  type: string;
  details: string;
  physician: string;
}

const Personnel: React.FC = () => {
  const [personnel, setPersonnel] = useState<Personnel[]>([
    {
      id: 'P-001',
      name: 'John Smith',
      rank: 'Captain',
      certifications: ['EMT', 'Hazmat', 'Fire Instructor'],
      assignedStation: 'Station 1',
      dutyStatus: 'On Duty',
      contactInfo: {
        phone: '555-1234',
        email: 'john.smith@firedepartment.org',
        emergencyContact: 'Jane Smith (555-5678)'
      }
    },
    {
      id: 'P-002',
      name: 'Maria Rodriguez',
      rank: 'Lieutenant',
      certifications: ['Paramedic', 'Technical Rescue'],
      assignedStation: 'Station 2',
      dutyStatus: 'On Duty'
    },
    {
      id: 'P-003',
      name: 'David Chen',
      rank: 'Firefighter',
      certifications: ['EMT', 'Apparatus Operator'],
      assignedStation: 'Station 1',
      dutyStatus: 'Off Duty'
    },
    {
      id: 'P-004',
      name: 'Sarah Johnson',
      rank: 'Firefighter',
      certifications: ['Paramedic', 'Water Rescue'],
      assignedStation: 'Station 3',
      dutyStatus: 'On Leave'
    }
  ]);

  const [selectedPersonnel, setSelectedPersonnel] = useState<Personnel | null>(null);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [globalFilter, setGlobalFilter] = useState('');

  const dutyStatusBodyTemplate = (rowData: Personnel) => {
    let severity = null;
    switch (rowData.dutyStatus) {
      case 'On Duty':
        severity = 'success';
        break;
      case 'Off Duty':
        severity = 'warning';
        break;
      case 'On Leave':
        severity = 'danger';
        break;
      default:
        severity = 'info';
    }
    return <Tag value={rowData.dutyStatus} severity={severity} />;
  };

  const certificationsBodyTemplate = (rowData: Personnel) => {
    return (
      <div>
        {rowData.certifications.map((cert, index) => (
          <Tag key={index} value={cert} className="mr-1 mb-1" />
        ))}
      </div>
    );
  };

  const actionBodyTemplate = (rowData: Personnel) => {
    return (
      <Button
        icon="pi pi-eye"
        className="p-button-rounded p-button-info p-button-text"
        onClick={() => {
          setSelectedPersonnel(rowData);
          setDialogVisible(true);
        }}
      />
    );
  };

  const stationOptions = ['All', 'Station 1', 'Station 2', 'Station 3'];
  const certificationOptions = ['EMT', 'Paramedic', 'Hazmat', 'Technical Rescue', 'Water Rescue', 'Fire Instructor', 'Apparatus Operator'];
  const dutyStatusOptions = ['On Duty', 'Off Duty', 'On Leave'];

  return (
    <div className="card">
      <div className="flex justify-content-between align-items-center mb-4">
        <h2>Personnel Management</h2>
        <div className="flex gap-2">
          <Dropdown options={stationOptions} placeholder="Filter by Station" className="w-full md:w-14rem" />
          <Dropdown options={certificationOptions} placeholder="Filter by Certification" className="w-full md:w-14rem" />
          <Dropdown options={dutyStatusOptions} placeholder="Filter by Status" className="w-full md:w-14rem" />
          <span className="p-input-icon-left">
            <i className="pi pi-search" />
            <InputText
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="Search personnel"
            />
          </span>
        </div>
      </div>

      <DataTable
        value={personnel}
        paginator
        rows={5}
        globalFilter={globalFilter}
        emptyMessage="No personnel found."
      >
        <Column field="name" header="Name" sortable />
        <Column field="rank" header="Rank" sortable />
        <Column field="certifications" header="Certifications" body={certificationsBodyTemplate} />
        <Column field="assignedStation" header="Station" sortable />
        <Column field="dutyStatus" header="Duty Status" body={dutyStatusBodyTemplate} sortable />
        <Column body={actionBodyTemplate} header="Profile" />
      </DataTable>

      <Dialog
        header="Personnel Profile"
        visible={dialogVisible}
        style={{ width: '60vw' }}
        onHide={() => setDialogVisible(false)}
      >
        {selectedPersonnel && (
          <div>
            <div className="grid">
              <div className="col-12 md:col-6">
                <h4>Basic Information</h4>
                <p><strong>Name:</strong> {selectedPersonnel.name}</p>
                <p><strong>Rank:</strong> {selectedPersonnel.rank}</p>
                <p><strong>Station:</strong> {selectedPersonnel.assignedStation}</p>
                <p><strong>Status:</strong> {selectedPersonnel.dutyStatus}</p>
                
                <h4 className="mt-4">Certifications</h4>
                <div className="flex flex-wrap">
                  {selectedPersonnel.certifications.map((cert, index) => (
                    <Tag key={index} value={cert} className="mr-1 mb-1" />
                  ))}
                </div>
              </div>
              
              <div className="col-12 md:col-6">
                {selectedPersonnel.contactInfo && (
                  <>
                    <h4>Contact Information</h4>
                    <p><strong>Phone:</strong> {selectedPersonnel.contactInfo.phone}</p>
                    <p><strong>Email:</strong> {selectedPersonnel.contactInfo.email}</p>
                    <p><strong>Emergency Contact:</strong> {selectedPersonnel.contactInfo.emergencyContact}</p>
                  </>
                )}
              </div>
            </div>

            <div className="mt-4">
              <h4>Additional Information</h4>
              <p>Training history, shift schedule, and medical records would be displayed here in a real application.</p>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
};

export default Personnel;