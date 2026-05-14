import { useParams, Link } from 'react-router-dom';
import { 
    Building2, 
    MapPin, 
    Briefcase, 
    DollarSign, 
    Star, 
    Sparkles, 
    ArrowLeft,
    CheckCircle2,
    XCircle,
    Zap,
    Mail,
    BookOpen,
    Send
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { aiService, jobService } from '../services/apiServices';
import toast from 'react-hot-toast';

export const JobDetailsPage = () => {
    const { id } = useParams();

    const handleAction = async (action: string, serviceMethod: () => Promise<any>) => {
        const loadingToast = toast.loading(`${action} in progress...`);
        try {
            await serviceMethod();
            toast.success(`${action} completed successfully!`, { id: loadingToast });
        } catch (err) {
            toast.error(`Could not complete ${action}.`, { id: loadingToast });
        }
    };

    return (
        <div className="space-y-8 pb-20">
            <Link to="/jobs" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-primary-600 transition-colors mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Job Search
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardContent className="p-8">
                            <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
                                <div className="flex gap-6">
                                    <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-2xl font-bold text-slate-300 flex-shrink-0">
                                        ME
                                    </div>
                                    <div>
                                        <h1 className="text-3xl font-extrabold text-slate-900">Senior Frontend Engineer</h1>
                                        <div className="flex flex-wrap gap-4 mt-3">
                                            <div className="flex items-center text-slate-500">
                                                <Building2 className="w-4 h-4 mr-1.5" /> Meta
                                            </div>
                                            <div className="flex items-center text-slate-500">
                                                <MapPin className="w-4 h-4 mr-1.5" /> Menlo Park, CA (Remote)
                                            </div>
                                            <div className="flex items-center text-slate-500">
                                                <Briefcase className="w-4 h-4 mr-1.5" /> Full-time
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center justify-center p-4 bg-primary-50 rounded-2xl border border-primary-100 min-w-[140px]">
                                    <div className="text-3xl font-black text-primary-600">98%</div>
                                    <div className="text-[10px] font-bold text-primary-700 uppercase tracking-widest mt-1">AI Match Score</div>
                                </div>
                            </div>

                            <div className="prose prose-slate max-w-none">
                                <h3 className="text-xl font-bold text-slate-900 mb-4">Job Description</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    We are looking for a highly skilled Senior Frontend Engineer to join our Core UI team. You will be responsible for building high-performance, scalable web applications that serve millions of users daily. You will work closely with designers and product managers to create beautiful, accessible user experiences.
                                </p>
                                <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">Core Responsibilities</h3>
                                <ul className="space-y-3 list-none p-0">
                                    {['Develop modular, reusable React components', 'Optimize application performance for web and mobile', 'Maintain design system consistency', 'Mentor junior engineers and lead code reviews'].map(item => (
                                        <li key={item} className="flex items-start">
                                            <CheckCircle2 className="w-5 h-5 text-primary-500 mr-3 mt-0.5 shrink-0" />
                                            <span className="text-slate-600">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>AI Match Analysis</CardTitle></CardHeader>
                        <CardContent className="grid md:grid-cols-2 gap-8">
                            <div>
                                <h4 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Matching Skills</h4>
                                <div className="flex flex-wrap gap-2">
                                    {['React', 'TypeScript', 'Tailwind CSS', 'Redux', 'System Design'].map(s => (
                                        <span key={s} className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-100 flex items-center">
                                            <CheckCircle2 className="w-3 h-3 mr-1.5" /> {s}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Missing Skills / Gaps</h4>
                                <div className="flex flex-wrap gap-2">
                                    {['GraphQL', 'Testing Library'].map(s => (
                                        <span key={s} className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm font-medium border border-red-100 flex items-center">
                                            <XCircle className="w-3 h-3 mr-1.5" /> {s}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="sticky top-24 border-primary-200">
                        <CardHeader><CardTitle>AI Actions</CardTitle></CardHeader>
                        <CardContent className="space-y-3">
                            <Button className="w-full justify-start h-12" onClick={() => handleAction('Resume Customization', () => aiService.customizeResume(id!))}>
                                <Sparkles className="w-4 h-4 mr-3" /> Customize Resume
                            </Button>
                            <Button variant="secondary" className="w-full justify-start h-12" onClick={() => handleAction('Email Generation', () => aiService.generateEmail(id!))}>
                                <Mail className="w-4 h-4 mr-3" /> Generate Cover Email
                            </Button>
                            <Button variant="secondary" className="w-full justify-start h-12" onClick={() => handleAction('Study Plan Generation', () => aiService.getStudyPlan(id!))}>
                                <BookOpen className="w-4 h-4 mr-3" /> Generate Study Plan
                            </Button>
                            <div className="pt-4 border-t border-slate-100 mt-4">
                                <Button className="w-full h-12 rounded-full bg-slate-900 hover:bg-black" onClick={() => handleAction('Auto-Applying', () => aiService.autoApply(id!))}>
                                    <Send className="w-4 h-4 mr-3" /> Quick Apply & Track
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Company Perks</CardTitle></CardHeader>
                        <CardContent className="space-y-3">
                            {['Hybrid Remote', 'Health Insurance', 'Equity Options', 'Learning Budget'].map(perk => (
                                <div key={perk} className="flex items-center text-sm text-slate-600">
                                    <Zap className="w-4 h-4 text-amber-500 mr-3" /> {perk}
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};
