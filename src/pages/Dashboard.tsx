import { useEffect, useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  Trophy, 
  Users, 
  Briefcase, 
  Search, 
  CheckCircle, 
  ArrowUpRight 
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { jobService, profileService } from '../services/apiServices';

const data = [
  { name: 'Mon', apps: 4 },
  { name: 'Tue', apps: 7 },
  { name: 'Wed', apps: 5 },
  { name: 'Thu', apps: 9 },
  { name: 'Fri', apps: 12 },
  { name: 'Sat', apps: 8 },
  { name: 'Sun', apps: 6 },
];

const matchData = [
  { name: 'React', val: 95 },
  { name: 'Node.js', val: 80 },
  { name: 'Python', val: 65 },
  { name: 'AWS', val: 70 },
  { name: 'UI Design', val: 90 },
];

export const Dashboard = () => {
    const [recommendations, setRecommendations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const res = await jobService.getRecommendations();
                setRecommendations(res.data.slice(0, 3));
            } catch (err) {
                console.error("Dashboard data load failed");
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, John! 👋</h1>
          <p className="text-slate-500">Here's what's happening with your job search today.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">Download Report</Button>
          <Button>Quick Apply</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Applications', value: '48', icon: Briefcase, color: 'bg-blue-500', trend: '+12%' },
          { label: 'Interviews Scheduled', value: '6', icon: Users, color: 'bg-purple-500', trend: '+2' },
          { label: 'ATS Score Avg', value: '84', icon: Trophy, color: 'bg-amber-500', trend: '+5%' },
          { label: 'Profile Views', value: '1,204', icon: Search, color: 'bg-green-500', trend: '+18%' },
        ].map((stat, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${stat.color} text-white`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full flex items-center">
                  {stat.trend} <ArrowUpRight className="w-3 h-3 ml-1" />
                </span>
              </div>
              <p className="text-sm text-slate-500 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Application Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="apps" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorApps)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Skill Match Readiness</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={matchData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} width={80} />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="val" fill="#2563eb" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Job Recommendations</CardTitle>
                <Button variant="ghost" size="sm">View All</Button>
            </CardHeader>
                <CardContent className="space-y-4">
                    {recommendations.length > 0 ? recommendations.map((job, i) => (
                        <div key={i} className="flex items-center p-4 rounded-xl border border-slate-100 hover:border-primary-200 transition-all group">
                            <div className="w-12 h-12 rounded-lg bg-slate-100 mr-4 flex-center font-bold text-slate-400">
                                {job.company?.[0] || 'J'}
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="font-semibold text-slate-900 group-hover:text-primary-600 transition-colors">{job.title}</h4>
                                <p className="text-sm text-slate-500">{job.company} • {job.location}</p>
                            </div>
                            <div className="text-right">
                                <div className="inline-flex items-center px-2 py-1 rounded-full bg-green-50 text-green-700 text-xs font-bold mb-1">
                                    {job.matchScore || 90}% MATCH
                                </div>
                                <p className="text-xs text-slate-400">{job.type || 'Full-time'}</p>
                            </div>
                        </div>
                    )) : (
                        [
                            { title: 'Frontend Engineer', co: 'Google', location: 'Mountain View, CA', match: 98, type: 'Full-time' },
                            { title: 'Senior React Developer', co: 'Airbnb', location: 'Remote', match: 92, type: 'Contract' },
                            { title: 'Product UI Designer', co: 'Figma', location: 'San Francisco, CA', match: 89, type: 'Full-time' },
                        ].map((job, i) => (
                            <div key={i} className="flex items-center p-4 rounded-xl border border-slate-100 hover:border-primary-200 transition-all group">
                                <div className="w-12 h-12 rounded-lg bg-slate-100 mr-4 flex-shrink-0"></div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-semibold text-slate-900 group-hover:text-primary-600 transition-colors">{job.title}</h4>
                                    <p className="text-sm text-slate-500">{job.co} • {job.location}</p>
                                </div>
                                <div className="text-right">
                                    <div className="inline-flex items-center px-2 py-1 rounded-full bg-green-50 text-green-700 text-xs font-bold mb-1">
                                        {job.match}% MATCH
                                    </div>
                                    <p className="text-xs text-slate-400">{job.type}</p>
                                </div>
                            </div>
                        ))
                    )}
                </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Your Career Goal</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full border-4 border-primary-500 flex items-center justify-center font-bold text-slate-900">
                            84%
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-900 uppercase">Profile Completion</p>
                            <p className="text-xs text-slate-500">Almost there! Add certifications to reach 100%.</p>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <p className="text-sm font-semibold text-slate-900">Next Recommended Action:</p>
                        <div className="p-4 rounded-xl bg-primary-50 border border-primary-100 flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5" />
                            <div>
                                <p className="text-sm font-medium text-primary-900">Practice Mock Interview</p>
                                <p className="text-xs text-primary-700 mt-1">Based on your recent applications for "Senior React Developer" roles.</p>
                            </div>
                        </div>
                    </div>
                    <Button className="w-full">Open Copilot</Button>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
};
