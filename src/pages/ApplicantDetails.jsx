import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { ArrowLeft, Mail, FileText, CheckCircle, XCircle, Award, Briefcase, MapPin } from 'lucide-react';
import { jobAPI } from '../utils/api';
import { toast } from 'react-hot-toast';
import ResumeModal from '../components/ResumeModal';

const ApplicantDetails = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [applicant, setApplicant] = useState(location.state?.applicant || null);
    const [loading, setLoading] = useState(false);
    const [showScheduleForm, setShowScheduleForm] = useState(false);
    const [schedule, setSchedule] = useState({ date: '', time: '', location: '' });
    const [showResumeModal, setShowResumeModal] = useState(false);

    // Simulate tailored resume overlay if available
    let tailoredData = {};
    try {
        tailoredData = applicant?.resume && typeof applicant.resume === 'string' ? JSON.parse(applicant.resume) : (applicant?.resume || {});
        // If it was "null" string, JSON.parse returns null
        if (!tailoredData) tailoredData = {};
    } catch (e) {
        console.error("Failed to parse resume data:", e);
        tailoredData = {};
    }

    const simulatedUser = applicant ? {
        name: applicant.name,
        email: applicant.email,
        profile: {
            ...applicant.profile,
            summary: tailoredData?.summary || applicant.profile?.summary || '',
            skills: tailoredData?.skills || applicant.profile?.skills || []
        }
    } : null;

    if (!applicant) {
        return (
            <div className="dashboard-layout">
                <Sidebar />
                <main className="dashboard-main" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ textAlign: 'center' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-dark)' }}>Applicant Not Found</h2>
                        <button className="btn btn-primary" onClick={() => navigate(-1)}>Go Back</button>
                    </div>
                </main>
            </div>
        );
    }

    const handleAction = async (newStatus) => {
        if (newStatus === 'Shortlisted' && !showScheduleForm) {
            setShowScheduleForm(true);
            return;
        }

        setLoading(true);
        try {
            await jobAPI.updateApplicationStatus(applicant.id, newStatus, newStatus === 'Shortlisted' ? schedule : null);
            setApplicant(prev => ({ ...prev, status: newStatus }));
            setShowScheduleForm(false);
        } catch (err) {
            console.error("Failed to update status:", err);
            toast.error("Failed to update applicant status.");
        } finally {
            setLoading(false);
        }
    };

    const renderScheduleForm = (isReschedule = false) => (
        <div style={{ padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '0.5rem', color: '#1e293b' }}>
                {isReschedule ? 'Reschedule Interview' : 'Schedule Interview'}
            </h4>

            <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#64748b', marginBottom: '0.25rem' }}>Date</label>
                <input type="date" value={schedule.date} onChange={(e) => setSchedule({ ...schedule, date: e.target.value })} style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none' }} />
            </div>

            <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#64748b', marginBottom: '0.25rem' }}>Time</label>
                <input type="time" value={schedule.time} onChange={(e) => setSchedule({ ...schedule, time: e.target.value })} style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none' }} />
            </div>

            <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#64748b', marginBottom: '0.25rem' }}>Location / Link</label>
                <input type="text" placeholder="e.g. Google Meet link or Office Address" value={schedule.location} onChange={(e) => setSchedule({ ...schedule, location: e.target.value })} style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none', marginBottom: '8px' }} />
                {schedule.location && !schedule.location.startsWith('http') && (
                    <div style={{ borderRadius: '6px', overflow: 'hidden', height: '180px', border: '1px solid #e2e8f0' }}>
                        <iframe
                            width="100%"
                            height="100%"
                            frameBorder="0"
                            style={{ border: 0 }}
                            src={`https://maps.google.com/maps?q=${encodeURIComponent(schedule.location)}&output=embed`}
                            allowFullScreen>
                        </iframe>
                    </div>
                )}
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                <button
                    className="btn btn-primary"
                    onClick={() => handleAction('Shortlisted')}
                    disabled={loading || !schedule.date || !schedule.time || !schedule.location}
                    style={{ flex: 1, backgroundColor: '#22c55e', border: 'none', padding: '0.5rem', fontSize: '0.9rem', color: 'white' }}
                >
                    {isReschedule ? 'Reschedule & Send' : 'Confirm'}
                </button>
                <button
                    className="btn btn-secondary"
                    onClick={() => setShowScheduleForm(false)}
                    disabled={loading}
                    style={{ flex: 1, padding: '0.5rem', fontSize: '0.9rem' }}
                >
                    Cancel
                </button>
            </div>
        </div>
    );

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <header style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
                        <button onClick={() => navigate(-1)} className="btn btn-text" style={{ padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <ArrowLeft size={24} />
                        </button>
                        <div>
                            <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Applicant Profile</h1>
                            <p className="text-light" style={{ marginTop: '0.5rem' }}>Review details for {applicant.name}</p>
                        </div>
                    </header>

                    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                        {/* Profile Info Side */}
                        <div style={{ flex: '1 1 300px' }}>
                            <div className="section-card" style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                                <div className="avatar" style={{ width: '80px', height: '80px', fontSize: '2rem', margin: '0 auto 1rem auto' }}>
                                    {applicant.name.charAt(0)}
                                </div>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{applicant.name}</h2>
                                <p style={{ color: 'var(--accent)', fontWeight: 'bold', marginBottom: '1rem' }}>{applicant.role}</p>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left', marginTop: '2rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <Mail size={16} className="text-light" />
                                        <a href={`mailto:${applicant.email}`} style={{ color: 'var(--text-dark)' }}>{applicant.email}</a>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <Award size={16} className="text-light" />
                                        <span>Match Score: <strong style={{ color: 'var(--accent)' }}>{applicant.match}</strong></span>
                                    </div>
                                </div>
                            </div>

                            {/* Actions Card */}
                            <div className="section-card">
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border)' }}>Decision</h3>
                                {applicant.status === 'Shortlisted' ? (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(34, 197, 94, 0.2)' }}>
                                            <CheckCircle size={20} />
                                            <span style={{ fontWeight: 'bold' }}>Shortlisted</span>
                                        </div>
                                        {showScheduleForm ? (
                                            renderScheduleForm(true)
                                        ) : (
                                            <button
                                                className="btn btn-secondary"
                                                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#3b82f6', borderColor: 'rgba(59, 130, 246, 0.3)' }}
                                                onClick={() => setShowScheduleForm(true)}
                                                disabled={loading}
                                            >
                                                Edit Schedule
                                            </button>
                                        )}
                                    </div>
                                ) : applicant.status === 'Rejected' ? (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                                        <XCircle size={20} />
                                        <span style={{ fontWeight: 'bold' }}>Rejected</span>
                                    </div>
                                ) : (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        {showScheduleForm ? (
                                            renderScheduleForm(false)
                                        ) : (
                                            <>
                                                <button
                                                    className="btn btn-primary"
                                                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', backgroundColor: '#22c55e', border: 'none', color: 'white' }}
                                                    onClick={() => handleAction('Shortlisted')}
                                                    disabled={loading}
                                                >
                                                    <CheckCircle size={18} /> Shortlist Applicant
                                                </button>
                                                <button
                                                    className="btn btn-secondary"
                                                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.3)' }}
                                                    onClick={() => handleAction('Rejected')}
                                                    disabled={loading}
                                                >
                                                    <XCircle size={18} /> Reject Applicant
                                                </button>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Details Side */}
                        <div style={{ flex: '2 1 500px' }}>
                            <div className="section-card" style={{ marginBottom: '1.5rem', border: '2px solid var(--primary)', background: 'linear-gradient(to bottom, var(--bg-soft), var(--background))' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                                        <FileText size={22} color="var(--primary)" /> Applicant Resume
                                    </h3>
                                    <span style={{ fontSize: '12px', background: 'var(--primary)', color: 'white', padding: '4px 10px', borderRadius: '12px' }}>
                                        {applicant.resume ? 'Tailored for Job' : 'Standard Profile'}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px', border: '1px solid var(--border)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                        <div style={{ backgroundColor: 'rgba(37, 99, 235, 0.2)', padding: '14px', borderRadius: '12px', color: 'var(--primary)' }}>
                                            <FileText size={28} />
                                        </div>
                                        <div>
                                            <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{applicant.name}_Resume.pdf</p>
                                            <p style={{ fontSize: '13px', color: 'var(--text-light)' }}>
                                                {applicant.resume ? 'Optimized with Resume Generator' : 'Generated from User Profile'}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => setShowResumeModal(true)}
                                        style={{ boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)' }}
                                    >
                                        View / Download Resume
                                    </button>
                                </div>
                            </div>

                            <div className="section-card" style={{ marginBottom: '1.5rem' }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Briefcase size={20} color="var(--primary)" /> Professional Background
                                </h3>
                                {applicant.profile?.experience && Array.isArray(applicant.profile.experience) && applicant.profile.experience.length > 0 ? (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        {applicant.profile.experience.map((exp, i) => (
                                            <div key={i} style={{ padding: '1rem', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                                                <h4 style={{ fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--text-light)' }}>{exp.title} {exp.company && `@ ${exp.company}`}</h4>
                                                <p style={{ fontSize: '0.9rem', color: 'var(--accent)', marginBottom: '0.5rem' }}>{exp.duration}</p>
                                                <p style={{ fontSize: '0.95rem', color: '#cbd5e1', whiteSpace: 'pre-wrap' }}>{exp.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                ) : applicant.profile?.experience && typeof applicant.profile.experience === 'string' ? (
                                    <p style={{ whiteSpace: 'pre-wrap', color: 'var(--text-light)', lineHeight: '1.6' }}>{applicant.profile.experience}</p>
                                ) : (
                                    <p className="text-light italic">No experience added by user.</p>
                                )}
                            </div>

                            <div className="section-card">
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <FileText size={20} color="var(--primary)" /> Detailed Skills
                                </h3>
                                {applicant.profile?.skills && applicant.profile.skills.length > 0 ? (
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                        {applicant.profile.skills.map(skill => (
                                            <span key={skill} style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'rgba(57, 255, 20, 0.1)', color: 'var(--primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '500', border: '1px solid rgba(57, 255, 20, 0.2)' }}>
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-light italic">No skills listed.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {simulatedUser && (
                    <ResumeModal
                        isOpen={showResumeModal}
                        onClose={() => setShowResumeModal(false)}
                        user={simulatedUser}
                        job={null}
                        isEmployerReview={true}
                    />
                )}
            </main>
        </div>
    );
};

export default ApplicantDetails;
