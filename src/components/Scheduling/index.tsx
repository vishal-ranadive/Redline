// pages/Scheduling.tsx
import React, { useState } from 'react';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';

interface Shift {
  id: string;
  title: string;
  start: Date;
  end: Date;
  personnel: string;
  station: string;
  role: string;
}

const Scheduling: React.FC = () => {
  const [selectedPersonnel, setSelectedPersonnel] = useState<any>(null);
  const [selectedStation, setSelectedStation] = useState<any>(null);
  const [selectedRole, setSelectedRole] = useState<any>(null);
  const [date, setDate] = useState<Date>(new Date());

  const personnelOptions = [
    { label: 'All Personnel', value: null },
    { label: 'John Smith', value: 'John Smith' },
    { label: 'Jane Doe', value: 'Jane Doe' },
    { label: 'Mike Johnson', value: 'Mike Johnson' }
  ];

  const stationOptions = [
    { label: 'All Stations', value: null },
    { label: 'Central Station', value: 'Central' },
    { label: 'North Station', value: 'North' },
    { label: 'South Station', value: 'South' }
  ];

  const roleOptions = [
    { label: 'All Roles', value: null },
    { label: 'Firefighter', value: 'Firefighter' },
    { label: 'EMT', value: 'EMT' },
    { label: 'Officer', value: 'Officer' },
    { label: 'Captain', value: 'Captain' }
  ];

  // Mock shift data
  const shifts: Shift[] = [
    { id: 'S001', title: 'John Smith', start: new Date(2023, 9, 16, 8, 0), end: new Date(2023, 9, 16, 18, 0), personnel: 'John Smith', station: 'Central', role: 'Firefighter' },
    { id: 'S002', title: 'Jane Doe', start: new Date(2023, 9, 16, 8, 0), end: new Date(2023, 9, 16, 18, 0), personnel: 'Jane Doe', station: 'Central', role: 'EMT' },
    { id: 'S003', title: 'Mike Johnson', start: new Date(2023, 9, 16, 18, 0), end: new Date(2023, 9, 17, 6, 0), personnel: 'Mike Johnson', station: 'North', role: 'Officer' },
    { id: 'S004', title: 'Sarah Wilson', start: new Date(2023, 9, 17, 8, 0), end: new Date(2023, 9, 17, 18, 0), personnel: 'Sarah Wilson', station: 'South', role: 'Captain' }
  ];

  return (
    <div className="page-container">
      <h1>📅 Scheduling</h1>
      
      <div className="card">
        <div className="flex flex-wrap gap-3 mb-4">
          <div className="flex flex-column gap-2">
            <label htmlFor="personnel">Personnel</label>
            <Dropdown id="personnel" value={selectedPersonnel} onChange={(e) => setSelectedPersonnel(e.value)} 
                      options={personnelOptions} />
          </div>
          <div className="flex flex-column gap-2">
            <label htmlFor="station">Station</label>
            <Dropdown id="station" value={selectedStation} onChange={(e) => setSelectedStation(e.value)} 
                      options={stationOptions} />
          </div>
          <div className="flex flex-column gap-2">
            <label htmlFor="role">Role</label>
            <Dropdown id="role" value={selectedRole} onChange={(e) => setSelectedRole(e.value)} 
                      options={roleOptions} />
          </div>
          <div className="flex flex-column gap-2">
            <label htmlFor="date">Date</label>
            <Calendar id="date" value={date} onChange={(e) => setDate(e.value as Date)} />
          </div>
        </div>

        <div className="calendar-container" style={{ height: '500px', background: '#e9ecef', borderRadius: '6px' }}>
          <div style={{ padding: '2rem', textAlign: 'center', color: '#6c757d' }}>
            <i className="pi pi-calendar" style={{ fontSize: '2rem' }}></i>
            <p>Interactive Calendar View</p>
            <p>Showing shifts for: {date.toLocaleDateString()}</p>
            
            <div className="grid mt-3">
              {shifts.map(shift => (
                <div key={shift.id} className="col-12 md:col-6 lg:col-3">
                  <div className="p-3 border-round surface-card">
                    <h4>{shift.personnel}</h4>
                    <p><strong>Station:</strong> {shift.station}</p>
                    <p><strong>Role:</strong> {shift.role}</p>
                    <p><strong>Time:</strong> {shift.start.toLocaleTimeString()} - {shift.end.toLocaleTimeString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scheduling;