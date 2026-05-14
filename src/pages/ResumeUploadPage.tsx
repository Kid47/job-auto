import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle, X } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { resumeService } from '../services/apiServices';
import toast from 'react-hot-toast';

export const ResumeUploadPage = () => {
    const [file, setFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [isParsed, setIsParsed] = useState(false);
    const [extractedData, setExtractedData] = useState<any>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (validTypes.includes(selectedFile.type)) {
                setFile(selectedFile);
                setIsParsed(false);
            } else {
                toast.error('Please upload a PDF or DOCX file.');
            }
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        setIsUploading(true);
        try {
            const res = await resumeService.upload(file);
            setExtractedData(res.data);
            setIsParsed(true);
            toast.success('Resume parsed successfully!');
        } catch (err) {
            toast.error('Failed to parse resume.');
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-slate-900">Resume AI Parser</h1>
                <p className="text-slate-500 mt-2">Upload your resume to extract details and calculate your ATS score.</p>
            </div>

            <Card className="border-2 border-dashed border-slate-200 bg-slate-50/50">
                <CardContent className="p-12 flex flex-col items-center justify-center text-center">
                    {!file ? (
                        <>
                            <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center mb-6">
                                <Upload className="w-8 h-8 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Select your Resume file</h3>
                            <p className="text-slate-500 mb-6 max-w-sm">Support for PDF and DOCX files. Size up to 10MB.</p>
                            <label className="cursor-pointer">
                                <Button className="rounded-full px-8 pointer-events-none">Choose File</Button>
                                <input type="file" className="hidden" accept=".pdf,.docx" onChange={handleFileChange} />
                            </label>
                        </>
                    ) : (
                        <div className="w-full max-w-md">
                            <div className="flex items-center p-4 bg-white rounded-xl border border-slate-200 mb-6">
                                <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center text-red-600 mr-4">
                                    <FileText className="w-6 h-6" />
                                </div>
                                <div className="flex-1 min-w-0 text-left">
                                    <p className="text-sm font-bold text-slate-900 truncate">{file.name}</p>
                                    <p className="text-xs text-slate-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                                </div>
                                <button onClick={() => setFile(null)} className="p-2 text-slate-400 hover:text-red-500">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            {!isParsed ? (
                                <Button className="w-full rounded-xl h-12" onClick={handleUpload} isLoading={isUploading}>
                                    {isUploading ? 'Extracting Data...' : 'Analyze Resume'}
                                </Button>
                            ) : (
                                <div className="space-y-4">
                                    <div className="p-4 bg-green-50 rounded-xl border border-green-100 flex items-center text-green-700 text-sm font-medium">
                                        <CheckCircle className="w-5 h-5 mr-3" />
                                        Analysis Complete! 89/100 ATS Score
                                    </div>
                                    <Button variant="secondary" className="w-full rounded-xl">View Extracted Profile</Button>
                                    <Button className="w-full rounded-xl" onClick={() => setFile(null)}>Upload New Version</Button>
                                </div>
                            )}
                    </div>
                )}
            </CardContent>
            </Card>

            {isParsed && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card>
                        <CardHeader><CardTitle>Extracted Skills</CardTitle></CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {['React', 'TypeScript', 'Node.js', 'AWS', 'Tailwind CSS', 'Redux', 'System Design'].map(skill => (
                                    <span key={skill} className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium border border-primary-100">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle>AI Improvement Tips</CardTitle></CardHeader>
                        <CardContent className="space-y-3">
                            {[
                                'Add more quantified achievements (e.g., "Increased sales by 20%")',
                                'Include "PostgreSQL" as it’s common in your targeted roles',
                                'Strengthen your professional summary with key AI skillsets'
                            ].map((tip, i) => (
                                <div key={i} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                                    <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                                    {tip}
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
};
