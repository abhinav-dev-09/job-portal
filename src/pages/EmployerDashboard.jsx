import { useState, useEffect } from 'react';
import { BarChart, Users, Briefcase, Plus, MoreHorizontal, ArrowUpRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { jobAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import Sidebar from '../components/Sidebar';

const EmployerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState([
    { label: "Total Jobs", value: "0", icon: <Briefcase size={20} />, change: "Loading..." },
    { label: "Active Listings", value: "0", icon: <ArrowUpRight size={20} />, change: "Loading..." },
    { label: "Total Applicants", value: "0", icon: <Users size={20} />, change: "Loading..." },
    { label: "Applications", value: "0%", icon: <BarChart size={20} />, change: "Loading..." }
  ]);
  const [jobs, setJobs] = useState([]);
  const [recentApplicants, setRecentApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [appStats, setAppStats] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const currentUserId = user?.id || user?.user?.id;
        const res = await jobAPI.getJobs({ limit: 100, postedBy: currentUserId });
        const allJobs = res.data.jobs || [];

        setJobs(allJobs.slice(0, 5));

        const statsRes = await jobAPI.getStats();
        setAppStats(statsRes.data.map(s => ({
          name: new Date(s.date).toLocaleDateString('en-US', { weekday: 'short' }),
          count: s.applications
        })));

        const appRes = await jobAPI.getAllApplicants();
        const allApplicants = appRes.data || [];

        setRecentApplicants(allApplicants.slice(0, 5).map(app => ({
          name: app.applicant.name,
          role: app.job?.title || 'Applied',
          status: app.status,
          applied: new Date(app.appliedAt || app.createdAt).toLocaleDateString()
        })));

        setStats([
          { label: "Total Jobs", value: allJobs.length.toString(), icon: <Briefcase size={20} />, change: "Updated just now" },
          { label: "Active Listings", value: allJobs.filter(j => j.isActive).length.toString(), icon: <ArrowUpRight size={20} />, change: "Updated just now" },
          { label: "Total Applicants", value: allApplicants.length.toString(), icon: <Users size={20} />, change: "Updated just now" },
          { label: "Applications", value: "0%", icon: <BarChart size={20} />, change: "No trend data yet" }
        ]);
      } catch (err) {
        console.error("Failed to fetch employer dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user]);

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
            <div>
              <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Employer Dashboard</h1>
              <p className="text-light" style={{ marginTop: '0.5rem' }}>Welcome back, {user?.name || 'Partner'}</p>
            </div>
            <Link to="/post-job" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Plus size={20} /> Post a Job
            </Link>
          </header>

          {/* Stats Grid */}
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-info">
                  <h3 style={{ fontSize: '14px', color: 'var(--text-light)', marginBottom: '4px' }}>{stat.label}</h3>
                  <div className="stat-value">{stat.value}</div>
                  <p className="stat-change" style={{ fontSize: '12px', color: 'var(--accent)', marginTop: '4px' }}>{stat.change}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Dynamic Trend Graph */}
          <div className="section-card" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Application Trend</h2>
                <p className="text-light" style={{ fontSize: '0.875rem', marginTop: '4px' }}>Applications received in the last 7 days</p>
              </div>
            </div>
            <div style={{ height: '250px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={appStats}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-light)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-light)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ background: 'var(--bg-soft)', border: '1px solid var(--border)', borderRadius: '8px' }}
                    labelStyle={{ color: 'var(--text-dark)', marginBottom: '4px' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="count"
                    name="Applications"
                    stroke="#2563EB"
                    fillOpacity={1}
                    fill="url(#colorCount)"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="dashboard-content">
            {/* Main Column: Manage Jobs */}
            <div className="main-col">
              <div className="section-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Active Job Listings</h2>
                  <Link to="/manage-jobs" className="btn btn-text">View all</Link>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="dashboard-table">
                    <thead>
                      <tr>
                        <th>Job Title</th>
                        <th>Applicants</th>
                        <th>Status</th>
                        <th>Posted Date</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loading ? (
                        <tr>
                          <td colSpan="5" style={{ textAlign: 'center', padding: '40px' }}>
                            <Loader2 className="animate-spin" style={{ margin: '0 auto', color: 'var(--primary)' }} />
                          </td>
                        </tr>
                      ) : jobs.length > 0 ? (
                        jobs.map((job) => (
                          <tr key={job._id}>
                            <td><b style={{ color: 'var(--text-dark)' }}>{job.title}</b></td>
                            <td>{job.applications || 0}</td>
                            <td>
                              <span className={`status-pill ${job.isActive ? 'active' : 'inactive'}`}>
                                {job.isActive ? 'Active' : 'Paused'}
                              </span>
                            </td>
                            <td>{new Date(job.createdAt).toLocaleDateString()}</td>
                            <td><button className="btn btn-text" style={{ padding: '8px' }}><MoreHorizontal size={18} /></button></td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-light" style={{ textAlign: 'center', padding: '40px' }}>
                            No jobs posted yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Sidebar: Recent Applicants */}
            <div className="sidebar-col">
              <div className="section-card">
                <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Recent Applicants</h2>
                </div>
                <div className="applicants-list">
                  {loading ? (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}><Loader2 className="animate-spin" style={{ color: 'var(--primary)' }} /></div>
                  ) : recentApplicants.length > 0 ? (
                    recentApplicants.map((applicant, index) => (
                      <div key={index} className="applicant-item" style={{ paddingBottom: '1rem', marginBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                        <div className="avatar" style={{ flexShrink: 0 }}>{applicant.name.charAt(0)}</div>
                        <div style={{ flex: 1, overflow: 'hidden' }}>
                          <h4 style={{ fontWeight: 'bold', fontSize: '15px', color: 'var(--text-dark)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{applicant.name}</h4>
                          <p className="text-light" style={{ fontSize: '13px', margin: '2px 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{applicant.role}</p>
                          <span style={{ fontSize: '11px', color: 'var(--accent)' }}>{applicant.applied}</span>
                        </div>
                        <span className={`status-badge ${applicant.status.toLowerCase().replace(' ', '-')}`} style={{ alignSelf: 'flex-start' }}>
                          {applicant.status}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="text-light" style={{ textAlign: 'center', padding: '2rem' }}>No applications yet.</div>
                  )}
                </div>
                <Link
                  to="/applicants"
                  className="btn btn-secondary"
                  style={{ display: 'block', textAlign: 'center', width: '100%', marginTop: '1rem' }}
                >
                  View all applicants
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EmployerDashboard;
