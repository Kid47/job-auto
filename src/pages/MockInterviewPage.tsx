import { useState } from 'react';
import { Send, Bot, User, Sparkles, RefreshCcw, Star } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { interviewService } from '../services/apiServices';
import toast from 'react-hot-toast';

export const MockInterviewPage = () => {
    const [messages, setMessages] = useState([
        { role: 'ai', content: "Hello John! I'm your AI technical interviewer today. I see you're applying for Senior React roles. Let's start with a classic: How do you handle complex state management in large-scale React applications?" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSend = async () => {
        if (!input.trim()) return;
        const newUserMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, newUserMessage]);
        setInput('');
        setIsLoading(true);
        
        try {
            const res = await interviewService.evaluateAnswer('session_id', input);
            setMessages(prev => [...prev, { role: 'ai', content: res.data.feedback }]);
        } catch (err) {
            toast.error("Failed to connect with AI interviewer");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto h-[calc(100vh-10rem)] flex flex-col gap-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                        <Bot className="w-6 h-6" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">AI Mock Interviewer</h2>
                        <div className="flex items-center text-xs text-slate-500">
                            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span> Active Session: Frontend Engineering
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" size="sm"><RefreshCcw className="w-4 h-4 mr-2" /> Reset</Button>
                    <Button size="sm"><Star className="w-4 h-4 mr-2" /> Evaluation</Button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-6 px-2">
                {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`flex gap-4 max-w-[80%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                            <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-bold border ${
                                m.role === 'ai' ? 'bg-primary-50 border-primary-100 text-primary-600' : 'bg-slate-100 border-slate-200 text-slate-500'
                            }`}>
                                {m.role === 'ai' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                            </div>
                            <div className={`p-5 rounded-2xl text-sm leading-relaxed ${
                                m.role === 'ai' ? 'bg-white border border-slate-100 text-slate-700 shadow-sm' : 'bg-primary-600 text-white shadow-lg'
                            }`}>
                                {m.content}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="relative">
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                    placeholder="Type your answer here..."
                    className="w-full p-4 pr-16 bg-white border border-slate-300 rounded-2xl shadow-xl focus:ring-2 focus:ring-primary-500 focus:border-none min-h-[100px] resize-none"
                />
                <Button 
                    className="absolute bottom-4 right-4 h-10 w-10 rounded-full p-0" 
                    onClick={handleSend}
                    disabled={!input.trim()}
                >
                    <Send className="w-5 h-5" />
                </Button>
            </div>
            
            <div className="flex justify-center gap-4 text-[10px] uppercase font-bold tracking-widest text-slate-400">
                <span className="flex items-center"><Sparkles className="w-3 h-3 mr-1 text-primary-400" /> Powered by HireAI Intelligence</span>
            </div>
        </div>
    );
};
