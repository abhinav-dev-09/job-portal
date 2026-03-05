import Sidebar from '../components/Sidebar';
import ATSScoreCard from '../components/ATSScoreCard';
import { CheckCircle, AlertTriangle, ArrowRight, Download, Share2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const OptimizationResult = () => {
    const location = useLocation();
    const resumeData = location.state?.resumeData;

    const score = resumeData?.atsScore || 0;
    const improvements = resumeData?.optimizationResults?.improvements || [];
    const warnings = resumeData?.optimizationResults?.warnings || [];

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <div className="profile-container">
                    <header className="mb-12 text-center">
                        <h1 className="text-4xl font-bold mb-4">Optimization Results</h1>
                        <p className="text-light">
                            {score >= 80 ? "Your resume is now in the top 5% of applicants for this role." :
                                score >= 50 ? "Good progress! Your resume is now much more competitive." :
                                    "Follow the suggestions below to further improve your score."}
                        </p>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        <div className="md:col-span-1">
                            <ATSScoreCard score={score} />
                        </div>
                        <div className="md:col-span-2 space-y-6">
                            <div className="section-card border-green-500/30 bg-green-500/5">
                                <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-green-400">
                                    <CheckCircle size={20} /> Key Improvements
                                </h3>
                                <ul className="space-y-3">
                                    {improvements.map((item, i) => (
                                        <li key={i} className="text-sm flex items-start gap-3">
                                            <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5"></div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="section-card border-yellow-500/30 bg-yellow-500/5">
                                <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-yellow-400">
                                    <AlertTriangle size={20} /> AI Analysis Warnings
                                </h3>
                                <ul className="space-y-3">
                                    {warnings.map((item, i) => (
                                        <li key={i} className="text-sm flex items-start gap-3">
                                            <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5"></div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 justify-center">
                        <button className="btn btn-primary px-12 h-14 flex items-center gap-2">
                            <Download size={20} /> Download Final PDF
                        </button>
                        <button className="btn btn-secondary px-8 h-14 flex items-center gap-2">
                            <Share2 size={20} /> Share Profile
                        </button>
                    </div>

                    <div className="mt-12 text-center">
                        <Link to="/dashboard" className="text-light hover:text-accent flex items-center justify-center gap-2 transition-colors">
                            Back to Dashboard <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default OptimizationResult;
