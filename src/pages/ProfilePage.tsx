import { User, Mail, MapPin, Briefcase, GraduationCap, Github, Linkedin, Globe, Edit2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const ProfilePage = () => {
    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row gap-8 items-start">
                <Card className="w-full md:w-1/3">
                    <CardContent className="p-8 text-center">
                        <div className="w-32 h-32 rounded-full bg-primary-100 mx-auto mb-6 flex items-center justify-center text-4xl font-bold text-primary-600 border-4 border-white shadow-xl relative">
                            JD
                            <button className="absolute bottom-1 right-1 p-2 bg-white rounded-full shadow-lg border border-slate-100 hover:text-primary-600 transition-colors">
                                <Edit2 className="w-4 h-4" />
                            </button>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">John Doe</h2>
                        <p className="text-slate-500 font-medium">Senior Frontend Engineer</p>
                        
                        <div className="mt-8 space-y-4 text-left">
                            <div className="flex items-center text-sm text-slate-600">
                                <Mail className="w-4 h-4 mr-3 text-slate-400" />
                                john@example.com
                            </div>
                            <div className="flex items-center text-sm text-slate-600">
                                <MapPin className="w-4 h-4 mr-3 text-slate-400" />
                                San Francisco, CA
                            </div>
                            <div className="flex items-center text-sm text-slate-600">
                                <Briefcase className="w-4 h-4 mr-3 text-slate-400" />
                                8+ Years Experience
                            </div>
                        </div>

                        <div className="pt-8 mt-8 border-t border-slate-100 flex justify-center gap-4">
                            {[Github, Linkedin, Globe].map((Icon, i) => (
                                <a key={i} href="#" className="p-2 rounded-lg bg-slate-50 text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-all">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <div className="flex-1 space-y-8 w-full">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Professional Summary</CardTitle>
                            <Button variant="ghost" size="sm"><Edit2 className="w-4 h-4" /></Button>
                        </CardHeader>
                        <CardContent>
                            <p className="text-slate-600 leading-relaxed">
                                Passionate Frontend Architect with a focus on building high-performance, accessible, and scalable web applications. Expert in React ecosystems, TypeScript, and modern styling architectures. Proven track record of leading engineering teams at top-tier tech companies.
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Experience</CardTitle>
                            <Button variant="secondary" size="sm">Add Experience</Button>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            {[
                                { title: 'Senior Frontend Lead', co: 'Meta', period: '2020 - Present', desc: 'Leading the development of the Core UI component library used across all internal tools.' },
                                { title: 'Frontend Developer', co: 'Airbnb', period: '2017 - 2020', desc: 'Engineered the mobile-first redesign of the search experience, improving conversion by 14%.' }
                            ].map((exp, i) => (
                                <div key={i} className="flex gap-4 relative">
                                    {i !== 1 && <div className="absolute top-10 left-3 w-0.5 h-full bg-slate-100"></div>}
                                    <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center border-4 border-white shadow-sm shrink-0 z-10">
                                        <div className="w-2 h-2 rounded-full bg-primary-600"></div>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900">{exp.title}</p>
                                        <p className="text-xs text-primary-600 font-bold mb-2">{exp.co} • {exp.period}</p>
                                        <p className="text-sm text-slate-500">{exp.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Education</CardTitle>
                            <Button variant="secondary" size="sm">Add Education</Button>
                        </CardHeader>
                        <CardContent>
                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400">
                                    <GraduationCap className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">B.S. in Computer Science</p>
                                    <p className="text-xs text-slate-500">Stanford University • 2013 - 2017</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};
