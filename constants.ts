import { User, UserRole, PermissionSet, Activity, Branch, Client, StaffMember, PermissionKey } from './types';

export const MOCK_USERS: { [key: string]: User } = {
  admin: {
    id: 'user-admin-01',
    name: 'Alex Johnson',
    role: UserRole.ADMIN,
    branch: 'Headquarters',
    avatarUrl: 'https://i.pravatar.cc/100?u=alex',
  },
  staff: {
    id: 'user-staff-01',
    name: 'Ben Carter',
    role: UserRole.STAFF,
    branch: 'North Branch',
    avatarUrl: 'https://i.pravatar.cc/100?u=ben',
  },
  client: {
    id: 'user-client-01',
    name: 'Casey Doe',
    role: UserRole.CLIENT,
    branch: 'North Branch',
    avatarUrl: 'https://i.pravatar.cc/100?u=casey',
  },
};

export const INITIAL_PERMISSIONS: { [key in UserRole]?: PermissionSet } = {
  [UserRole.ADMIN]: {
    viewDashboard: true,
    viewActivityLog: true,
    managePayroll: true,
    manageStaff: true,
    manageClients: true,
    manageSettings: true,
  },
  [UserRole.STAFF]: {
    viewDashboard: true,
    viewActivityLog: true,
    managePayroll: false,
    manageStaff: false,
    manageClients: true,
    manageSettings: false,
  },
  [UserRole.CLIENT]: {
    viewDashboard: true,
    viewActivityLog: false,
    managePayroll: false,
    manageStaff: false,
    manageClients: false,
    manageSettings: false,
  },
};

export const MOCK_BRANCHES: Branch[] = [
    { id: 'branch-hq', name: 'Headquarters' },
    { id: 'branch-north', name: 'North' },
    { id: 'branch-south', name: 'South' },
];

export const MOCK_CLIENTS: Client[] = [
    { id: 'client-01', name: 'Innovate Corp', branchId: 'branch-north', contact: 'contact@innovate.com' },
    { id: 'client-02', name: 'Synergy Ltd', branchId: 'branch-south', contact: 'hello@synergy.com' },
    { id: 'client-03', name: 'Quantum Solutions', branchId: 'branch-hq', contact: 'support@quantum.com' },
];

export const MOCK_STAFF: StaffMember[] = [
    { id: 'user-staff-01', name: 'Ben Carter', branchId: 'branch-north', role: 'Technician', hourlyRate: 25 },
    { id: 'user-staff-02', name: 'Dana White', branchId: 'branch-south', role: 'Consultant', hourlyRate: 45 },
    { id: 'user-staff-03', name: 'Charlie Ray', branchId: 'branch-hq', role: 'Support Specialist', hourlyRate: 22 },
];

// --- REVISED MOCK ACTIVITIES ---
// This function generates a more realistic dataset to fix the charts.
const generateMockActivities = (): Activity[] => {
    const activities: Activity[] = [];
    const now = new Date();

    const staff = MOCK_STAFF;
    const clients = MOCK_CLIENTS;
    const branches = MOCK_BRANCHES;

    const descriptions = [
        'Initial project setup.', 'Conducted a strategy meeting.', 'Internal systems maintenance.',
        'Client onboarding call.', 'Resolved support ticket #123.', 'Deployed feature update.',
        'Quarterly business review.', 'Hardware diagnostics.', 'Software configuration.'
    ];

    // Helper to get a random item
    const getRandom = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

    // Generate activities over the last 7 days
    for (let i = 6; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(now.getDate() - i);
        
        // Create a spike on the last day (today)
        const activitiesPerDay = i === 0 ? 10 : Math.floor(Math.random() * 2) + 1;

        for (let j = 0; j < activitiesPerDay; j++) {
            const randomStaff = getRandom(staff);
            const randomClient = getRandom(clients.filter(c => c.branchId === randomStaff.branchId));
            const branchName = branches.find(b => b.id === randomStaff.branchId)?.name || 'Unknown';

            date.setHours(Math.floor(Math.random() * 8) + 9); // 9 AM to 5 PM
            date.setMinutes(Math.floor(Math.random() * 60));

            activities.push({
                id: `act-${date.getTime()}-${i}-${j}`,
                timestamp: new Date(date),
                branch: branchName,
                staffName: randomStaff.name,
                staffId: randomStaff.id,
                clientName: j % 2 === 0 ? randomClient?.name : undefined,
                clientId: j % 2 === 0 ? randomClient?.id : undefined,
                description: getRandom(descriptions),
                durationMinutes: Math.floor(Math.random() * 100) + 20,
            });
        }
    }
    // Add one activity for Ben and Dana to ensure they appear on the leaderboard
    activities.push({
        id: `act-extra-ben`, timestamp: new Date(), branch: 'North', staffName: 'Ben Carter', staffId: 'user-staff-01',
        description: 'Extra task for leaderboard.', durationMinutes: 60
    });
    activities.push({
        id: `act-extra-dana`, timestamp: new Date(), branch: 'South', staffName: 'Dana White', staffId: 'user-staff-02',
        description: 'Extra task for leaderboard.', durationMinutes: 60
    });


    return activities.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

export const MOCK_ACTIVITIES: Activity[] = generateMockActivities();


export const PERMISSION_DESCRIPTIONS: { key: PermissionKey, label: string; description: string }[] = [
    { key: 'viewDashboard', label: 'View Dashboard', description: 'Access the main dashboard view with real-time stats.' },
    { key: 'viewActivityLog', label: 'View Activity Log', description: 'See the historical log of all activities.' },
    { key: 'managePayroll', label: 'Manage Payroll', description: 'Access and process staff payroll information.' },
    { key: 'manageStaff', label: 'Manage Staff', description: 'Add, remove, or edit staff profiles.' },
    { key: 'manageClients', label: 'Manage Clients', description: 'View, add, edit, and delete client profiles.' },
    { key: 'manageSettings', label: 'Manage Settings', description: 'Configure application and user permissions.' },
];