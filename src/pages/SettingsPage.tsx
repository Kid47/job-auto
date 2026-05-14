import { Settings, Bell, Shield, Wallet, Monitor, Moon, Sun, ChevronRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export const SettingsPage = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-10">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <Settings className="w-6 h-6 text-slate-400" /> Account Settings
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-2">
                    {[
                        { icon: Monitor, label: 'General', active: true },
                        { icon: Bell, label: 'Notifications', active: false },
                        { icon: Shield, label: 'Security', active: false },
                        { icon: Wallet, label: 'Subscription', active: false },
                    ].map((item, i) => (
                        <button 
                            key={i} 
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                                item.active ? 'bg-primary-50 text-primary-700 shadow-sm' : 'text-slate-600 hover:bg-white hover:shadow-sm'
                            }`}
                        >
                            <item.icon className="w-4 h-4" />
                            {item.label}
                        </button>
                    ))}
                </div>

                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader><CardTitle>Appearance</CardTitle></CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-slate-900">Dark Mode</p>
                                    <p className="text-xs text-slate-500">Automatically switch between light and dark themes.</p>
                                </div>
                                <div className="flex bg-slate-100 p-1 rounded-lg">
                                    <button className="p-2 rounded-md bg-white shadow-sm text-amber-500"><Sun className="w-4 h-4" /></button>
                                    <button className="p-2 rounded-md text-slate-400"><Moon className="w-4 h-4" /></button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>AI Preferences</CardTitle></CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-slate-900">Auto-Application</p>
                                    <p className="text-xs text-slate-500">Let HireAI automatically apply to jobs with 95%+ match score.</p>
                                </div>
                                <div className="w-12 h-6 bg-primary-600 rounded-full relative cursor-pointer">
                                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                                </div>
                            </div>
                            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-slate-900">Resume Optimization Level</p>
                                    <p className="text-xs text-slate-500">Choose how aggressively AI should adapt your resume.</p>
                                </div>
                                <select className="text-sm bg-slate-50 border-none rounded-lg px-3 py-2 font-medium text-slate-700">
                                    <option>Balanced</option>
                                    <option>Aggressive</option>
                                    <option>Minimal</option>
                                </select>
                            </div>
                        </CardContent>
                    </Card>

                    <Card border-danger className="border-red-100">
                        <CardHeader><CardTitle className="text-red-600">Danger Zone</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Once you delete your account, there is no going back. Please be certain.
                            </p>
                            <Button variant="danger" size="sm" className="bg-red-50 text-red-600 border border-red-200 hover:bg-red-600 hover:text-white transition-all shadow-none">
                                Delete Account
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};
