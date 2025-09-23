import React, { useEffect, useState } from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import UsersTable from "./UsersTable";
import UserForm from "./UserForm";
import RolePermissionsManager from "./RolePermissionsManager";

type ViewMode = "list" | "form" | "roles";

export default function UserManagement() {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  const handleViewUser = (userId: string) => {
    setSelectedUserId(userId);
    setViewMode("form");
  };

  const handleEditUser = (userId: string) => {
    setSelectedUserId(userId);
    setViewMode("form");
  };

  const handleAddUser = () => {
    setSelectedUserId(null);
    setViewMode("form");
  };

  const handleBackToList = () => {
    setSelectedUserId(null);
    setViewMode("list");
  };

  const handleManageRoles = () => {
    setViewMode("roles");
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">

        
        {viewMode === "list" && (
          <div className="flex gap-2">
            <Button 
              label="Manage Role Permissions" 
              icon="pi pi-shield" 
              className="p-button-outlined"
              onClick={handleManageRoles}
            />
            <Button 
              label="Add New User" 
              icon="pi pi-plus" 
              onClick={handleAddUser}
            />
          </div>
        )}
        
        {(viewMode === "form" || viewMode === "roles") && (
          <Button 
            label="Back to Users List" 
            icon="pi pi-arrow-left" 
            className="p-button-outlined"
            onClick={handleBackToList}
          />
        )}
      </div>

      <Card>
        {viewMode === "list" && (
          <UsersTable 
            onViewUser={handleViewUser}
            onEditUser={handleEditUser}
          />
        )}
        
        {viewMode === "form" && (
          <UserForm 
            userId={selectedUserId}
            onSave={handleBackToList}
            onCancel={handleBackToList}
          />
        )}
        
        {viewMode === "roles" && (
          <RolePermissionsManager />
        )}
      </Card>
    </div>
  );
}