import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { Card } from "primereact/card";
import { classNames } from "primereact/utils";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";

interface Franchise {
  id?: number;
  corporate_id: number;
  franchise_name: string;
  franchise_email: string;
  franchise_phone: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
}

const FranchisePage: React.FC = () => {
  const [franchises, setFranchises] = useState<Franchise[]>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "box">("list");

  // Dialog state
  const [dialogVisible, setDialogVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [editingFranchise, setEditingFranchise] = useState<Franchise | null>(
    null
  );

  useEffect(() => {
    fetch("http://localhost:4000/franchise")
      .then((res) => res.json())
      .then(setFranchises);
  }, []);

  const openNew = () => {
    setEditingFranchise({
      corporate_id: 1,
      franchise_name: "",
      franchise_email: "",
      franchise_phone: "",
      address: "",
      city: "",
      state: "",
      zip_code: "",
    });
    setSubmitted(false);
    setDialogVisible(true);
  };

  const hideDialog = () => {
    setDialogVisible(false);
  };

  const saveFranchise = async () => {
    setSubmitted(true);

    if (!editingFranchise?.franchise_name || !editingFranchise.franchise_email)
      return;

    if (editingFranchise.id) {
      // update
      await fetch(`http://localhost:4000/franchise/${editingFranchise.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingFranchise),
      });
    } else {
      // add
      await fetch("http://localhost:4000/franchise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingFranchise),
      });
    }

    const data = await fetch("http://localhost:4000/franchise").then((r) =>
      r.json()
    );
    setFranchises(data);
    setDialogVisible(false);
  };

  const editFranchise = (franchise: Franchise) => {
    setEditingFranchise({ ...franchise });
    setDialogVisible(true);
  };

  // const deleteFranchise = async (id?: number) => {
  //   if (!id) return;
  //   await fetch(`http://localhost:4000/franchise/${id}`, { method: "DELETE" });
  //   setFranchises(franchises.filter((f) => f.id !== id));
  // };

  const deleteFranchise = (id: number | undefined) => {
    console.log("Deleting franchise with id:", id);
    confirmDialog({
      message: "Are you sure you want to delete this franchise?",
      header: "Confirmation",
      icon: "pi pi-exclamation-triangle",
      acceptLabel: "Yes",
      rejectLabel: "No",
      acceptClassName: "p-button-danger",
      accept: () => {
        setFranchises(franchises.filter((f) => f.id !== id));
        // TODO: also call API DELETE /franchise/:id
      },
    });
  };

  const franchiseForm = (
    <div className="p-fluid formgrid grid">
      <div className="field col-12">
        <label htmlFor="franchise_name">Name*</label>
        <InputText
          id="franchise_name"
          value={editingFranchise?.franchise_name || ""}
          onChange={(e) =>
            setEditingFranchise({
              ...editingFranchise!,
              franchise_name: e.target.value,
            })
          }
          className={classNames({
            "p-invalid": submitted && !editingFranchise?.franchise_name,
          })}
        />
      </div>
      <div className="field col-12">
        <label htmlFor="franchise_email">Email*</label>
        <InputText
          id="franchise_email"
          value={editingFranchise?.franchise_email || ""}
          onChange={(e) =>
            setEditingFranchise({
              ...editingFranchise!,
              franchise_email: e.target.value,
            })
          }
          className={classNames({
            "p-invalid": submitted && !editingFranchise?.franchise_email,
          })}
        />
      </div>
      <div className="field col-12">
        <label htmlFor="franchise_phone">Phone</label>
        <InputText
          id="franchise_phone"
          value={editingFranchise?.franchise_phone || ""}
          onChange={(e) =>
            setEditingFranchise({
              ...editingFranchise!,
              franchise_phone: e.target.value,
            })
          }
        />
      </div>
      <div className="field col-12">
        <label htmlFor="address">Address</label>
        <InputText
          id="address"
          value={editingFranchise?.address || ""}
          onChange={(e) =>
            setEditingFranchise({
              ...editingFranchise!,
              address: e.target.value,
            })
          }
        />
      </div>
      <div className="field col-6">
        <label htmlFor="city">City</label>
        <InputText
          id="city"
          value={editingFranchise?.city || ""}
          onChange={(e) =>
            setEditingFranchise({ ...editingFranchise!, city: e.target.value })
          }
        />
      </div>
      <div className="field col-3">
        <label htmlFor="state">State</label>
        <InputText
          id="state"
          value={editingFranchise?.state || ""}
          onChange={(e) =>
            setEditingFranchise({ ...editingFranchise!, state: e.target.value })
          }
        />
      </div>
      <div className="field col-3">
        <label htmlFor="zip_code">Zip</label>
        <InputText
          id="zip_code"
          value={editingFranchise?.zip_code || ""}
          onChange={(e) =>
            setEditingFranchise({
              ...editingFranchise!,
              zip_code: e.target.value,
            })
          }
        />
      </div>
    </div>
  );

  return (
    <div className="p-4">
      <ConfirmDialog />
      {/* Header with search and Add */}
      <div className="flex justify-content-between mb-3">
        <span className="p-input-icon-left">
          <i className="pi pi-search" />
          <InputText
            placeholder="Search..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
          />
        </span>
        <div className="flex gap-2">
          <Button
            icon="pi pi-th-large"
            className={
              viewMode === "box" ? "p-button-primary" : "p-button-text"
            }
            onClick={() => setViewMode("box")}
          />
          <Button
            icon="pi pi-list"
            className={
              viewMode === "list" ? "p-button-primary" : "p-button-text"
            }
            onClick={() => setViewMode("list")}
          />
          <Button label="Add" icon="pi pi-plus" onClick={openNew} />
        </div>
      </div>

      {/* List/Table view */}
      {viewMode === "list" ? (
        <DataTable
          value={franchises}
          paginator
          rows={5}
          globalFilter={globalFilter}
          emptyMessage="No franchises found"
        >
          <Column field="franchise_name" header="Name" sortable />
          <Column field="franchise_email" header="Email" />
          <Column field="city" header="City" />
          <Column
            body={(row) => (
              <div className="flex gap-2">
                <Button
                  icon="pi pi-pencil"
                  onClick={() => editFranchise(row)}
                />
                <Button
                  icon="pi pi-trash"
                  severity="danger"
                  onClick={() => deleteFranchise(row.id)}
                />
              </div>
            )}
          />
        </DataTable>
      ) : (
        <div className="grid">
          {franchises
            .filter((f) =>
              f.franchise_name
                .toLowerCase()
                .includes(globalFilter.toLowerCase())
            )
            .map((f) => (
              <div key={f.id} className="col-12 md:col-4">
                <Card
                  title={f.franchise_name}
                  subTitle={f.franchise_email}
                  footer={
                    <div className="flex gap-2">
                      <Button
                        icon="pi pi-pencil"
                        onClick={() => editFranchise(f)}
                      />
                      <Button
                        icon="pi pi-trash"
                        severity="danger"
                        onClick={() => deleteFranchise(f.id)}
                      />
                    </div>
                  }
                >
                  <p>{f.address}</p>
                  <p>
                    {f.city}, {f.state} {f.zip_code}
                  </p>
                </Card>
              </div>
            ))}
        </div>
      )}

      {/* Dialog for Add/Edit */}
      <Dialog
        visible={dialogVisible}
        header={editingFranchise?.id ? "Edit Franchise" : "Add Franchise"}
        modal
        onHide={hideDialog}
        style={{ width: "100%", maxWidth: "500px" }} // 👈 controls dialog width
        breakpoints={{ "960px": "75vw", "640px": "90vw" }} // responsive
        footer={
          <div className="max-w-full flex justify-content-end gap-2">
            <Button label="Cancel" icon="pi pi-times" onClick={hideDialog} />
            <Button label="Save" icon="pi pi-check" onClick={saveFranchise} />
          </div>
        }
      >
        {franchiseForm}
      </Dialog>
    </div>
  );
};

export default FranchisePage;
