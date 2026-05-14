import { useState } from 'react';
import { 
    Search, 
    Clock, 
    CheckCircle2, 
    XCircle, 
    Calendar,
    ChevronRight,
    MapPin,
    ArrowUpRight
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const APPLICATIONS = [
    { id: '1', title: 'Senior Frontend Engineer', company: 'Meta', status: 'interviewing', date: 'Oct 12, 2024', location: 'Remote' },
    { id: '2', title: 'Full Stack Dev', company: 'Stripe', status: 'applied', date: 'Oct 10, 2024', location: 'NYC' },
    { id: '3', title: 'Product Manager', company: 'Linear', status: 'offer', date: 'Oct 05, 2024', location: 'Remote' },
    { id: '4', title: 'React UI Lead', company: 'Airbnb', status: 'rejected', date: 'Sep 28, 2024', location: 'SF' },
];

const statusConfig = {
    applied: { color: 'bg-blue-50 text-blue-700', label: 'Applied', icon: Clock },
    interviewing: { color: 'bg-amber-50 text-amber-700', label: 'Interviewing', icon: Calendar },
    offer: { color: 'bg-green-50 text-green-700', label: 'Offer Received', icon: CheckCircle2 },
    rejected: { color: 'bg-red-50 text-red-700', label: 'Rejected', icon: XCircle },
};

export const ApplicationsPage = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                   <h1 className="text-2xl font-bold text-slate-900">Application Tracker</h1>
                   <p className="text-slate-500">Managing {APPLICATIONS.length} active application processes.</p>
                </div>
                <Button>Add Manual Application</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {Object.entries(statusConfig).map(([key, config]) => (
                    <Card key={key} className="border-none bg-white shadow-sm">
                        <CardContent className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${config.color}`}>
                                    <config.icon className="w-4 h-4" />
                                </div>
                                <span className="text-sm font-semibold text-slate-900">{config.label}</span>
                            </div>
                            <span className="text-lg font-bold text-slate-900">
                                {APPLICATIONS.filter(a => a.status === key).length}
                            </span>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Role & Company</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Applied Date</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Location</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {APPLICATIONS.map((app) => {
                                const cfg = statusConfig[app.status as keyof typeof statusConfig];
                                return (
                                    <tr key={app.id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="font-bold text-slate-900 text-sm">{app.title}</p>
                                                <p className="text-xs text-slate-500">{app.company}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${cfg.color}`}>
                                                <cfg.icon className="w-3 h-3 mr-1.5" />
                                                {cfg.label}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600">{app.date}</td>
                                        <td className="px-6 py-4">
                                            <span className="flex items-center text-xs text-slate-500">
                                                <MapPin className="w-3 h-3 mr-1.5 text-slate-300" />
                                                {app.location}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                                Timeline <ArrowUpRight className="w-3 h-3 ml-2" />
                                            </Button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};
