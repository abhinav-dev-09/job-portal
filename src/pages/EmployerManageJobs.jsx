import { useState, useEffect } from 'react';
import { Briefcase, MoreHorizontal, Plus, Loader2, Search, Filter, Edit, Trash2, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { jobAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

const EmployerManageJobs = () => {
    const { user } = useAuth();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchEmployerJobs = async () => {
            try {
                const currentUserId = user?.id || user?.user?.id;
                const res = await jobAPI.getJobs({
                    limit: 100,
                    postedBy: currentUserId
                });
                setJobs(res.data.jobs || []);
            } catch (err) {
                console.error("Failed to fetch jobs:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchEmployerJobs();
    }, [user]);

    const filteredJobs = jobs.filter(job =>
        job.title.toLowerCase().includes(search.toLowerCase())
    );

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this job listing?')) {
            try {
                await jobAPI.deleteJob(id);
                setJobs(jobs.filter(j => j._id !== id));
                toast.success('Job deleted successfully');
            } catch (err) {
                toast.error('Failed to delete job');
            }
        }
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
                        <div>
                            <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Manage Your Job Postings</h1>
                            <p className="text-light" style={{ marginTop: '0.5rem' }}>You have {jobs.length} active listings</p>
                        </div>
                        <Link to="/post-job" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Plus size={20} /> Post New Job
                        </Link>
                    </header>

                    <div className="section-card">
                        <div style={{ display: 'flex', gap: '1rem', width: '100%', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
                            <div className="input-with-icon" style={{ flex: 1 }}>
                                <Search size={18} className="input-icon" style={{ zIndex: 10 }} />
                                <input
                                    type="text"
                                    placeholder="Search your jobs..."
                                    className="modern-input"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    style={{ width: '100%', paddingLeft: '44px' }}
                                />
                            </div>
                            <button className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Filter size={18} /> Filter
                            </button>
                        </div>

                        <div style={{ overflowX: 'auto' }}>
                            <table className="dashboard-table">
                                <thead>
                                    <tr>
                                        <th>Role / Title</th>
                                        <th>Applications</th>
                                        <th>Status</th>
                                        <th>Date Posted</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading ? (
                                        <tr>
                                            <td colSpan="5" style={{ textAlign: 'center', padding: '3rem' }}>
                                                <Loader2 className="animate-spin" style={{ display: 'inline-block', color: 'var(--primary)' }} size={32} />
                                            </td>
                                        </tr>
                                    ) : filteredJobs.length > 0 ? (
                                        filteredJobs.map((job) => (
                                            <tr key={job._id}>
                                                <td>
                                                    <div style={{ fontWeight: 'bold', color: 'var(--text-dark)', marginBottom: '4px' }}>{job.title}</div>
                                                    <div className="text-light" style={{ fontSize: '12px' }}>{job.location} • {job.type}</div>
                                                </td>
                                                <td>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                        <Users size={16} color="var(--accent)" />
                                                        <strong>{job.applications || 0}</strong>
                                                    </div>
                                                </td>
                                                <td>
                                                    <span className={`status-pill ${job.isActive ? 'active' : 'inactive'}`}>
                                                        {job.isActive ? 'Active' : 'Paused'}
                                                    </span>
                                                </td>
                                                <td>{new Date(job.createdAt).toLocaleDateString()}</td>
                                                <td>
                                                    <div style={{ display: 'flex', gap: '8px' }}>
                                                        <Link to={`/applicants/${job._id}`} className="btn btn-text" style={{ padding: '8px', color: 'var(--text-light)', transition: '0.2s' }} title="View Applicants">
                                                            <Users size={18} />
                                                        </Link>
                                                        <button className="btn btn-text" style={{ padding: '8px', color: 'var(--text-light)', transition: '0.2s' }} title="Edit Job">
                                                            <Edit size={18} />
                                                        </button>
                                                        <button className="btn btn-text" style={{ padding: '8px', color: '#ff4d4f', transition: '0.2s' }} title="Delete Job" onClick={() => handleDelete(job._id)}>
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="text-light" style={{ textAlign: 'center', padding: '3rem' }}>
                                                No jobs found matching your criteria.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default EmployerManageJobs;
