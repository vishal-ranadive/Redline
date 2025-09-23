import React, { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { BreadCrumb } from 'primereact/breadcrumb';
import FranchiseList from './FranchiseList'; // next snippet
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';

interface Corporate {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
}

export default function CorporatesPage() {
  const [corporates, setCorporates] = useState<Corporate[]>([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [selectedCorporate, setSelectedCorporate] = useState<Corporate | null>(null);
  const [selectedFranchise, setSelectedFranchise] = useState<any | null>(null);
  const [expandedRows, setExpandedRows] = useState<any>(null);

  useEffect(() => {
    fetch('http://localhost:4000/corporates')
      .then((r) => r.json())
      .then(setCorporates)
      .catch((err) => console.error(err));
  }, []);

  const rowExpansionTemplate = (data: Corporate) => {
    return (
      <div style={{ padding: 12 }}>
        <FranchiseList
          corporationId={data.id}
          onSelect={(f: any) => {
            setSelectedCorporate(data);
            setSelectedFranchise(f);
          }}
        />
      </div>
    );
  };

  const breadcrumbItems = [
    { label: 'Corporates', command: () => { setSelectedCorporate(null); setSelectedFranchise(null); setExpandedRows(null);} }
  ];
  if (selectedCorporate) breadcrumbItems.push({ label: selectedCorporate.name });
  if (selectedFranchise) breadcrumbItems.push({ label: selectedFranchise.franchise_name });

  return (
    <div className="p-4">
      <div className="mb-3">
        <BreadCrumb model={breadcrumbItems} home={{ icon: 'pi pi-home', command: () => { setSelectedCorporate(null); setSelectedFranchise(null); setExpandedRows(null);} }} />
      </div>

      <div className="flex justify-content-between mb-3">
        <span className="p-input-icon-left" style={{ width: '50%' }}>
          <i className="pi pi-search" />
          <InputText placeholder="Search corporates..." value={globalFilter} onChange={(e) => setGlobalFilter(e.target.value)} style={{ width: '100%' }} />
        </span>
        <div>
          <Button label="Add Corporate" icon="pi pi-plus" className="p-button-sm p-button-outlined" />
        </div>
      </div>

      <DataTable
        value={corporates.filter(c => c.name.toLowerCase().includes(globalFilter.toLowerCase()))}
        expandedRows={expandedRows}
        onRowToggle={(e) => setExpandedRows(e.data)}
        rowExpansionTemplate={rowExpansionTemplate}
        dataKey="id"
        responsiveLayout="scroll"
        emptyMessage="No corporates found"
      >
        <Column expander style={{ width: '3rem' }} />
        <Column field="name" header="Corporate Name" sortable />
        <Column field="city" header="City" />
        <Column field="email" header="Email" />
        <Column field="phone" header="Phone" />
      </DataTable>

      {/*
        Optional quick summary on the right (only if corporate selected)
        This can be a side-card showing selected corporate + selected franchise info.
      */}
      {selectedCorporate && (
        <div style={{ marginTop: 12 }}>
          <Card title="Selection">
            <p><strong>Corporate:</strong> {selectedCorporate.name}</p>
            <p><strong>Franchise:</strong> {selectedFranchise?.franchise_name ?? '—'}</p>
          </Card>
        </div>
      )}
    </div>
  );
}
