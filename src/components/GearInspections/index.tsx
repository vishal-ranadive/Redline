// pages/GearInspections.tsx
import React, { useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { TabView, TabPanel } from 'primereact/tabview';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Calendar } from 'primereact/calendar';
import { Dropdown } from 'primereact/dropdown';
import { Toast } from 'primereact/toast';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { useRef } from 'react';

interface GearItem {
  id: string;
  type: string;
  purchaseDate: string;
  lastInspection: string;
  status: string;
  vendor: string;
  cost: number;
  warranty: string;
  procurementDate: string;
  currentStatus: string;
}

interface InspectionRecord {
  id: string;
  date: string;
  inspector: string;
  outcome: string;
  notes: string;
  gearId: string;
}

interface CleaningRecord {
  id: string;
  date: string;
  method: string;
  personnel: string;
  gearId: string;
}

interface RepairLog {
  id: string;
  date: string;
  issue: string;
  partsReplaced: string[];
  technician: string;
  gearId: string;
}

const GearInspections: React.FC = () => {
  const toast = useRef<Toast>(null);
  const [selectedGear, setSelectedGear] = useState<GearItem | null>(null);
  const [gear, setGear] = useState<GearItem[]>([
    { id: 'G001', type: 'SCBA', purchaseDate: '2023-01-15', lastInspection: '2023-10-20', status: 'Good', vendor: 'FireTech', cost: 4500, warranty: '2 years', procurementDate: '2023-01-15', currentStatus: 'In Use' },
    { id: 'G002', type: 'Turnout Gear', purchaseDate: '2022-08-10', lastInspection: '2023-09-15', status: 'Needs Repair', vendor: 'SafetyFirst', cost: 1200, warranty: '1 year', procurementDate: '2022-08-10', currentStatus: 'Needs Repair' },
    { id: 'G003', type: 'Hose', purchaseDate: '2023-03-22', lastInspection: '2023-10-05', status: 'Good', vendor: 'AquaFlow', cost: 800, warranty: '3 years', procurementDate: '2023-03-22', currentStatus: 'In Use' }
  ]);

  const [inspections, setInspections] = useState<InspectionRecord[]>([
    { id: 'I001', date: '2023-10-20', inspector: 'John Smith', outcome: 'Pass', notes: 'All components functioning properly', gearId: 'G001' },
    { id: 'I002', date: '2023-07-15', inspector: 'Jane Doe', outcome: 'Pass', notes: 'Routine maintenance performed', gearId: 'G001' },
    { id: 'I003', date: '2023-09-15', inspector: 'Mike Johnson', outcome: 'Fail', notes: 'Needs valve replacement', gearId: 'G002' }
  ]);

  const [cleaningRecords, setCleaningRecords] = useState<CleaningRecord[]>([
    { id: 'C001', date: '2023-10-21', method: 'Chemical Wash', personnel: 'Clean Team A', gearId: 'G001' },
    { id: 'C002', date: '2023-07-16', method: 'Steam Clean', personnel: 'Clean Team B', gearId: 'G001' },
    { id: 'C003', date: '2023-09-16', method: 'Pressure Wash', personnel: 'Clean Team C', gearId: 'G002' }
  ]);

  const [repairLogs, setRepairLogs] = useState<RepairLog[]>([
    { id: 'R001', date: '2023-06-10', issue: 'Valve replacement', partsReplaced: ['Main valve'], technician: 'Tech Mike', gearId: 'G001' },
    { id: 'R002', date: '2023-01-05', issue: 'Pressure calibration', partsReplaced: ['Gauge'], technician: 'Tech Sarah', gearId: 'G001' },
    { id: 'R003', date: '2023-09-20', issue: 'Seam repair', partsReplaced: ['Thread', 'Fabric patch'], technician: 'Tech Alex', gearId: 'G002' }
  ]);

  const [displayDialog, setDisplayDialog] = useState(false);
  const [displayInspectionDialog, setDisplayInspectionDialog] = useState(false);
  const [displayCleaningDialog, setDisplayCleaningDialog] = useState(false);
  const [displayRepairDialog, setDisplayRepairDialog] = useState(false);
  const [newGear, setNewGear] = useState<Partial<GearItem>>({});
  const [newInspection, setNewInspection] = useState<Partial<InspectionRecord>>({});
  const [newCleaning, setNewCleaning] = useState<Partial<CleaningRecord>>({});
  const [newRepair, setNewRepair] = useState<Partial<RepairLog>>({});
  const [editing, setEditing] = useState(false);

  // Status options
  const statusOptions = [
    { label: 'Good', value: 'Good' },
    { label: 'Needs Repair', value: 'Needs Repair' },
    { label: 'Out of Service', value: 'Out of Service' }
  ];

  const currentStatusOptions = [
    { label: 'In Use', value: 'In Use' },
    { label: 'Retired', value: 'Retired' },
    { label: 'Needs Repair', value: 'Needs Repair' }
  ];

  const outcomeOptions = [
    { label: 'Pass', value: 'Pass' },
    { label: 'Fail', value: 'Fail' },
    { label: 'Conditional', value: 'Conditional' }
  ];

  const methodOptions = [
    { label: 'Chemical Wash', value: 'Chemical Wash' },
    { label: 'Steam Clean', value: 'Steam Clean' },
    { label: 'Pressure Wash', value: 'Pressure Wash' },
    { label: 'Manual Cleaning', value: 'Manual Cleaning' }
  ];

  const statusBodyTemplate = (rowData: GearItem) => {
    const severity = rowData.status === 'Good' ? 'success' : 
                    rowData.status === 'Needs Repair' ? 'warning' : 'danger';
    
    return (
      <span className={`p-tag p-tag-${severity}`}>
        {rowData.status}
      </span>
    );
  };

  const actionBodyTemplate = (rowData: GearItem) => {
    return (
      <div className="flex gap-2">
        <Button 
          icon="pi pi-eye" 
          className="p-button-info p-button-sm" 
          onClick={() => setSelectedGear(rowData)} 
          tooltip="View Details"
        />
        <Button 
          icon="pi pi-pencil" 
          className="p-button-warning p-button-sm" 
          onClick={() => editGear(rowData)}
          tooltip="Edit Gear"
        />
        <Button 
          icon="pi pi-trash" 
          className="p-button-danger p-button-sm" 
          onClick={() => confirmDeleteGear(rowData)}
          tooltip="Delete Gear"
        />
      </div>
    );
  };

  const editGear = (gear: GearItem) => {
    setNewGear({ ...gear });
    setEditing(true);
    setDisplayDialog(true);
  };

  const confirmDeleteGear = (gear: GearItem) => {
    confirmDialog({
      message: `Are you sure you want to delete ${gear.type} (${gear.id})?`,
      header: 'Delete Confirmation',
      icon: 'pi pi-exclamation-triangle',
      accept: () => deleteGear(gear.id)
    });
  };

  const deleteGear = (id: string) => {
    setGear(gear.filter(item => item.id !== id));
    setInspections(inspections.filter(item => item.gearId !== id));
    setCleaningRecords(cleaningRecords.filter(item => item.gearId !== id));
    setRepairLogs(repairLogs.filter(item => item.gearId !== id));
    
    if (selectedGear?.id === id) {
      setSelectedGear(null);
    }
    
    toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Gear deleted successfully' });
  };

  const openNewGearDialog = () => {
    setNewGear({
      id: `G${String(gear.length + 1).padStart(3, '0')}`,
      type: '',
      purchaseDate: new Date().toISOString().split('T')[0],
      lastInspection: new Date().toISOString().split('T')[0],
      status: 'Good',
      vendor: '',
      cost: 0,
      warranty: '',
      procurementDate: new Date().toISOString().split('T')[0],
      currentStatus: 'In Use'
    });
    setEditing(false);
    setDisplayDialog(true);
  };

  const saveGear = () => {
    if (editing) {
      setGear(gear.map(item => item.id === newGear.id ? newGear as GearItem : item));
      toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Gear updated successfully' });
    } else {
      setGear([...gear, newGear as GearItem]);
      toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Gear added successfully' });
    }
    setDisplayDialog(false);
    setNewGear({});
  };

  const openNewInspectionDialog = () => {
    setNewInspection({
      id: `I${String(inspections.length + 1).padStart(3, '0')}`,
      date: new Date().toISOString().split('T')[0],
      inspector: '',
      outcome: 'Pass',
      notes: '',
      gearId: selectedGear?.id
    });
    setDisplayInspectionDialog(true);
  };

  const saveInspection = () => {
    setInspections([...inspections, newInspection as InspectionRecord]);
    setDisplayInspectionDialog(false);
    setNewInspection({});
    toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Inspection record added' });
  };

  const openNewCleaningDialog = () => {
    setNewCleaning({
      id: `C${String(cleaningRecords.length + 1).padStart(3, '0')}`,
      date: new Date().toISOString().split('T')[0],
      method: 'Chemical Wash',
      personnel: '',
      gearId: selectedGear?.id
    });
    setDisplayCleaningDialog(true);
  };

  const saveCleaning = () => {
    setCleaningRecords([...cleaningRecords, newCleaning as CleaningRecord]);
    setDisplayCleaningDialog(false);
    setNewCleaning({});
    toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Cleaning record added' });
  };

  const openNewRepairDialog = () => {
    setNewRepair({
      id: `R${String(repairLogs.length + 1).padStart(3, '0')}`,
      date: new Date().toISOString().split('T')[0],
      issue: '',
      partsReplaced: [],
      technician: '',
      gearId: selectedGear?.id
    });
    setDisplayRepairDialog(true);
  };

  const saveRepair = () => {
    setRepairLogs([...repairLogs, newRepair as RepairLog]);
    setDisplayRepairDialog(false);
    setNewRepair({});
    toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Repair log added' });
  };

  const gearDialogFooter = (
    <>
      <Button label="Cancel" icon="pi pi-times" className="p-button-text" onClick={() => setDisplayDialog(false)} />
      <Button label="Save" icon="pi pi-check" onClick={saveGear} />
    </>
  );

  const inspectionDialogFooter = (
    <>
      <Button label="Cancel" icon="pi pi-times" className="p-button-text" onClick={() => setDisplayInspectionDialog(false)} />
      <Button label="Save" icon="pi pi-check" onClick={saveInspection} />
    </>
  );

  const cleaningDialogFooter = (
    <>
      <Button label="Cancel" icon="pi pi-times" className="p-button-text" onClick={() => setDisplayCleaningDialog(false)} />
      <Button label="Save" icon="pi pi-check" onClick={saveCleaning} />
    </>
  );

  const repairDialogFooter = (
    <>
      <Button label="Cancel" icon="pi pi-times" className="p-button-text" onClick={() => setDisplayRepairDialog(false)} />
      <Button label="Save" icon="pi pi-check" onClick={saveRepair} />
    </>
  );

  const filteredInspections = inspections.filter(inspection => inspection.gearId === selectedGear?.id);
  const filteredCleaningRecords = cleaningRecords.filter(record => record.gearId === selectedGear?.id);
  const filteredRepairLogs = repairLogs.filter(log => log.gearId === selectedGear?.id);

  return (
    <div className="page-container">
      <Toast ref={toast} />
      <ConfirmDialog />
      
      <div className="flex justify-content-between align-items-center mb-4">
        <h1>🧰 Gear Inspections</h1>
        <Button 
          label="Add New Gear" 
          icon="pi pi-plus" 
          className="p-button-success" 
          onClick={openNewGearDialog} 
        />
      </div>
      
      <div className="card">
        <DataTable value={gear} selection={selectedGear} onSelectionChange={(e) => setSelectedGear(e.value)} 
                  dataKey="id" paginator rows={5} rowsPerPageOptions={[5, 10, 25]} 
                  selectionMode="single" className="p-datatable-gridlines">
          <Column field="id" header="Gear ID" sortable></Column>
          <Column field="type" header="Type" sortable></Column>
          <Column field="purchaseDate" header="Purchase Date" sortable></Column>
          <Column field="lastInspection" header="Last Inspection" sortable></Column>
          <Column field="status" header="Status" body={statusBodyTemplate} sortable></Column>
          <Column body={actionBodyTemplate} header="Actions" style={{ width: '150px' }}></Column>
        </DataTable>
      </div>

      {selectedGear && (
        <div className="card mt-4">
          <div className="flex justify-content-between align-items-center mb-4">
            <h2>Gear Details: {selectedGear.type} ({selectedGear.id})</h2>
            <Button 
              label="Edit Gear" 
              icon="pi pi-pencil" 
              className="p-button-warning" 
              onClick={() => editGear(selectedGear)} 
            />
          </div>
          
          <TabView>
            <TabPanel header="Purchase Info">
              <div className="grid">
                <div className="col-6">
                  <p><strong>Vendor:</strong> {selectedGear.vendor}</p>
                  <p><strong>Cost:</strong> ${selectedGear.cost.toLocaleString()}</p>
                </div>
                <div className="col-6">
                  <p><strong>Warranty:</strong> {selectedGear.warranty}</p>
                  <p><strong>Procurement Date:</strong> {selectedGear.procurementDate}</p>
                </div>
              </div>
            </TabPanel>
            
            <TabPanel header="Current Status">
              <p><strong>Status:</strong> {selectedGear.currentStatus}</p>
            </TabPanel>
            
            <TabPanel header="Inspection History">
              <div className="flex justify-content-between align-items-center mb-3">
                <h3>Inspection Records</h3>
                <Button 
                  label="Add Inspection" 
                  icon="pi pi-plus" 
                  className="p-button-success p-button-sm" 
                  onClick={openNewInspectionDialog} 
                />
              </div>
              <DataTable value={filteredInspections} paginator rows={5}>
                <Column field="date" header="Date" sortable></Column>
                <Column field="inspector" header="Inspector" sortable></Column>
                <Column field="outcome" header="Outcome" sortable></Column>
                <Column field="notes" header="Notes"></Column>
              </DataTable>
            </TabPanel>
            
            <TabPanel header="Cleaning Records">
              <div className="flex justify-content-between align-items-center mb-3">
                <h3>Cleaning Records</h3>
                <Button 
                  label="Add Cleaning" 
                  icon="pi pi-plus" 
                  className="p-button-success p-button-sm" 
                  onClick={openNewCleaningDialog} 
                />
              </div>
              <DataTable value={filteredCleaningRecords} paginator rows={5}>
                <Column field="date" header="Date" sortable></Column>
                <Column field="method" header="Method" sortable></Column>
                <Column field="personnel" header="Personnel" sortable></Column>
              </DataTable>
            </TabPanel>
            
            <TabPanel header="Repair Logs">
              <div className="flex justify-content-between align-items-center mb-3">
                <h3>Repair Logs</h3>
                <Button 
                  label="Add Repair" 
                  icon="pi pi-plus" 
                  className="p-button-success p-button-sm" 
                  onClick={openNewRepairDialog} 
                />
              </div>
              <DataTable value={filteredRepairLogs} paginator rows={5}>
                <Column field="date" header="Date" sortable></Column>
                <Column field="issue" header="Issue" sortable></Column>
                <Column field="partsReplaced" header="Parts Replaced" 
                       body={(rowData) => rowData.partsReplaced.join(', ')}></Column>
                <Column field="technician" header="Technician" sortable></Column>
              </DataTable>
            </TabPanel>
          </TabView>
          
          <div className="mt-3">
            <Button label="Export to PDF" icon="pi pi-file-pdf" className="p-button-help mr-2" />
            <Button label="Print" icon="pi pi-print" className="p-button-info" />
          </div>
        </div>
      )}

      {/* Add/Edit Gear Dialog */}
      <Dialog visible={displayDialog} style={{ width: '500px' }} header={editing ? 'Edit Gear' : 'Add New Gear'} 
              modal className="p-fluid" footer={gearDialogFooter} onHide={() => setDisplayDialog(false)}>
        <div className="field">
          <label htmlFor="type">Type</label>
          <InputText id="type" value={newGear.type || ''} onChange={(e) => setNewGear({...newGear, type: e.target.value})} 
                     required autoFocus />
        </div>
        <div className="field">
          <label htmlFor="vendor">Vendor</label>
          <InputText id="vendor" value={newGear.vendor || ''} onChange={(e) => setNewGear({...newGear, vendor: e.target.value})} />
        </div>
        <div className="field">
          <label htmlFor="cost">Cost</label>
          <InputText id="cost" value={newGear.cost?.toString() || ''} 
                     onChange={(e) => setNewGear({...newGear, cost: parseFloat(e.target.value) || 0})} />
        </div>
        <div className="field">
          <label htmlFor="warranty">Warranty</label>
          <InputText id="warranty" value={newGear.warranty || ''} onChange={(e) => setNewGear({...newGear, warranty: e.target.value})} />
        </div>
        <div className="field">
          <label htmlFor="status">Status</label>
          <Dropdown id="status" value={newGear.status} options={statusOptions} 
                    onChange={(e) => setNewGear({...newGear, status: e.value})} 
                    placeholder="Select Status" />
        </div>
        <div className="field">
          <label htmlFor="currentStatus">Current Status</label>
          <Dropdown id="currentStatus" value={newGear.currentStatus} options={currentStatusOptions} 
                    onChange={(e) => setNewGear({...newGear, currentStatus: e.value})} 
                    placeholder="Select Current Status" />
        </div>
      </Dialog>

      {/* Add Inspection Dialog */}
      <Dialog visible={displayInspectionDialog} style={{ width: '500px' }} header="Add Inspection Record" 
              modal className="p-fluid" footer={inspectionDialogFooter} onHide={() => setDisplayInspectionDialog(false)}>
        <div className="field">
          <label htmlFor="inspector">Inspector</label>
          <InputText id="inspector" value={newInspection.inspector || ''} 
                     onChange={(e) => setNewInspection({...newInspection, inspector: e.target.value})} 
                     required />
        </div>
        <div className="field">
          <label htmlFor="outcome">Outcome</label>
          <Dropdown id="outcome" value={newInspection.outcome} options={outcomeOptions} 
                    onChange={(e) => setNewInspection({...newInspection, outcome: e.value})} />
        </div>
        <div className="field">
          <label htmlFor="notes">Notes</label>
          <InputText id="notes" value={newInspection.notes || ''} 
                     onChange={(e) => setNewInspection({...newInspection, notes: e.target.value})} />
        </div>
        <div className="field">
          <label htmlFor="date">Date</label>
          <Calendar id="date" value={new Date(newInspection.date || '')} 
                    onChange={(e) => setNewInspection({...newInspection, date: e.value?.toISOString().split('T')[0]})} 
                    dateFormat="yy-mm-dd" />
        </div>
      </Dialog>

      {/* Add Cleaning Dialog */}
      <Dialog visible={displayCleaningDialog} style={{ width: '500px' }} header="Add Cleaning Record" 
              modal className="p-fluid" footer={cleaningDialogFooter} onHide={() => setDisplayCleaningDialog(false)}>
        <div className="field">
          <label htmlFor="method">Method</label>
          <Dropdown id="method" value={newCleaning.method} options={methodOptions} 
                    onChange={(e) => setNewCleaning({...newCleaning, method: e.value})} />
        </div>
        <div className="field">
          <label htmlFor="personnel">Personnel</label>
          <InputText id="personnel" value={newCleaning.personnel || ''} 
                     onChange={(e) => setNewCleaning({...newCleaning, personnel: e.target.value})} 
                     required />
        </div>
        <div className="field">
          <label htmlFor="cleaningDate">Date</label>
          <Calendar id="cleaningDate" value={new Date(newCleaning.date || '')} 
                    onChange={(e) => setNewCleaning({...newCleaning, date: e.value?.toISOString().split('T')[0]})} 
                    dateFormat="yy-mm-dd" />
        </div>
      </Dialog>

      {/* Add Repair Dialog */}
      <Dialog visible={displayRepairDialog} style={{ width: '500px' }} header="Add Repair Log" 
              modal className="p-fluid" footer={repairDialogFooter} onHide={() => setDisplayRepairDialog(false)}>
        <div className="field">
          <label htmlFor="issue">Issue</label>
          <InputText id="issue" value={newRepair.issue || ''} 
                     onChange={(e) => setNewRepair({...newRepair, issue: e.target.value})} 
                     required />
        </div>
        <div className="field">
          <label htmlFor="parts">Parts Replaced (comma separated)</label>
          <InputText id="parts" value={newRepair.partsReplaced?.join(', ') || ''} 
                     onChange={(e) => setNewRepair({...newRepair, partsReplaced: e.target.value.split(',').map(part => part.trim())})} />
        </div>
        <div className="field">
          <label htmlFor="technician">Technician</label>
          <InputText id="technician" value={newRepair.technician || ''} 
                     onChange={(e) => setNewRepair({...newRepair, technician: e.target.value})} 
                     required />
        </div>
        <div className="field">
          <label htmlFor="repairDate">Date</label>
          <Calendar id="repairDate" value={new Date(newRepair.date || '')} 
                    onChange={(e) => setNewRepair({...newRepair, date: e.value?.toISOString().split('T')[0]})} 
                    dateFormat="yy-mm-dd" />
        </div>
      </Dialog>
    </div>
  );
};

export default GearInspections;