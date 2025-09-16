import React, { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';

interface Franchise {
  id?: number;
  corporate_id: number;
  franchise_name: string;
  franchise_email?: string;
  franchise_phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
}

interface Props {
  corporationId: number;
  onSelect?: (f: Franchise) => void;
}

export default function FranchiseList({ corporationId, onSelect }: Props) {
  const [franchises, setFranchises] = useState<Franchise[]>([]);
  const [filter, setFilter] = useState('');
  const [selection, setSelection] = useState<Franchise | null>(null);

  useEffect(() => {
    fetch(`http://localhost:4000/franchise?corporate_id=${corporationId}`)
      .then((r) => r.json())
      .then(setFranchises)
      .catch((err) => console.error(err));
  }, [corporationId]);

  const filtered = franchises.filter(f => f.franchise_name.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div>
      <div className="flex justify-content-between mb-2">
        <span className="p-input-icon-left" style={{ width: '60%' }}>
          <i className="pi pi-search" />
          <InputText placeholder="Search franchises..." value={filter} onChange={(e) => setFilter(e.target.value)} style={{ width: '100%' }} />
        </span>
        <div>
          <Button label="Add Franchise" icon="pi pi-plus" className="p-button-sm p-button-outlined" />
        </div>
      </div>

      <DataTable value={filtered} paginator rows={5} selectionMode="single" selection={selection} onSelectionChange={(e) => { setSelection(e.value); onSelect?.(e.value); }}>
        <Column field="franchise_name" header="Franchise Name" />
        <Column field="city" header="City" />
        <Column field="franchise_email" header="Email" />
        <Column header="Action" body={(rowData: Franchise) => (
          <Button label="Select" onClick={() => { setSelection(rowData); onSelect?.(rowData); }} />
        )} />
      </DataTable>
    </div>
  );
}
