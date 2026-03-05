import { useState, useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import { Users, Building, Briefcase, MessageSquare, Loader2 } from 'lucide-react';
import { adminAPI } from '../utils/api';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ totalSeekers: 0, totalEmployers: 0, totalJobs: 0, pendingFeedback: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await adminAPI.getStats();
                setStats(response.data);
            } catch (err) {
                console.error('Failed to fetch stats:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="dashboard-layout">
            <AdminSidebar />
            <main className="dashboard-main">
                <div className="container">
                    <header style={{ marginBottom: '3rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1.5rem' }}>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#1e293b' }}>Admin Dashboard</h1>
                        <p style={{ marginTop: '0.5rem', color: '#64748b' }}>Overview of your platform</p>
                    </header>

                    {loading ? (
                        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}><Loader2 className="animate-spin" style={{ color: 'var(--primary)' }} size={40} /></div>
                    ) : (
                        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                            <div className="section-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <div className="stat-icon" style={{ backgroundColor: '#ecfccb', padding: '0.75rem', borderRadius: '12px' }}>
                                        <Users size={24} color="#65a30d" />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#334155' }}>Seekers</h3>
                                        <p style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0f172a' }}>{stats.totalSeekers}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="section-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <div className="stat-icon" style={{ backgroundColor: '#f3e8ff', padding: '0.75rem', borderRadius: '12px' }}>
                                        <Building size={24} color="#9333ea" />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#334155' }}>Employers</h3>
                                        <p style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0f172a' }}>{stats.totalEmployers}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="section-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <div className="stat-icon" style={{ backgroundColor: '#e0f2fe', padding: '0.75rem', borderRadius: '12px' }}>
                                        <Briefcase size={24} color="#0284c7" />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#334155' }}>Jobs</h3>
                                        <p style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0f172a' }}>{stats.totalJobs}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="section-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <div className="stat-icon" style={{ backgroundColor: '#fee2e2', padding: '0.75rem', borderRadius: '12px' }}>
                                        <MessageSquare size={24} color="#ef4444" />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#334155' }}>Pending Feedback</h3>
                                        <p style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0f172a' }}>{stats.pendingFeedback}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
