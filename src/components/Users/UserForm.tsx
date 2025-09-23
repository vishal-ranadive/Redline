import React, { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";
import { Checkbox } from "primereact/checkbox";
import { Message } from "primereact/message";
import { Card } from "primereact/card";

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
    <div className="">
      <Card className="shadow-2">
        <div className="flex align-items-center justify-content-between mb-4">
          <h2 className="text-2xl font-bold m-0">
            {userId ? "Edit User" : "Add New User"}
          </h2>
        </div>

        {!userId && (
          <Message
            severity="info"
            text="Default password will be set to '12345'. User can change it after first login."
            className="mb-4 w-full"
          />
        )}

        <form onSubmit={handleSubmit}>
          {/* Personal Information Section */}
          <div className="mb-5">
            <h3 className="text-lg font-semibold mb-3 border-bottom-1 surface-border pb-2">
              👤 Personal Information
            </h3>
            <div className="grid">
              <div className="col-12 md:col-3">
                <div className="field">
                  <label htmlFor="firstName" className="font-medium block mb-2">
                    First Name *
                  </label>
                  <InputText
                    id="firstName"
                    value={user.firstName || ""}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    required
                    className="w-full"
                    placeholder="Enter first name"
                  />
                </div>
              </div>

              <div className="col-12 md:col-3">
                <div className="field">
                  <label htmlFor="lastName" className="font-medium block mb-2">
                    Last Name *
                  </label>
                  <InputText
                    id="lastName"
                    value={user.lastName || ""}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    required
                    className="w-full"
                    placeholder="Enter last name"
                  />
                </div>
              </div>

              <div className="col-12 md:col-3">
                <div className="field">
                  <label htmlFor="email" className="font-medium block mb-2">
                    Email *
                  </label>
                  <InputText
                    id="email"
                    type="email"
                    value={user.email || ""}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                    className="w-full"
                    placeholder="Enter email address"
                  />
                </div>
              </div>

              <div className="col-12 md:col-3">
                <div className="field">
                  <label htmlFor="contactPhone" className="font-medium block mb-2">
                    Phone Number
                  </label>
                  <InputText
                    id="contactPhone"
                    value={user.contactPhone || ""}
                    onChange={(e) => handleInputChange("contactPhone", e.target.value)}
                    className="w-full"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Role & Organization Section */}
          <div className="mb-5">
            <h3 className="text-lg font-semibold mb-3 border-bottom-1 surface-border pb-2">
              🏢 Role & Organization
            </h3>
            <div className="grid">
              <div className="col-12 md:col-3">
                <div className="field">
                  <label htmlFor="role" className="font-medium block mb-2">
                    Role *
                  </label>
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
              </div>

              <div className="col-12 md:col-3">
                <div className="field">
                  <label htmlFor="corporateId" className="font-medium block mb-2">
                    Corporate
                  </label>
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
              </div>

              <div className="col-12 md:col-3">
                <div className="field">
                  <label htmlFor="franchiseId" className="font-medium block mb-2">
                    Franchise
                  </label>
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
              </div>

              <div className="col-12 md:col-3">
                <div className="field">
                  <label htmlFor="fireStationId" className="font-medium block mb-2">
                    Fire Station
                  </label>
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
              </div>
            </div>
          </div>

          {/* Security Section */}
          <div className="mb-5">
            <h3 className="text-lg font-semibold mb-3 border-bottom-1 surface-border pb-2">
              🔒 Security Settings
            </h3>
            <div className="grid">
              {userId && (
                <div className="col-12 md:col-8">
                  <div className="field">
                    <label htmlFor="password" className="font-medium block mb-2">
                      Change Password
                    </label>
                    <InputText
                      id="password"
                      type="password"
                      value={user.password || ""}
                      onChange={(e) => handleInputChange("password", e.target.value)}
                      className="w-full"
                      placeholder="Leave blank to keep current password"
                    />
                    <small className="text-500">Leave empty to maintain current password</small>
                  </div>
                </div>
              )}
              
              <div className="col-12 md:col-4">
                <div className="field flex align-items-center mt-3">
                  <Checkbox
                    inputId="status"
                    checked={user.status || false}
                    onChange={(e) => handleInputChange("status", e.checked)}
                    className="mr-2"
                  />
                  <label htmlFor="status" className="font-medium">
                    Active User Account
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid pt-3 border-top-1 surface-border">
            <div className="col-12 md:col-6 flex order-2 md:order-1 justify-content-start md:justify-content-start">
              <Button
                type="button"
                label="Cancel"
                icon="pi pi-times"
                className="p-button-outlined p-button-secondary"
                onClick={onCancel}
                disabled={isLoading}
              />
            </div>
            
            <div className="col-12 md:col-6 flex order-1 md:order-2 justify-content-end gap-2">
              <Button
                type="button"
                label="Reset Form"
                icon="pi pi-refresh"
                className="p-button-outlined p-button-help"
                onClick={() => setUser({ status: true, password: "12345" })}
                disabled={isLoading}
              />
              <Button
                type="submit"
                label={userId ? "Update User" : "Create User"}
                icon="pi pi-check"
                loading={isLoading}
                className="min-w-10rem"
              />
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}