import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { User, PermissionSet, UserRole, Activity, PermissionKey, Client, StaffMember, Branch } from '../types';
import { INITIAL_PERMISSIONS, MOCK_ACTIVITIES, MOCK_CLIENTS, MOCK_STAFF, MOCK_BRANCHES } from '../constants';

interface AppContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  permissions: { [key in UserRole]?: PermissionSet };
  updatePermission: (role: UserRole, key: PermissionKey, value: boolean) => void;
  activities: Activity[];
  addActivity: (activity: Activity) => void;
  userPermissions: PermissionSet | null;
  clients: Client[];
  addClient: (clientData: Omit<Client, 'id'>) => void;
  updateClient: (clientData: Client) => void;
  deleteClient: (clientId: string) => void;
  staff: StaffMember[];
  addStaff: (staffData: Omit<StaffMember, 'id'>) => void;
  updateStaff: (staffData: StaffMember) => void;
  deleteStaff: (staffId: string) => void;
  branches: Branch[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [permissions, setPermissions] = useState<{ [key in UserRole]?: PermissionSet }>(INITIAL_PERMISSIONS);
  const [activities, setActivities] = useState<Activity[]>(MOCK_ACTIVITIES);
  const [clients, setClients] = useState<Client[]>(MOCK_CLIENTS);
  const [staff, setStaff] = useState<StaffMember[]>(MOCK_STAFF);
  const branches = MOCK_BRANCHES;

  const login = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const logout = () => {
    setUser(null);
  };

  const updatePermission = useCallback((role: UserRole, key: PermissionKey, value: boolean) => {
    if (role === UserRole.CLIENT) return;
    setPermissions(prev => ({
      ...prev,
      [role]: {
        ...prev[role]!,
        [key]: value,
      },
    }));
  }, []);

  const addActivity = useCallback((activity: Activity) => {
    setActivities(prev => [activity, ...prev].slice(0, 100));
  }, []);

  const addClient = useCallback((clientData: Omit<Client, 'id'>) => {
    const newClient = { ...clientData, id: `client-${Date.now()}` };
    setClients(prev => [newClient, ...prev]);
  }, []);

  const updateClient = useCallback((clientData: Client) => {
    setClients(prev => prev.map(c => c.id === clientData.id ? clientData : c));
  }, []);

  const deleteClient = useCallback((clientId: string) => {
    setClients(prev => prev.filter(c => c.id !== clientId));
  }, []);

  const addStaff = useCallback((staffData: Omit<StaffMember, 'id'>) => {
    const newStaff = { ...staffData, id: `user-staff-${Date.now()}` };
    setStaff(prev => [newStaff, ...prev]);
  }, []);

  const updateStaff = useCallback((staffData: StaffMember) => {
    setStaff(prev => prev.map(s => s.id === staffData.id ? staffData : s));
  }, []);

  const deleteStaff = useCallback((staffId: string) => {
    setStaff(prev => prev.filter(s => s.id !== staffId));
  }, []);


  const userPermissions = user ? permissions[user.role] || null : null;

  return (
    <AppContext.Provider value={{ 
      user, login, logout, permissions, updatePermission, activities, addActivity, userPermissions,
      clients, addClient, updateClient, deleteClient,
      staff, addStaff, updateStaff, deleteStaff,
      branches
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AppProvider');
  }
  return context;
};
