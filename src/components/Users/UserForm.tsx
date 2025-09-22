import React, { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";
import { Checkbox } from "primereact/checkbox";
import { Message } from "primereact/message";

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
  password: string;
  status: boolean;
  lastLogin: string;
}

interface DropdownOption {
  label: string;
  value: any;
}

interface UserFormProps {
  userId: string | null;
  onSave: () => void;
  onCancel: () => void;
}

export default function UserForm({ userId, onSave, onCancel }: UserFormProps) {
  const [user, setUser] = useState<Partial<User>>({
    status: true,
    password: "12345",
  });
  const [roles, setRoles] = useState<DropdownOption[]>([]);
  const [franchises, setFranchises] = useState<DropdownOption[]>([]);
  const [corporates, setCorporates] = useState<DropdownOption[]>([]);
  const [fireStations, setFireStations] = useState<DropdownOption[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchDropdownData();
    if (userId) {
      fetchUser();
    }
  }, [userId]);

  const fetchDropdownData = async () => {
    try {
      const [rolesRes, franchisesRes, corporatesRes, stationsRes] =
        await Promise.all([
          fetch("http://localhost:4000/roles"),
          fetch("http://localhost:4000/franchises"),
          fetch("http://localhost:4000/corporates"),
          fetch("http://localhost:4000/fireStations"),
        ]);

      const rolesData = await rolesRes.json();
      const franchisesData = await franchisesRes.json();
      const corporatesData = await corporatesRes.json();
      const stationsData = await stationsRes.json();

      setRoles(
        rolesData.map((role: any) => ({
          label: role.name.replace("ROLE_", ""),
          value: role.name,
        }))
      );

      setFranchises(
        franchisesData.map((f: any) => ({
          label: f.franchise_name,
          value: f.id,
        }))
      );

      setCorporates(
        corporatesData.map((c: any) => ({
          label: c.name,
          value: c.id,
        }))
      );

      // Updated for fireStations structure
      setFireStations(
        stationsData.map((s: any) => ({
          label: s.fire_station_name,
          value: s.fire_station_id,
        }))
      );
    } catch (error) {
      console.error("Error fetching dropdown data:", error);
    }
  };

  const fetchUser = async () => {
    try {
      const response = await fetch(`http://localhost:4000/users/${userId}`);
      const userData = await response.json();
      setUser(userData);
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const url = userId
        ? `http://localhost:4000/users/${userId}`
        : "http://localhost:4000/users";
      const method = userId ? "PUT" : "POST";

      const userToSave = {
        ...user,
        lastLogin: userId ? user.lastLogin : new Date().toISOString(),
      };

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userToSave),
      });

      if (response.ok) {
        onSave();
      }
    } catch (error) {
      console.error("Error saving user:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof User, value: any) => {
    setUser((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="p-fluid">
      <h2>{userId ? "Edit User" : "Add New User"}</h2>

      {!userId && (
        <Message
          severity="info"
          text="Default password will be set to '12345'. User can change it after first login."
          className="mb-3"
        />
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="field">
            <label htmlFor="firstName">First Name *</label>
            <InputText
              id="firstName"
              value={user.firstName || ""}
              onChange={(e) => handleInputChange("firstName", e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="lastName">Last Name *</label>
            <InputText
              id="lastName"
              value={user.lastName || ""}
              onChange={(e) => handleInputChange("lastName", e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="email">Email *</label>
            <InputText
              id="email"
              type="email"
              value={user.email || ""}
              onChange={(e) => handleInputChange("email", e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="contactPhone">Phone</label>
            <InputText
              id="contactPhone"
              value={user.contactPhone || ""}
              onChange={(e) =>
                handleInputChange("contactPhone", e.target.value)
              }
            />
          </div>

          <div className="field">
            <label htmlFor="role">Role *</label>
            <Dropdown
              id="role"
              value={user.role}
              options={roles}
              onChange={(e) => handleInputChange("role", e.value)}
              placeholder="Select a role"
              className="w-full"
              required
              filter
              filterBy="label"
            />
          </div>

          <div className="field">
            <label htmlFor="corporateId">Corporate</label>
            <Dropdown
              id="corporateId"
              value={user.corporateId}
              options={corporates}
              onChange={(e) => handleInputChange("corporateId", e.value)}
              placeholder="Select corporate"
              className="w-full"
              filter
              filterBy="label"
            />
          </div>

          <div className="field">
            <label htmlFor="franchiseId">Franchise</label>
            <Dropdown
              id="franchiseId"
              value={user.franchiseId}
              options={franchises}
              onChange={(e) => handleInputChange("franchiseId", e.value)}
              placeholder="Select franchise"
              className="w-full"
              filter
              filterBy="label"
            />
          </div>

          <div className="field">
            <label htmlFor="fireStationId">Fire Station</label>
            <Dropdown
              id="fireStationId"
              value={user.fireStationId}
              options={fireStations}
              onChange={(e) => handleInputChange("fireStationId", e.value)}
              placeholder="Select fire station"
              className="w-full"
              filter
              filterBy="label"
            />
          </div>

          {userId && (
            <div className="field">
              <label htmlFor="password">Password</label>
              <InputText
                id="password"
                type="password"
                value={user.password || ""}
                onChange={(e) => handleInputChange("password", e.target.value)}
                placeholder="Leave blank to keep current password"
              />
            </div>
          )}
        </div>

        <div className="field-checkbox mt-3">
          <Checkbox
            inputId="status"
            checked={user.status || false}
            onChange={(e) => handleInputChange("status", e.checked)}
          />
          <label htmlFor="status" className="ml-2">
            Active User
          </label>
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <Button
            type="button"
            label="Cancel"
            icon="pi pi-times"
            className="p-button-outlined"
            onClick={onCancel}
          />
          <Button
            type="submit"
            label={userId ? "Update User" : "Create User"}
            icon="pi pi-check"
            loading={isLoading}
          />
        </div>
      </form>
    </div>
  );
}
