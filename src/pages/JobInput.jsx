import Sidebar from '../components/Sidebar';
import { Briefcase, ArrowRight, Clipboard } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const JobInput = () => {
    const [jobDescription, setJobDescription] = useState('');
    const navigate = useNavigate();

    const handleNext = (e) => {
        e.preventDefault();
        if (jobDescription.length < 50) {
            toast.error('Please provide a more detailed job description for better analysis.');
            return;
        }
        // Store in context or navigate with state
        navigate('/resume-editor', { state: { jobDescription } });
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <div className="profile-container">
                    <section className="profile-section">
                        <h1 className="section-title">
                            <Briefcase size={24} /> Step 2: Target Job Description
                        </h1>
                        <p className="text-light mb-8">
                            Paste the full job description of the position you want to apply for.
                            Our AI will extract the key skills and keywords the recruiters are looking for.
                        </p>

                        <form onSubmit={handleNext}>
                            <div className="form-group-full mb-8">
                                <div className="flex justify-between items-center mb-4">
                                    <label className="mb-0">Job Description</label>
                                    <button type="button" className="btn btn-text flex items-center gap-2 text-accent">
                                        <Clipboard size={16} /> Paste from Clipboard
                                    </button>
                                </div>
                                <textarea
                                    rows="12"
                                    className="w-full bg-black/30 border border-border rounded-2xl p-6 text-white leading-relaxed focus:border-accent outline-none"
                                    placeholder="Paste the job requirements, responsibilities, and qualifications here..."
                                    value={jobDescription}
                                    onChange={(e) => setJobDescription(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="flex justify-between items-center">
                                <p className="text-xs text-light">Min 50 characters required for AI analysis.</p>
                                <button type="submit" className="btn btn-primary flex items-center gap-2 px-12 h-14">
                                    Proceed to Optimization <ArrowRight size={20} />
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default JobInput;
