import React, { useMemo } from 'react';
import { useAuth } from '../context/AppContext';
import { Activity, UserRole } from '../types';
import ActivityLogIcon from './icons/ActivityLogIcon';
import ClientsIcon from './icons/ClientsIcon';
import StaffIcon from './icons/StaffIcon';
import UserPlusIcon from './icons/UserPlusIcon';
import SettingsIcon from './icons/SettingsIcon';

interface DashboardProps {
    setActiveView: (view: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setActiveView }) => {
    const { user } = useAuth();

    if (!user) return null;

    if (user.role === UserRole.ADMIN) {
        return <AdminDashboard setActiveView={setActiveView} />;
    }
    
    return <GeneralDashboard />;
};

const AdminDashboard: React.FC<DashboardProps> = ({ setActiveView }) => {
    const { activities, staff, branches } = useAuth();

    const analyticsData = useMemo(() => {
        const activityByDay: { day: string, count: number }[] = [];
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (let i = 6; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            const dayStr = d.toLocaleDateString('en-US', { weekday: 'short' });
            const count = activities.filter(a => new Date(a.timestamp).toDateString() === d.toDateString()).length;
            activityByDay.push({ day: dayStr, count });
        }

        const branchPerformance = branches.map(branch => {
            const totalMinutes = activities
                .filter(a => a.branch === branch.name)
                .reduce((sum, act) => sum + act.durationMinutes, 0);
            return { name: branch.name, hours: totalMinutes / 60 };
        });

        // Fix: Use `staff` from context instead of `MOCK_STAFF` to ensure live data is used.
        const staffLeaderboard = staff
            .map(s => ({
                ...s,
                activityCount: activities.filter(a => a.staffId === s.id).length,
            }))
            .filter(s => s.activityCount > 0)
            .sort((a, b) => b.activityCount - a.activityCount)
            .slice(0, 3);
            
        return { activityByDay, branchPerformance, staffLeaderboard };
    }, [activities, staff, branches]);

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Admin Dashboard</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                <div className="lg:col-span-2 xl:col-span-3 grid grid-cols-1 xl:grid-cols-2 gap-6">
                    <ChartCard title="Activity Over Time (Last 7 Days)">
                       <LineChart data={analyticsData.activityByDay} />
                    </ChartCard>
                     <ChartCard title="Branch Performance (Hours Logged)">
                       <BarChart data={analyticsData.branchPerformance} />
                    </ChartCard>
                </div>
                <div className="lg:col-span-1 xl:col-span-2 space-y-6">
                    <QuickActions setActiveView={setActiveView} />
                    <Leaderboard staff={analyticsData.staffLeaderboard} />
                </div>
            </div>
        </div>
    );
};

const GeneralDashboard: React.FC = () => {
    const { user, activities, clients, staff } = useAuth();
    if (!user) return null;
    const recentActivities = activities.slice(0, 5);

    return (
        <div className="container mx-auto">
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">
                Welcome back, {user.name}!
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <StatCard 
                    title="Total Staff" 
                    value={staff.length} 
                    icon={<StaffIcon className="w-8 h-8 text-blue-500" />} 
                />
                <StatCard 
                    title="Total Clients" 
                    value={clients.length} 
                    icon={<ClientsIcon className="w-8 h-8 text-green-500" />} 
                />
                <StatCard 
                    title="Activities Today" 
                    value={activities.filter(a => new Date(a.timestamp).toDateString() === new Date().toDateString()).length} 
                    icon={<ActivityLogIcon className="w-8 h-8 text-purple-500" />} 
                />
            </div>

            <div>
                <h2 className="text-2xl font-semibold text-slate-700 dark:text-slate-300 mb-4">Recent Activity</h2>
                <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                         <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                            <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-400">
                                <tr>
                                    <th scope="col" className="px-6 py-3">Timestamp</th>
                                    <th scope="col" className="px-6 py-3">Staff</th>
                                    <th scope="col" className="px-6 py-3">Description</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentActivities.map((activity: Activity) => (
                                    <tr key={activity.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                                        <td className="px-6 py-4">{new Date(activity.timestamp).toLocaleTimeString()}</td>
                                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{activity.staffName}</td>
                                        <td className="px-6 py-4 max-w-sm truncate">{activity.description}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

const QuickActions: React.FC<DashboardProps> = ({ setActiveView }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-white">Quick Actions</h3>
        <div className="space-y-3">
            <button onClick={() => setActiveView('manage-staff')} className="w-full flex items-center p-3 text-left bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-md transition-colors text-slate-700 dark:text-slate-200">
                <UserPlusIcon className="w-5 h-5 mr-3 text-blue-500"/> Add Staff
            </button>
            <button onClick={() => setActiveView('manage-clients')} className="w-full flex items-center p-3 text-left bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-md transition-colors text-slate-700 dark:text-slate-200">
                 <UserPlusIcon className="w-5 h-5 mr-3 text-green-500"/> Add Client
            </button>
            <button onClick={() => setActiveView('settings')} className="w-full flex items-center p-3 text-left bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-md transition-colors text-slate-700 dark:text-slate-200">
                 <SettingsIcon className="w-5 h-5 mr-3 text-slate-500"/> Manage Settings
            </button>
        </div>
    </div>
);

const Leaderboard: React.FC<{ staff: any[] }> = ({ staff }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-white">Staff Leaderboard</h3>
        <ul className="space-y-4">
            {staff.map((s, index) => (
                <li key={s.id} className="flex items-center justify-between">
                    <div className="flex items-center">
                        <span className={`font-bold w-6 text-center mr-3 text-base ${index < 3 ? 'text-yellow-400' : 'text-slate-500'}`}>{index + 1}</span>
                        <div>
                            <p className="font-medium text-slate-800 dark:text-white">{s.name}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{s.role}</p>
                        </div>
                    </div>
                    <span className="font-bold bg-slate-200 dark:bg-slate-700 px-2.5 py-1 rounded-md text-sm text-slate-700 dark:text-slate-200">{s.activityCount}</span>
                </li>
            ))}
        </ul>
    </div>
);


const ChartCard: React.FC<{title: string, children: React.ReactNode}> = ({ title, children }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg h-80 flex flex-col">
        <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-white">{title}</h3>
        <div className="flex-grow">{children}</div>
    </div>
);

const LineChart: React.FC<{data: {day: string, count: number}[]}> = ({ data }) => {
    const maxCount = Math.max(...data.map(d => d.count), 1);
    const points = data.map((d, i) => `${(i / (data.length - 1)) * 100},${100 - (d.count / maxCount) * 95}`).join(' ');

    return (
        <div className="h-full w-full text-slate-400 dark:text-slate-500 text-xs flex flex-col">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
                <polyline fill="none" stroke="currentColor" strokeWidth="1.5" points={points} vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="flex justify-between mt-2 px-1 border-t border-slate-200 dark:border-slate-700 pt-2">
                {data.map(d => <span key={d.day}>{d.day}</span>)}
            </div>
        </div>
    );
};

const BarChart: React.FC<{data: {name: string, hours: number}[]}> = ({ data }) => {
    const maxHours = Math.max(...data.map(d => d.hours), 10); // set minimum height for axis

    return (
        <div className="h-full w-full flex flex-col justify-between text-slate-400 dark:text-slate-500 text-xs">
            <div className="flex-grow flex justify-around items-end space-x-4 px-2">
                {data.map((d, i) => (
                    <div key={i} className="w-full flex flex-col items-center group">
                        <div 
                          className="bg-blue-600 w-full rounded-t-sm transition-all duration-300 group-hover:bg-blue-500" 
                          style={{ height: `${(d.hours / maxHours) * 100}%` }}
                          title={`${d.name}: ${d.hours.toFixed(1)} hrs`}
                        ></div>
                    </div>
                ))}
            </div>
            <div className="flex justify-around mt-2 border-t border-slate-200 dark:border-slate-700 pt-2">
                {data.map(d => (
                    <span key={d.name} className="truncate text-center w-full">{d.name}</span>
                ))}
            </div>
        </div>
    );
};

interface StatCardProps {
    title: string;
    value: number | string;
    icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg flex items-center justify-between">
        <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
            <p className="text-3xl font-bold text-slate-800 dark:text-white">{value}</p>
        </div>
        <div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-full">
            {icon}
        </div>
    </div>
);

export default Dashboard;