export enum UserRole {
  ADMIN = 'Admin',
  STAFF = 'Staff',
  CLIENT = 'Client',
}

export interface PermissionSet {
  viewDashboard: boolean;
  viewActivityLog: boolean;
  managePayroll: boolean;
  manageStaff: boolean;
  manageClients: boolean;
  manageSettings: boolean;
}

export type PermissionKey = keyof PermissionSet;

export interface User {
  id: string;
  name: string;
  role: UserRole;
  branch: string;
  avatarUrl: string;
}

export interface Activity {
  id: string;
  timestamp: Date;
  branch: string;
  staffName: string;
  staffId: string;
  clientName?: string;
  clientId?: string;
  description: string;
  durationMinutes: number; 
}

export interface Branch {
  id: string;
  name: string;
}

export interface Client {
    id: string;
    name: string;
    branchId: string;
    contact: string;
}

export interface StaffMember {
    id: string;
    name: string;
    branchId: string;
    role: string;
    hourlyRate: number;
}
