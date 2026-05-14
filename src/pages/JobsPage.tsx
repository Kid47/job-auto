import { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Briefcase, DollarSign, Bookmark, ArrowRight, Sparkles } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Link } from 'react-router-dom';
import { jobService } from '../services/apiServices';
import toast from 'react-hot-toast';

export const JobsPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [jobs, setJobs] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        setIsLoading(true);
        try {
            const res = await jobService.getJobs();
            setJobs(res.data);
        } catch (err) {
            console.error("Failed to load jobs");
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearch = async () => {
        setIsLoading(true);
        try {
            const res = await jobService.searchJobs(searchQuery);
            setJobs(res.data);
        } catch (err) {
            toast.error("Search failed");
        } finally {
            setIsLoading(false);
        }
    };

    const handleSaveJob = async (id: string) => {
        try {
            await jobService.saveJob(id);
            toast.success("Job bookmarked!");
        } catch (err) {
            toast.error("Failed to save job");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Input 
                        label="Job Title or Keywords" 
                        placeholder="e.g. Software Engineer"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <Input 
                        label="Location" 
                        placeholder="e.g. Remote or City" 
                    />
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-700">Experience Level</label>
                        <select className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 border-none bg-slate-100">
                            <option>All Levels</option>
                            <option>Junior</option>
                            <option>Mid-Level</option>
                            <option>Senior</option>
                            <option>Lead</option>
                        </select>
                    </div>
                </div>
                <Button className="h-10 px-8 rounded-full" onClick={handleSearch} isLoading={isLoading}>
                    <Search className="w-4 h-4 mr-2" /> Search Jobs
                </Button>
            </div>

            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Found {jobs.length} Jobs</h2>
                <div className="flex gap-2">
                    <Button variant="secondary" size="sm">
                        <Filter className="w-4 h-4 mr-2" /> Sort by: Newest
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {jobs.map((job) => (
                    <Card key={job.id} className="group overflow-hidden">
                        <CardContent className="p-0">
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex gap-4">
                                        <div className="w-14 h-14 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-2 text-sm font-bold text-slate-400">
                                            {job.company?.[0] || 'J'}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                                                {job.title}
                                            </h3>
                                            <p className="text-sm font-medium text-slate-500">{job.company}</p>
                                        </div>
                                    </div>
                                    <button onClick={() => handleSaveJob(job.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                                        <Bookmark className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-4 mb-6">
                                    <div className="flex items-center text-sm text-slate-600">
                                        <MapPin className="w-4 h-4 mr-1.5 text-slate-400" />
                                        {job.location}
                                    </div>
                                    <div className="flex items-center text-sm text-slate-600">
                                        <Briefcase className="w-4 h-4 mr-1.5 text-slate-400" />
                                        {job.type}
                                    </div>
                                    <div className="flex items-center text-sm text-slate-600">
                                        <DollarSign className="w-4 h-4 mr-1.5 text-slate-400" />
                                        {job.salary}
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {(job.tags || []).map(tag => (
                                        <span key={tag} className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-medium">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                                    <div className="flex items-center gap-2">
                                        <div className="flex flex-col">
                                            <div className="flex items-center">
                                                <Sparkles className="w-4 h-4 text-emerald-500 mr-1.5" />
                                                <span className="text-emerald-700 font-bold text-sm">{job.matchScore}% Match</span>
                                            </div>
                                            <div className="w-24 h-1.5 bg-emerald-100 rounded-full mt-1">
                                                <div 
                                                    className="h-full bg-emerald-500 rounded-full" 
                                                    style={{ width: `${job.matchScore}%` }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <Link to={`/jobs/${job.id}`}>
                                        <Button variant="secondary" size="sm" className="rounded-full px-5 group">
                                            Details <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};
