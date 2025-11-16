
import React from 'react';
import { User, UserRole } from '../types';
import { FEES_DATA } from '../constants';

const FeesPage: React.FC<{ user: User }> = ({ user }) => {
    const studentId = user.role === UserRole.Student ? user.relatedId : 's01'; // 's01' is mock child id for parent
    const fees = FEES_DATA[studentId];
    
    const getStatusChip = (total: number, paid: number) => {
        if (paid >= total) {
            return <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">Paid</span>;
        }
        if (paid > 0) {
            return <span className="px-2 py-1 text-xs font-semibold text-yellow-800 bg-yellow-100 rounded-full">Partially Paid</span>;
        }
        return <span className="px-2 py-1 text-xs font-semibold text-red-800 bg-red-100 rounded-full">Unpaid</span>;
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Fee History</h2>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 font-semibold text-gray-600">Term</th>
                            <th className="p-3 font-semibold text-gray-600">Due Date</th>
                            <th className="p-3 font-semibold text-gray-600 text-right">Total</th>
                            <th className="p-3 font-semibold text-gray-600 text-right">Paid</th>
                            <th className="p-3 font-semibold text-gray-600 text-right">Balance</th>
                            <th className="p-3 font-semibold text-gray-600 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {fees.map(fee => {
                            const balance = fee.total - fee.paid;
                            return (
                                <tr key={fee.id} className="border-b">
                                    <td className="p-3 font-medium">{fee.term}</td>
                                    <td className="p-3 text-gray-600">{fee.dueDate}</td>
                                    <td className="p-3 text-gray-800 text-right">${fee.total.toFixed(2)}</td>
                                    <td className="p-3 text-green-600 text-right">${fee.paid.toFixed(2)}</td>
                                    <td className={`p-3 font-bold text-right ${balance > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                                        ${balance.toFixed(2)}
                                    </td>
                                    <td className="p-3 text-center">{getStatusChip(fee.total, fee.paid)}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default FeesPage;
