// components/dashboard/Dashboard.tsx
import React from 'react';
import { Card } from 'primereact/card';
import { Chart } from 'primereact/chart';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';

const Dashboard: React.FC = () => {
  // Sample data for charts
  const incidentStatusData = {
    labels: ['Active', 'Contained', 'Extinguished'],
    datasets: [
      {
        data: [3, 5, 12],
        backgroundColor: ['#FF6384', '#FFCE56', '#36A2EB']
      }
    ]
  };

  const ppeUsageData = {
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    datasets: [
      {
        label: 'PPE Usage',
        data: [65, 59, 80, 81, 56, 55, 40],
        fill: false,
        borderColor: '#42A5F5'
      }
    ]
  };

  // Sample data for tables
  const recentIncidents = [
    { id: 'INC-001', type: 'Structure Fire', location: '123 Main St', status: 'Active' },
    { id: 'INC-002', type: 'Medical Emergency', location: '456 Oak Ave', status: 'Contained' },
    { id: 'INC-003', type: 'Vehicle Accident', location: '789 Pine Rd', status: 'Extinguished' }
  ];

  const upcomingTrainings = [
    { name: 'Hazmat Training', date: '2023-10-15', instructor: 'Capt. Smith', location: 'Station 1' },
    { name: 'CPR Recertification', date: '2023-10-20', instructor: 'Lt. Johnson', location: 'HQ' },
    { name: 'Apparatus Operation', date: '2023-10-25', instructor: 'Engineer Brown', location: 'Training Center' }
  ];

  const statusBodyTemplate = (rowData: any) => {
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

  return (
    <div className="grid">
      {/* Summary Cards */}
      <div className="col-12 md:col-6 lg:col-3">
        <Card title="Total Reports" className="text-center">
          <div className="text-4xl font-bold text-primary">142</div>
          <p className="text-sm text-color-secondary">+12% from last week</p>
        </Card>
      </div>
      <div className="col-12 md:col-6 lg:col-3">
        <Card title="Pending Reports" className="text-center">
          <div className="text-4xl font-bold text-warning">23</div>
          <p className="text-sm text-color-secondary">3 from yesterday</p>
        </Card>
      </div>
      <div className="col-12 md:col-6 lg:col-3">
        <Card title="Completed Reports" className="text-center">
          <div className="text-4xl font-bold text-success">119</div>
          <p className="text-sm text-color-secondary">98% completion rate</p>
        </Card>
      </div>
      <div className="col-12 md:col-6 lg:col-3">
        <Card title="PPE Stock Levels" className="text-center">
          <div className="text-4xl font-bold text-info">84%</div>
          <p className="text-sm text-color-secondary">Adequate for 3 weeks</p>
        </Card>
      </div>

      {/* Charts */}
      <div className="col-12 lg:col-6">
        <Card title="Incident Status">
          <Chart type="doughnut" data={incidentStatusData} style={{ height: '300px' }} />
        </Card>
      </div>
      <div className="col-12 lg:col-6">
        <Card title="PPE Usage Trend">
          <Chart type="line" data={ppeUsageData} style={{ height: '300px' }} />
        </Card>
      </div>

      {/* Tables */}
      <div className="col-12 lg:col-6">
        <Card title="Recent Incidents" className="h-full">
          <DataTable value={recentIncidents} size="small" responsiveLayout="scroll">
            <Column field="id" header="ID" />
            <Column field="type" header="Type" />
            <Column field="location" header="Location" />
            <Column field="status" header="Status" body={statusBodyTemplate} />
          </DataTable>
        </Card>
      </div>
      <div className="col-12 lg:col-6">
        <Card title="Upcoming Trainings" className="h-full">
          <DataTable value={upcomingTrainings} size="small" responsiveLayout="scroll">
            <Column field="name" header="Training" />
            <Column field="date" header="Date" />
            <Column field="instructor" header="Instructor" />
            <Column field="location" header="Location" />
          </DataTable>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;