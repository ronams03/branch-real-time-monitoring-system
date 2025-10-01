import React, { useMemo } from 'react';
import { useAuth } from '../context/AppContext';

const Payroll: React.FC = () => {
    const { activities, staff, branches } = useAuth();

    const payrollData = useMemo(() => {
        const staffTotals = staff.map(staffMember => {
            const staffActivities = activities.filter(act => act.staffId === staffMember.id);
            const totalMinutes = staffActivities.reduce((sum, act) => sum + act.durationMinutes, 0);
            const totalHours = totalMinutes / 60;
            const totalPay = totalHours * staffMember.hourlyRate;
            return {
                ...staffMember,
                totalHours: totalHours.toFixed(2),
                totalPay: totalPay.toFixed(2),
                activityCount: staffActivities.length
            };
        });
        return staffTotals;
    }, [activities, staff]);

    return (
        <div className="container mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Payroll Management</h1>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">Staff Name</th>
                                <th scope="col" className="px-6 py-3">Branch</th>
                                <th scope="col" className="px-6 py-3 text-right">Hourly Rate</th>
                                <th scope="col" className="px-6 py-3 text-right">Logged Hours</th>
                                <th scope="col" className="px-6 py-3 text-right">Activities</th>
                                <th scope="col" className="px-6 py-3 text-right">Total Pay</th>
                                <th scope="col" className="px-6 py-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {payrollData.map(staffMember => (
                                <tr key={staffMember.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">{staffMember.name}</td>
                                    <td className="px-6 py-4">{branches.find(b => b.id === staffMember.branchId)?.name || 'N/A'}</td>
                                    <td className="px-6 py-4 text-right">${staffMember.hourlyRate.toFixed(2)}</td>
                                    <td className="px-6 py-4 text-right">{staffMember.totalHours}</td>
                                    <td className="px-6 py-4 text-right">{staffMember.activityCount}</td>
                                    <td className="px-6 py-4 text-right font-semibold text-green-600 dark:text-green-400">${staffMember.totalPay}</td>
                                    <td className="px-6 py-4 text-center">
                                        <button className="font-medium text-blue-600 dark:text-blue-500 hover:underline">Details</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Payroll;