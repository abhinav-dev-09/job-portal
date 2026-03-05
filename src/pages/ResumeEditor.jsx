import Sidebar from '../components/Sidebar';
import SkillTag from '../components/SkillTag';
import { FileEdit, Sparkles, Wand2, Download, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { resumeAPI } from '../utils/api';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const ResumeEditor = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);

    // Initial state with better defaults
    const [data, setData] = useState({
        personalInfo: {
            name: 'Abhishek Kumar',
            email: 'ab@example.com',
            phone: '+91 999 888 777',
            address: 'San Francisco, CA'
        },
        title: 'Full Stack Developer',
        summary: 'Experienced developer with expertise in building scalable web applications using modern technologies.',
        skills: ['React', 'JavaScript', 'Node.js', 'MongoDB', 'REST APIs'],
        experience: [
            {
                title: 'Senior Frontend Developer',
                company: 'Innovate Tech',
                duration: '2021 - Present',
                description: 'Leading the development of a highly interactive AI-powered dashboard. Optimized performance by 40%.'
            },
            {
                title: 'Software Engineer',
                company: 'DataFlow Systems',
                duration: '2019 - 2021',
                description: 'Developed and maintained various web services using React and Node.js.'
            }
        ]
    });

    const jobDescription = location.state?.jobDescription || "";
    const missingKeywords = ['TypeScript', 'Tailwind CSS', 'Redux', 'Unit Testing', 'CI/CD'];

    const handleOptimize = async () => {
        setLoading(true);
        try {
            const response = await resumeAPI.optimize({
                resumeContent: data,
                jobDescription
            });
            navigate('/optimization-result', { state: { resumeData: response.data } });
        } catch (err) {
            console.error('Optimization error:', err);
            toast.error('Failed to connect to the AI engine.');
        } finally {
            setLoading(false);
        }
    };

    const updatePersonalInfo = (field, value) => {
        setData(prev => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, [field]: value }
        }));
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                {/* Left Side: Editor Form */}
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <div className="section-card recommendation-card animate-fade-in">
                        <div className="flex items-center gap-2 mb-4">
                            <Sparkles className="text-accent" size={24} />
                            <h2 className="text-xl font-bold text-white mb-0">AI Optimization Hints</h2>
                        </div>
                        <p className="text-sm text-light mb-4">Target Keyword Coverage (ATS Score Improvement):</p>
                        <div className="tags-wrapper">
                            {missingKeywords.map(kw => (
                                <SkillTag key={kw} skill={kw} isRecommended />
                            ))}
                        </div>
                    </div>

                    <div className="section-card editor-card">
                        <div className="flex items-center gap-2 mb-6">
                            <FileEdit className="text-primary" size={24} />
                            <h2 className="text-xl font-bold text-white mb-0">Smart Profile Editor</h2>
                        </div>

                        <div className="editor-form-grid">
                            <div className="form-group-full">
                                <label className="text-xs font-bold uppercase tracking-widest text-light mb-2 block">Target Job Role</label>
                                <input
                                    type="text"
                                    value={data.title}
                                    className="modern-input"
                                    placeholder="e.g. Senior Software Engineer"
                                    onChange={(e) => setData({ ...data, title: e.target.value })}
                                />
                            </div>

                            <div className="form-group-full">
                                <label className="text-xs font-bold uppercase tracking-widest text-light mb-2 block">Career Summary</label>
                                <textarea
                                    rows="5"
                                    className="modern-textarea"
                                    value={data.summary}
                                    onChange={(e) => setData({ ...data, summary: e.target.value })}
                                    placeholder="Briefly state your professional background and key achievements..."
                                />
                                <div className="flex justify-end">
                                    <button className="ai-refine-btn">
                                        <Wand2 size={14} /> Refine with AI
                                    </button>
                                </div>
                            </div>

                            <div className="input-row">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input type="text" className="modern-input" value={data.personalInfo.name} onChange={(e) => updatePersonalInfo('name', e.target.value)} />
                                </div>
                                <div className="form-group">
                                    <label>Professional Email</label>
                                    <input type="email" className="modern-input" value={data.personalInfo.email} onChange={(e) => updatePersonalInfo('email', e.target.value)} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <button
                        className="btn btn-primary btn-xl optimize-submit-btn"
                        onClick={handleOptimize}
                        disabled={loading}
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <Download size={20} />}
                        {loading ? 'Analyzing with AI...' : 'Optimize & Analyze for ATS'}
                    </button>
                </div>
            </main>
        </div>
    );
};

export default ResumeEditor;
