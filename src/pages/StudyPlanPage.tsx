import { 
    Play, 
    BookOpen, 
    Code, 
    ExternalLink, 
    CheckCircle2, 
    Circle,
    ArrowRight
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export const StudyPlanPage = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">AI-Generated Roadmap</h1>
                    <p className="text-slate-500">Based on your gap analysis for "Senior Frontend Developer".</p>
                </div>
                <Button variant="secondary"><CheckCircle2 className="w-4 h-4 mr-2" /> Mark Goal as Completed</Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-3 space-y-8">
                    {[
                        { 
                            week: 'Week 1', 
                            title: 'Advanced React patterns & Performance',
                            topics: ['HOCs vs Hooks', 'Custom renderers', 'Profiler API', 'Code splitting strategies'],
                            status: 'completed'
                        },
                        { 
                            week: 'Week 2', 
                            title: 'System Design for Frontend',
                            topics: ['Micro-frontends architecture', 'State management at scale', 'Offline synchronization', 'Design Systems scalability'],
                            status: 'in-progress'
                        },
                        { 
                            week: 'Week 3', 
                            title: 'Backend for Frontend (BFF) & APIs',
                            topics: ['GraphQL Schema design', 'Serverless functions', 'API standard (REST/gRPC)', 'Authentication flows'],
                            status: 'pending'
                        }
                    ].map((step, i) => (
                        <div key={i} className="relative pl-8 border-l-2 border-slate-200">
                            <div className={`absolute top-0 left-0 -translate-x-[calc(50%+1px)] w-5 h-5 rounded-full border-2 ${
                                step.status === 'completed' ? 'bg-green-500 border-green-500' : 
                                step.status === 'in-progress' ? 'bg-amber-500 border-amber-500' : 'bg-white border-slate-300'
                            }`}></div>
                            
                            <div className="mb-2 flex items-center gap-3">
                                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
                                    step.status === 'completed' ? 'bg-green-50 text-green-700' : 
                                    step.status === 'in-progress' ? 'bg-amber-50 text-amber-700' : 'bg-slate-50 text-slate-500'
                                }`}>
                                    {step.week}
                                </span>
                                <h3 className="font-bold text-slate-900">{step.title}</h3>
                            </div>

                            <Card className={step.status === 'in-progress' ? 'border-amber-200 shadow-md' : ''}>
                                <CardContent className="p-6">
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {step.topics.map((t, j) => (
                                            <div key={j} className="flex items-center text-sm text-slate-600 gap-3 group cursor-pointer hover:text-primary-600 transition-colors">
                                                {step.status === 'completed' ? (
                                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                                ) : (
                                                    <Circle className="w-4 h-4 text-slate-300 group-hover:text-primary-400" />
                                                )}
                                                {t}
                                            </div>
                                        ))}
                                    </div>
                                    {step.status === 'in-progress' && (
                                        <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between items-center">
                                            <p className="text-xs text-slate-500">65% Progress</p>
                                            <Button size="sm">Resume Learning</Button>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>
                    ))}
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader><CardTitle className="text-sm uppercase tracking-wider text-slate-500">Recommended Resources</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            {[
                                { icon: Play, label: 'Frontend Masters: System Design', cost: 'Paid' },
                                { icon: BookOpen, label: 'React.dev/advanced-guides', cost: 'Free' },
                                { icon: Code, label: 'Github: Enterprise Repositories', cost: 'Free' }
                            ].map((r, i) => (
                                <a key={i} href="#" className="flex items-center p-3 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all group">
                                    <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center mr-3 group-hover:text-primary-600">
                                        <r.icon className="w-4 h-4" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-bold text-slate-900 truncate">{r.label}</p>
                                        <p className="text-[10px] text-slate-400">{r.cost}</p>
                                    </div>
                                    <ExternalLink className="w-3 h-3 text-slate-300 group-hover:text-slate-900" />
                                </a>
                            ))}
                        </CardContent>
                    </Card>

                    <Card className="bg-slate-900 text-white border-none shadow-xl overflow-hidden">
                        <CardContent className="p-6 relative">
                            <div className="relative z-10">
                                <h3 className="font-bold text-lg mb-2">Mentor Access</h3>
                                <p className="text-slate-400 text-xs mb-4 leading-relaxed">Schedule a 15-min call with an engineering manager from Meta.</p>
                                <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 border-none group">
                                    Book Now <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </div>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600 rounded-full blur-[60px] opacity-20 -mr-16 -mt-16"></div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};
