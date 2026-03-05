import { useState, useEffect } from 'react';
import { Users, FileText, CheckCircle, XCircle, Clock, Loader2, ArrowLeft, Mail, ExternalLink } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { jobAPI } from '../utils/api';

const JobApplicants = () => {
    const { jobId } = useParams();
    const navigate = useNavigate();
    const [applicants, setApplicants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [jobTitle, setJobTitle] = useState('All Jobs');

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                let res;
                let mappedApplicants;

                if (jobId) {
                    res = await jobAPI.getApplicants(jobId);
                    mappedApplicants = res.data.applicants.map(app => ({
                        id: app._id,
                        name: app.applicant.name,
                        role: app.applicant.profile?.title || 'Job Seeker',
                        status: app.status,
                        appliedAtRaw: app.appliedAt, // Store raw date for sorting
                        applied: new Date(app.appliedAt || app.createdAt).toLocaleDateString(),
                        match: `${app.matchScore}%`,
                        email: app.applicant.email,
                        profile: app.applicant.profile,
                        resume: app.resume
                    }));
                    setJobTitle(res.data.jobTitle);
                } else {
                    res = await jobAPI.getAllApplicants();
                    mappedApplicants = res.data.map(app => ({
                        id: app._id,
                        name: app.applicant.name,
                        role: app.job?.title || 'Job Seeker', // Use job title as role in general view
                        status: app.status,
                        applied: new Date(app.appliedAt || app.createdAt).toLocaleDateString(),
                        match: `${app.matchScore}%`,
                        email: app.applicant.email,
                        profile: app.applicant.profile,
                        resume: app.resume
                    }));
                    setJobTitle('All Jobs');
                }
                setApplicants(mappedApplicants);
            } catch (err) {
                console.error("Failed to fetch applicants:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchApplicants();
    }, [jobId]);



    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <header style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
                        <Link to="/employer-dashboard" className="btn btn-text" style={{ padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <ArrowLeft size={24} />
                        </Link>
                        <div>
                            <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Applicants: {jobTitle}</h1>
                            <p className="text-light" style={{ marginTop: '0.5rem' }}>Review and manage candidates who applied to your listings</p>
                        </div>
                    </header>

                    <div className="section-card">
                        <div style={{ overflowX: 'auto' }}>
                            <table className="dashboard-table">
                                <thead>
                                    <tr>
                                        <th>Applicant</th>
                                        <th>Match Score</th>
                                        <th>Applied</th>
                                        <th>Resume</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading ? (
                                        <tr>
                                            <td colSpan="6" style={{ textAlign: 'center', padding: '3rem' }}>
                                                <Loader2 className="animate-spin" style={{ display: 'inline-block', color: 'var(--primary)' }} size={32} />
                                            </td>
                                        </tr>
                                    ) : applicants.length > 0 ? (
                                        applicants.map((app) => (
                                            <tr key={app.id}>
                                                <td>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                        <div className="avatar" style={{ flexShrink: 0 }}>
                                                            {app.name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <div style={{ fontWeight: 'bold', color: 'var(--text-dark)', marginBottom: '4px' }}>{app.name}</div>
                                                            <div className="text-light" style={{ fontSize: '12px' }}>{app.role}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                        <div style={{ width: '64px', height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '10px', overflow: 'hidden' }}>
                                                            <div
                                                                style={{ height: '100%', backgroundColor: 'var(--accent)', width: app.match }}
                                                            />
                                                        </div>
                                                        <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--accent)' }}>{app.match}</span>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div className="text-light" style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
                                                        <Clock size={12} /> {app.applied}
                                                    </div>
                                                </td>
                                                <td>
                                                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                                                        <div
                                                            title={app.resume ? "Tailored Resume Attached" : "Default Profile Resume"}
                                                            style={{
                                                                padding: '6px',
                                                                borderRadius: '6px',
                                                                background: app.resume ? 'rgba(37, 99, 235, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                                                                color: app.resume ? 'var(--primary)' : 'var(--text-light)',
                                                                cursor: 'pointer'
                                                            }}
                                                            onClick={() => navigate(`/applicant-details/${app.id}`, { state: { applicant: app } })}
                                                        >
                                                            <FileText size={18} />
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <span className={`status-badge ${app.status.toLowerCase().replace(' ', '-')}`}>
                                                        {app.status}
                                                    </span>
                                                </td>
                                                <td>
                                                    <div style={{ display: 'flex', gap: '8px' }}>
                                                        <Link
                                                            to={`/applicant-details/${app.id}`}
                                                            state={{ applicant: app }}
                                                            className="btn btn-secondary"
                                                            style={{ padding: '6px 12px', fontSize: '12px' }}
                                                        >
                                                            View
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr key="no-applicants">
                                            <td colSpan="6" className="text-light" style={{ textAlign: 'center', padding: '3rem' }}>
                                                No applicants yet for this position.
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

export default JobApplicants;
