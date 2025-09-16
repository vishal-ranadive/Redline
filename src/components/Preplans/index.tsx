// pages/Preplans.tsx
import React, { useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Dialog } from 'primereact/dialog';

interface Preplan {
  id: string;
  siteName: string;
  address: string;
  riskLevel: string;
  files: string[];
  layout: string;
  hazards: string[];
}

const Preplans: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPreplan, setSelectedPreplan] = useState<Preplan | null>(null);
  const [displayDetail, setDisplayDetail] = useState(false);

  const preplans: Preplan[] = [
    { id: 'P001', siteName: 'City Mall', address: '123 Commerce St', riskLevel: 'High', 
      files: ['floor_plan.pdf', 'emergency_exits.png'], 
      layout: '3-story building with 4 exits', 
      hazards: ['Large crowds', 'Food court kitchen', 'Electrical rooms'] },
    { id: 'P002', siteName: 'Tech Factory', address: '456 Industry Ave', riskLevel: 'Medium', 
      files: ['site_map.pdf', 'chemical_storage.jpg'], 
      layout: 'Warehouse with manufacturing area', 
      hazards: ['Flammable chemicals', 'High voltage equipment'] },
    { id: 'P003', siteName: 'Apartment Complex', address: '789 Residential Rd', riskLevel: 'Low', 
      files: ['building_layout.pdf', 'hydrant_locations.png'], 
      layout: '5-story residential building', 
      hazards: ['Narrow stairwells', 'Balcony access'] }
  ];

  const filteredPreplans = preplans.filter(preplan => 
    preplan.siteName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    preplan.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const fileBodyTemplate = (rowData: Preplan) => {
    return (
      <div>
        {rowData.files.map((file, index) => (
          <span key={index} className="p-tag p-tag-info mr-1">{file}</span>
        ))}
      </div>
    );
  };

  const viewPreplanDetails = (preplan: Preplan) => {
    setSelectedPreplan(preplan);
    setDisplayDetail(true);
  };

  const riskLevelBodyTemplate = (rowData: Preplan) => {
    const severity = rowData.riskLevel === 'High' ? 'danger' : 
                    rowData.riskLevel === 'Medium' ? 'warning' : 'success';
    
    return (
      <span className={`p-tag p-tag-${severity}`}>
        {rowData.riskLevel}
      </span>
    );
  };

  return (
    <div className="page-container">
      <h1>📄 Preplans</h1>
      
      <div className="card">
        <div className="flex justify-content-between align-items-center mb-4">
          <span className="p-input-icon-left">
            <i className="pi pi-search" />
            <InputText value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} 
                      placeholder="Search by site name or address" />
          </span>
        </div>
        
        <DataTable value={filteredPreplans} paginator rows={5} rowsPerPageOptions={[5, 10, 25]} 
                  onRowClick={(e) => viewPreplanDetails(e.data as Preplan)} selectionMode="single">
          <Column field="siteName" header="Site Name" sortable></Column>
          <Column field="address" header="Address" sortable></Column>
          <Column field="riskLevel" header="Risk Level" body={riskLevelBodyTemplate} sortable></Column>
          <Column field="files" header="File Attachments" body={fileBodyTemplate}></Column>
        </DataTable>
      </div>

      <Dialog header={selectedPreplan?.siteName || 'Preplan Details'} visible={displayDetail} 
              style={{ width: '50vw' }} onHide={() => setDisplayDetail(false)}>
        {selectedPreplan && (
          <div>
            <p><strong>Address:</strong> {selectedPreplan.address}</p>
            <p><strong>Risk Level:</strong> 
              <span className={`p-tag p-tag-${selectedPreplan.riskLevel === 'High' ? 'danger' : 
                              selectedPreplan.riskLevel === 'Medium' ? 'warning' : 'success'} ml-2`}>
                {selectedPreplan.riskLevel}
              </span>
            </p>
            
            <h3>Building Layout</h3>
            <p>{selectedPreplan.layout}</p>
            
            <h3>Hazards</h3>
            <ul>
              {selectedPreplan.hazards.map((hazard, index) => (
                <li key={index}>{hazard}</li>
              ))}
            </ul>
            
            <h3>Attachments</h3>
            <div className="flex flex-wrap gap-2">
              {selectedPreplan.files.map((file, index) => (
                <span key={index} className="p-tag p-tag-info">{file}</span>
              ))}
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
};

export default Preplans;