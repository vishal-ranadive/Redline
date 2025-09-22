import React, { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Tag } from "primereact/tag";
import { Dialog } from "primereact/dialog";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  contactPhone: string;
  franchiseId: number;
  corporateId: number;
  fireStationId: number;
  role: string;
  status: boolean;
  lastLogin: string;
}

interface UsersTableProps {
  onViewUser: (userId: string) => void;
  onEditUser: (userId: string) => void;
}

export default function UsersTable({ onViewUser, onEditUser }: UsersTableProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userDialogVisible, setUserDialogVisible] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch("http://localhost:4000/users");
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const getRoleSeverity = (role: string) => {
    switch (role) {
      case "ROLE_ADMIN": return "danger";
      case "ROLE_CORPORATE": return "warning";
      case "ROLE_FRANCHISE": return "info";
      case "ROLE_STATION": return "success";
      default: return null;
    }
  };

  const statusBodyTemplate = (user: User) => {
    return (
      <Tag 
        value={user.status ? "Active" : "Inactive"} 
        severity={user.status ? "success" : "danger"} 
      />
    );
  };

  const roleBodyTemplate = (user: User) => {
    const roleName = user.role.replace("ROLE_", "");
    return (
      <Tag 
        value={roleName} 
        severity={getRoleSeverity(user.role)} 
      />
    );
  };

  const actionBodyTemplate = (user: User) => {
    return (
      <div className="flex gap-2">
        <Button 
          icon="pi pi-eye" 
          className="p-button-rounded p-button-info p-button-text"
          onClick={() => handleViewUser(user)}
        />
        <Button 
          icon="pi pi-pencil" 
          className="p-button-rounded p-button-success p-button-text"
          onClick={() => onEditUser(user.id)}
        />
      </div>
    );
  };

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setUserDialogVisible(true);
  };

  const userDialogFooter = (
    <div>
      <Button 
        label="Edit User" 
        icon="pi pi-pencil" 
        onClick={() => {
          if (selectedUser) {
            onEditUser(selectedUser.id);
            setUserDialogVisible(false);
          }
        }}
      />
    </div>
  );

  return (
    <>
      <DataTable 
        value={users} 
        paginator 
        rows={10}
        stripedRows
        showGridlines
        responsiveLayout="scroll"
        emptyMessage="No users found."
      >
        <Column field="id" header="ID" sortable />
        <Column 
          header="Name" 
          body={(user: User) => `${user.firstName} ${user.lastName}`}
          sortable 
          sortField="firstName"
        />
        <Column field="email" header="Email" sortable />
        <Column field="contactPhone" header="Phone" />
        <Column field="role" header="Role" body={roleBodyTemplate} sortable />
        <Column field="status" header="Status" body={statusBodyTemplate} sortable />
        <Column 
          header="Last Login" 
          body={(user: User) => new Date(user.lastLogin).toLocaleDateString()}
          sortable 
        />
        <Column header="Actions" body={actionBodyTemplate} />
      </DataTable>

      <Dialog 
        visible={userDialogVisible} 
        style={{ width: '500px', padding:".5rem" }}
        header="User Details"
        modal 
        footer={userDialogFooter}
        onHide={() => setUserDialogVisible(false)}
      >
        {selectedUser && (
          <div className="grid grid-cols-2 gap-3 ">
            <div><strong>ID:</strong> {selectedUser.id}</div>
            <div><strong>Name:</strong> {selectedUser.firstName} {selectedUser.lastName}</div>
            <div><strong>Email:</strong> {selectedUser.email}</div>
            <div><strong>Phone:</strong> {selectedUser.contactPhone}</div>
            <div><strong>Role:</strong> {selectedUser.role.replace("ROLE_", "")}</div>
            <div><strong>Status:</strong> {selectedUser.status ? "Active" : "Inactive"}</div>
            <div><strong>Last Login:</strong> {new Date(selectedUser.lastLogin).toLocaleString()}</div>
          </div>
        )}
      </Dialog>


      
    </>
  );
}