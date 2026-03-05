import { useState, useEffect } from 'react';
import { MapPin, DollarSign, Clock, Briefcase, GraduationCap, ChevronLeft, Star, Loader2, Sparkles, FileText } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { jobAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { calculateProfileProgress } from '../utils/profileUtils';
import ResumeModal from '../components/ResumeModal';


const JobDetail = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { user } = useAuth();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [showResumeModal, setShowResumeModal] = useState(false);


    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await jobAPI.getJobById(id);
                setJob(res.data);
            } catch (err) {
                console.error("Failed to fetch job details:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    const checkProfileComplete = () => {
        if (!user) {
            navigate('/login');
            return false;
        }

        const progress = calculateProfileProgress(user);

        if (progress < 100) {
            toast.error('You can only apply for this job if your profile is 100% complete.');
            navigate('/profile-builder');
            return false;
        }
        return true;
    };

    const handleApply = async (e, tailoredResume = null) => {
        if (e && e.preventDefault) e.preventDefault();
        if (!checkProfileComplete()) return;

        try {
            setApplying(true);
            const data = tailoredResume ? { tailoredResume } : {};
            const res = await jobAPI.applyToJob(id, data);
            toast.success(res.data.message);
            // Optionally update state to reflect application
            setJob(prev => ({ ...prev, applications: (prev.applications || 0) + 1 }));
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to apply for job");
        } finally {
            setApplying(false);
        }
    };

    const handleGenerateResume = () => {
        if (!checkProfileComplete()) return;
        setShowResumeModal(true);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <Loader2 className="animate-spin text-primary" size={48} />
            </div>
        );
    }

    if (!job) {
        return (
            <div className="text-center p-20">
                <h2>Job not found</h2>
                <button className="btn btn-primary mt-4" onClick={() => navigate('/jobs')}>Back to Job Board</button>
            </div>
        );
    }

    return (
        <div className="job-detail-page">
            <div className="container">
                <button className="back-link btn btn-text" onClick={() => navigate(-1)}>
                    <ChevronLeft size={18} /> Back to search
                </button>

                <div className="detail-layout">
                    {/* Main Content (70%) */}
                    <div className="detail-main">
                        <div className="detail-card">
                            <div className="detail-header">
                                <h1>{job.title}</h1>
                                <div className="detail-company">
                                    <span className="company-link">{job.company}</span>
                                    <span className="rating">
                                        <Star size={16} fill="#f59e0b" stroke="none" />
                                        {job.rating}
                                    </span>
                                    <span className="location">{job.location}</span>
                                </div>

                                <div className="detail-quick-stats">
                                    <div className="stat-item">
                                        <DollarSign size={20} />
                                        <span>{job.salary}</span>
                                    </div>
                                    <div className="stat-item">
                                        <Briefcase size={20} />
                                        <span>{job.type}</span>
                                    </div>
                                </div>

                                <div className="apply-section resume-apply-options">
                                    <button
                                        className="btn btn-primary btn-large generate-resume-btn"
                                        onClick={handleGenerateResume}
                                        disabled={applying}
                                    >
                                        <Sparkles size={18} />
                                        Resume Generator
                                    </button>

                                    <button
                                        className="btn btn-secondary btn-large default-apply-btn"
                                        onClick={handleApply}
                                        disabled={applying}
                                    >
                                        {applying ? <Loader2 className="animate-spin mr-2" size={18} /> : <FileText size={18} />}
                                        {applying ? 'Applying...' : 'Apply with Default'}
                                    </button>
                                </div>
                                <p className="resume-tip mt-4 text-sm text-gray-500 italic">
                                    * Resume Generator creates an ATS-friendly resume tailored specifically for this job description.
                                </p>
                            </div>

                            <div className="detail-body">
                                <section className="detail-section">
                                    <h3>Full Job Description</h3>
                                    <p>{job.description}</p>
                                </section>

                                {job.responsibilities && job.responsibilities.length > 0 && (
                                    <section className="detail-section">
                                        <h3>Responsibilities</h3>
                                        <ul>
                                            {job.responsibilities.map((item, i) => (
                                                <li key={i}>{item}</li>
                                            ))}
                                        </ul>
                                    </section>
                                )}

                                {job.requirements && job.requirements.length > 0 && (
                                    <section className="detail-section">
                                        <h3>Requirements</h3>
                                        <ul>
                                            {job.requirements.map((item, i) => (
                                                <li key={i}>{item}</li>
                                            ))}
                                        </ul>
                                    </section>
                                )}

                                {job.benefits && job.benefits.length > 0 && (
                                    <section className="detail-section">
                                        <h3>Benefits</h3>
                                        <ul className="benefits-grid">
                                            {job.benefits.map((item, i) => (
                                                <li key={i} className="benefit-tag">{item}</li>
                                            ))}
                                        </ul>
                                    </section>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar (30%) */}
                    <div className="detail-sidebar">
                        <div className="sidebar-card">
                            <h3>Job overview</h3>
                            <div className="overview-list">
                                <div className="overview-item">
                                    <Clock size={18} />
                                    <div>
                                        <b>Posted</b>
                                        <span>{job.posted}</span>
                                    </div>
                                </div>
                                <div className="overview-item">
                                    <Briefcase size={18} />
                                    <div>
                                        <b>Job Type</b>
                                        <span>{job.type}</span>
                                    </div>
                                </div>
                                <div className="overview-item">
                                    <GraduationCap size={18} />
                                    <div>
                                        <b>Experience</b>
                                        <span>{job.experience}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="sidebar-card">
                            <h3>Skills required</h3>
                            <div className="skill-tags">
                                {job.skills.map(skill => (
                                    <span key={skill} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>

                        <div className="sidebar-card company-info-card">
                            <h3>About the company</h3>
                            <div className="company-preview">
                                <div className="company-logo-placeholder">{job.company.charAt(0)}</div>
                                <div>
                                    <h4>{job.company}</h4>
                                </div>
                            </div>
                            <button className="btn btn-text">View company profile</button>
                        </div>
                    </div>
                </div>
            </div>

            <ResumeModal
                isOpen={showResumeModal}
                onClose={() => setShowResumeModal(false)}
                user={user}
                job={job}
                onApply={(tailoredResume) => {
                    setShowResumeModal(false);
                    handleApply(null, tailoredResume);
                }}
            />

            <style>{`
                .resume-apply-options {
                    display: flex;
                    gap: 16px;
                    margin-top: 12px;
                }
                .generate-resume-btn {
                    background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%) !important;
                    border: none !important;
                    color: white !important;
                    gap: 8px;
                }
                .generate-resume-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 20px rgba(37, 99, 235, 0.2);
                    filter: brightness(1.1);
                }
                .default-apply-btn {
                    gap: 8px;
                }
                .resume-tip {
                    font-size: 13px;
                }
            `}</style>
        </div>
    );
};

export default JobDetail;
