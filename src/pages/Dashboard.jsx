import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { Briefcase, Search, Loader2, Zap } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { jobAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import JobCard from '../components/JobCard';
import { calculateProfileProgress } from '../utils/profileUtils';

const Dashboard = () => {
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                // Determine user skills to search for
                let skills = '';
                if (user?.profile?.skills && user.profile.skills.length > 0) {
                    skills = user.profile.skills.join(',');
                }

                if (skills) {
                    const response = await jobAPI.getJobs({ userSkills: skills, limit: 6 });
                    setJobs(response.data.jobs || []);
                } else {
                    // if no skills, fallback to fetching recent jobs
                    const response = await jobAPI.getJobs({ limit: 6 });
                    setJobs(response.data.jobs || []);
                }
            } catch (err) {
                console.error('Failed to fetch job suggestions:', err);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchJobs();
        } else {
            setLoading(false);
        }
    }, [user]);

    const handleJobClick = (job) => {
        navigate(`/job/${job._id}`);
    };

    const progress = calculateProfileProgress(user);

    if (!user) {
        return (
            <div className="dashboard-layout">
                <Sidebar />
                <main className="dashboard-main flex justify-center items-center" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Loader2 className="animate-spin text-primary" size={48} />
                </main>
            </div>
        );
    }

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <div className="container">
                    <header className="flex justify-between items-center mb-12" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                        <div>
                            <h1 className="text-3xl font-bold" style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>Welcome Back, {user?.name || 'User'}!</h1>
                            <p className="text-light" style={{ color: 'var(--text-light)', marginTop: '0.5rem' }}>Here are some job suggestions based on your profile.</p>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginBottom: '0.25rem', fontWeight: '500' }}>Profile Completion</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <div style={{ width: '120px', height: '8px', background: 'var(--border)', borderRadius: '4px', overflow: 'hidden' }}>
                                            <div style={{ width: `${progress}%`, height: '100%', background: 'var(--primary)', transition: 'width 0.5s ease-in-out' }} />
                                        </div>
                                        <span style={{ fontSize: '0.875rem', fontWeight: 'bold', color: 'var(--primary)' }}>{progress}%</span>
                                    </div>
                                </div>
                                <Link to="/profile-builder" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Zap size={20} /> Update Profile
                                </Link>
                            </div>
                        </div>
                    </header>

                    <section className="section-card">
                        <div className="flex justify-between items-center mb-8" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h2 className="text-2xl font-bold" style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <Briefcase size={24} color="var(--primary)" /> Recommended Jobs
                            </h2>
                            <Link to="/search" style={{ color: 'var(--primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                View Full Search <Search size={16} />
                            </Link>
                        </div>

                        {loading ? (
                            <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
                                <Loader2 className="animate-spin text-primary" size={40} />
                            </div>
                        ) : jobs.length > 0 ? (
                            <div className="job-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                                {jobs.map((job) => (
                                    <JobCard
                                        key={job._id}
                                        job={job}
                                        onClick={() => handleJobClick(job)}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center p-12 text-light" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-light)' }}>
                                <p>No job suggestions found. Try adding more skills to your profile!</p>
                                <Link to="/profile-builder" className="btn btn-secondary" style={{ marginTop: '1rem', display: 'inline-block' }}>Add Skills</Link>
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
