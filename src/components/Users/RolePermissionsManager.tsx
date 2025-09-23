import React, { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Checkbox } from "primereact/checkbox";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { InputText } from "primereact/inputtext";

interface Permission {
  id: string;
  feature: string;
  create: boolean;
  view: boolean;
  update: boolean;
  delete: boolean;
}

interface Role {
  id: string;
  name: string;
  description: string;
}

interface RolePermission {
  id: string;
  roleId: string;
  permissionId: string;
  create: boolean;
  view: boolean;
  update: boolean;
  delete: boolean;
}

interface PermissionWithRole extends Permission {
  rolePermissionId?: string;
  hasPermission?: boolean;
  createAllowed?: boolean;
  viewAllowed?: boolean;
  updateAllowed?: boolean;
  deleteAllowed?: boolean;
}

export default function RolePermissionsManager() {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [rolePermissions, setRolePermissions] = useState<RolePermission[]>([]);
  const [selectedRole, setSelectedRole] = useState<string>("1");
  const [filteredPermissions, setFilteredPermissions] = useState<PermissionWithRole[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (selectedRole && permissions.length > 0 && rolePermissions.length > 0) {
      mergePermissionsWithRole();
    }
  }, [selectedRole, permissions, rolePermissions, searchTerm]);

  const fetchData = async () => {
    try {
        setLoading(true);
      const [permissionsRes, rolesRes, rolePermissionsRes] = await Promise.all([
        fetch("http://localhost:4000/permissions"),
        fetch("http://localhost:4000/roles"),
        fetch("http://localhost:4000/role_permissions")
      ]);

      const permissionsData = await permissionsRes.json();
      const rolesData = await rolesRes.json();
      const rolePermissionsData = await rolePermissionsRes.json();

      console.log("Fetched permissions:", permissionsData);
      console.log("Fetched roles:", rolesData);
      console.log("Fetched role permissions:", rolePermissionsData);

      setPermissions(permissionsData);
      setRoles(rolesData);
      setRolePermissions(rolePermissionsData);
    } catch (error) {
      console.error("Error fetching data:", error);
    }finally {
    setLoading(false);
  }
  };

const mergePermissionsWithRole = () => {
  console.log("=== DEBUG: mergePermissionsWithRole ===");
  console.log("Selected role:", selectedRole);
  console.log("Permissions:", permissions);
  // console.log("Role permissions:", rolePermissions);

  const merged = permissions.map(permission => {
    const rolePermission = rolePermissions.find(
      rp => rp.roleId === selectedRole && rp.permissionId === permission.id
    );

    console.log(`Permission ${permission.id} (${permission.feature}):`, {
      permissionId: permission.id,
      roleId: selectedRole,
      foundRolePermission: rolePermission
    });

    if (rolePermission) {
      return {
        ...permission,
        rolePermissionId: rolePermission.id,
        hasPermission: true,
        createAllowed: rolePermission.create,
        viewAllowed: rolePermission.view,
        updateAllowed: rolePermission.update,
        deleteAllowed: rolePermission.delete
      };
    }

    return {
      ...permission,
      hasPermission: false,
      createAllowed: false,
      viewAllowed: false,
      updateAllowed: false,
      deleteAllowed: false
    };
  });

  // Filter by search term
  const filtered = merged.filter(permission =>
    permission.feature.toLowerCase().includes(searchTerm.toLowerCase())
  );

  console.log("Final filtered permissions:", filtered);
  setFilteredPermissions(filtered);
};


// const mergePermissionsWithRole = () => {
//   console.log("Testing with hardcoded data");
  
//   // Create test data to see if checkboxes work at all
//   const testPermissions: PermissionWithRole[] = [
//     {
//       id: "1",
//       feature: "Test Users",
//       create: true,
//       view: true,
//       update: true,
//       delete: true,
//       hasPermission: true,
//       createAllowed: true,
//       viewAllowed: true,
//       updateAllowed: false,
//       deleteAllowed: false
//     },
//     {
//       id: "2", 
//       feature: "Test Corporates",
//       create: true,
//       view: true,
//       update: true,
//       delete: false,
//       hasPermission: false,
//       createAllowed: false,
//       viewAllowed: false,
//       updateAllowed: false,
//       deleteAllowed: false
//     }
//   ];
  
//   setFilteredPermissions(testPermissions);
// };



// const handlePermissionToggle = (permissionId: string, hasPermission: boolean) => {
//   if (hasPermission) {
//     const updatedRolePermissions = rolePermissions.filter(
//       rp => !(rp.roleId === selectedRole && rp.permissionId === permissionId)
//     );
//     setRolePermissions(updatedRolePermissions);
//   } else {
//     const newRolePermission: RolePermission = {
//       id: (Math.max(...rolePermissions.map(rp => parseInt(rp.id)), 0) + 1).toString(), // Convert to string
//       roleId: selectedRole,
//       permissionId: permissionId,
//       create: false,
//       view: true,
//       update: false,
//       delete: false
//     };
//     setRolePermissions([...rolePermissions, newRolePermission]);
//   }
// };



const handlePermissionToggle = (permissionId: string, hasPermission: boolean) => {
  console.log("Toggle permission:", permissionId, "hasPermission:", hasPermission);
  
  if (hasPermission) {
    const updatedRolePermissions = rolePermissions.filter(
      rp => !(rp.roleId === selectedRole && rp.permissionId === permissionId)
    );
    setRolePermissions(updatedRolePermissions);
  } else {
    // Safe ID generation
    const safeParseInt = (str: string): number => {
      const num = parseInt(str, 10);
      return isNaN(num) ? 0 : num;
    };
    
    const maxId = rolePermissions.length > 0 
      ? Math.max(...rolePermissions.map(rp => safeParseInt(rp.id)))
      : 0;
    
    const newRolePermission: RolePermission = {
      id: (maxId + 1).toString(),
      roleId: selectedRole,
      permissionId: permissionId,
      create: false,
      view: true,
      update: false,
      delete: false
    };
    console.log("Adding new role permission:", newRolePermission);
    setRolePermissions([...rolePermissions, newRolePermission]);
  }
};

const handlePermissionFieldChange = (permissionId: string, field: string, value: boolean) => {
  console.log("Field change:", permissionId, field, value);
  
  // Safe ID generation function
  const safeParseInt = (str: string): number => {
    const num = parseInt(str, 10);
    return isNaN(num) ? 0 : num;
  };

  const updatedRolePermissions = rolePermissions.map(rp => {
    if (rp.roleId === selectedRole && rp.permissionId === permissionId) {
      return { ...rp, [field]: value };
    }
    return rp;
  });

  // If permission doesn't exist, create it first
  const existingPermission = rolePermissions.find(
    rp => rp.roleId === selectedRole && rp.permissionId === permissionId
  );

  if (!existingPermission) {
    const maxId = rolePermissions.length > 0 
      ? Math.max(...rolePermissions.map(rp => safeParseInt(rp.id)))
      : 0;
    
    const newRolePermission: RolePermission = {
      id: (maxId + 1).toString(),
      roleId: selectedRole,
      permissionId: permissionId,
      create: field === 'create' ? value : false,
      view: field === 'view' ? value : true,
      update: field === 'update' ? value : false,
      delete: field === 'delete' ? value : false
    };
    console.log("Creating new permission:", newRolePermission);
    setRolePermissions([...rolePermissions, newRolePermission]);
  } else {
    setRolePermissions(updatedRolePermissions);
  }
};






  const savePermissions = async () => {
    try {
      // Save all role permissions
      const savePromises = rolePermissions.map(rp =>
        fetch(`http://localhost:4000/role_permissions/${rp.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(rp)
        })
      );

      await Promise.all(savePromises);
      alert("Permissions saved successfully!");
    } catch (error) {
      console.error("Error saving permissions:", error);
      alert("Error saving permissions!");
    }
  };

  const permissionToggleTemplate = (rowData: PermissionWithRole) => {
    return (
      <Checkbox
        checked={rowData.hasPermission || false}
        onChange={(e) => handlePermissionToggle(rowData.id, e.checked!)}
      />
    );
  };

  const permissionFieldTemplate = (rowData: PermissionWithRole, field: string) => {
    const hasPermission = rowData.hasPermission || false;
    const isChecked = rowData[`${field}Allowed` as keyof PermissionWithRole] as boolean;

    return (
      <Checkbox
        checked={isChecked}
        disabled={!hasPermission}
        onChange={(e) => handlePermissionFieldChange(rowData.id, field, e.checked!)}
      />
    );
  };

  const roleOptions = roles.map(role => ({
    label: role.name.replace("ROLE_", ""),
    value: role.id
  }));

  const selectedRoleData = roles.find(role => role.id === selectedRole);


  useEffect(() => {
  // Only merge if we have all the data
  if (selectedRole && permissions.length > 0) {
    mergePermissionsWithRole();
  }
}, [selectedRole, permissions, rolePermissions, searchTerm]);



if (loading) {
  return (
    <div className="flex justify-content-center align-items-center" style={{ height: '50vh' }}>
      <div>Loading permissions data...</div>
    </div>
  );
}

  return (
    <div>
      <div className="flex justify-content-between items-center mb-4">
        <h2 className="text-xl font-bold">🔐 Role Permissions Management</h2>
        <Button 
          label="Save Permissions" 
          icon="pi pi-save" 
          onClick={savePermissions}
        />
      </div>

      <Card className="mb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="field">
            <label htmlFor="roleSelect" className="font-bold block mb-2">Select Role</label>
            <Dropdown
              id="roleSelect"
              value={selectedRole}
              options={roleOptions}
              onChange={(e) => setSelectedRole(e.value)}
              placeholder="Select a role"
              className="w-full"
              filter
              filterBy="label"
            />
          </div>

          <div className="field">
            <label htmlFor="search" className="font-bold block mb-2">Search Features</label>
            <InputText
              id="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search features..."
              className="w-full"
            />
          </div>
        </div>
        
        {selectedRoleData && (
          <p className="text-gray-600 mt-2">
            <strong>Description:</strong> {selectedRoleData.description}
          </p>
        )}
      </Card>

      <Card>
        <DataTable 
          value={filteredPermissions} 
          stripedRows 
          showGridlines 
          responsiveLayout="scroll"
          paginator 
          rows={10}
          emptyMessage="No permissions found."
        >
          <Column 
            field="feature" 
            header="Feature" 
            style={{ fontWeight: "bold", minWidth: '200px' }} 
            sortable
          />
          <Column
            header="Has Access"
            body={permissionToggleTemplate}
            style={{ textAlign: "center", minWidth: '120px' }}
          />
          <Column
            header="View"
            body={(rowData: PermissionWithRole) => permissionFieldTemplate(rowData, "view")}
            style={{ textAlign: "center", minWidth: '100px' }}
          />
          <Column
            header="Create"
            body={(rowData: PermissionWithRole) => permissionFieldTemplate(rowData, "create")}
            style={{ textAlign: "center", minWidth: '100px' }}
          />
          <Column
            header="Update"
            body={(rowData: PermissionWithRole) => permissionFieldTemplate(rowData, "update")}
            style={{ textAlign: "center", minWidth: '100px' }}
          />
          <Column
            header="Delete"
            body={(rowData: PermissionWithRole) => permissionFieldTemplate(rowData, "delete")}
            style={{ textAlign: "center", minWidth: '100px' }}
          />
        </DataTable>
      </Card>
    </div>
  );
}