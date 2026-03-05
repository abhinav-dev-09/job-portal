import { useState, useEffect, useCallback } from 'react';
import Sidebar from '../components/Sidebar';
import { jobAPI } from '../utils/api';
import {
    Search, MapPin, Briefcase, Clock, Users, ChevronRight,
    Loader2, Filter, X, Building2, Zap, CheckCircle, ArrowLeft, ExternalLink, Sparkles, FileText
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { calculateProfileProgress } from '../utils/profileUtils';
import ResumeModal from '../components/ResumeModal';

const JOB_TYPES = ['All', 'Full-time', 'Part-time', 'Remote', 'Contract', 'Hybrid'];
const CATEGORIES = ['All', 'Engineering', 'Data Science', 'Design', 'Product', 'Infrastructure', 'Security'];

const isEmoji = (str) => {
    if (!str) return false;
    const regex = /\p{Extended_Pictographic}/u;
    return regex.test(str);
};

const typeBadgeColor = {
    'Full-time': { bg: 'rgba(107,142,35,0.15)', color: 'var(--primary)' },
    'Remote': { bg: 'rgba(99,102,241,0.15)', color: '#818cf8' },
    'Hybrid': { bg: 'rgba(234,179,8,0.15)', color: '#eab308' },
    'Part-time': { bg: 'rgba(168,85,247,0.15)', color: '#a855f7' },
    'Contract': { bg: 'rgba(239,68,68,0.15)', color: '#ef4444' },
};

// ──────────────────────────────────────────────────────────────────────────────
// JobCard Component
// ──────────────────────────────────────────────────────────────────────────────
const JobCard = ({ job, onSelect }) => {
    const badge = typeBadgeColor[job.type] || typeBadgeColor['Full-time'];
    const daysAgo = Math.floor((Date.now() - new Date(job.createdAt)) / 86400000);

    return (
        <div className="job-card" onClick={() => onSelect(job)}>
            <div className="job-card-header">
                <div className="job-logo">
                    {job.logo && isEmoji(job.logo) ? job.logo : <Building2 size={24} className="text-primary" />}
                </div>
                <div className="job-card-meta">
                    <h3 className="job-card-title">{job.title}</h3>
                    <p className="job-card-company">
                        <Building2 size={13} /> {job.company}
                    </p>
                </div>
                <span className="job-type-badge" style={{ background: badge.bg, color: badge.color }}>
                    {job.type}
                </span>
            </div>

            <div className="job-card-details">
                <span className="job-detail-pill"><MapPin size={13} /> {job.location}</span>
                <span className="job-detail-pill"><Clock size={13} /> {job.experience}</span>
                <span className="job-detail-pill"><Users size={13} /> {job.applications} applied</span>
            </div>

            <div className="job-card-skills">
                {job.skills?.slice(0, 4).map(sk => (
                    <span key={sk} className="skill-chip">{sk}</span>
                ))}
                {job.skills?.length > 4 && <span className="skill-chip skill-chip-more">+{job.skills.length - 4}</span>}
            </div>

            <div className="job-card-footer">
                <span className="job-salary">{job.salary || 'Salary not disclosed'}</span>
                <div className="job-card-footer-right">
                    <span className="job-posted">{daysAgo === 0 ? 'Today' : `${daysAgo}d ago`}</span>
                    <button className="job-view-btn">
                        View <ChevronRight size={15} />
                    </button>
                </div>
            </div>
        </div>
    );
};

// ──────────────────────────────────────────────────────────────────────────────
// JobDetailPanel Component (Modified for Resume Generator)
// ──────────────────────────────────────────────────────────────────────────────
const JobDetailPanel = ({ job, onBack, onShowResume }) => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [applying, setApplying] = useState(false);
    const [applied, setApplied] = useState(false);
    const badge = typeBadgeColor[job.type] || typeBadgeColor['Full-time'];

    const checkAndApply = async (method) => {
        if (!user) {
            navigate('/login');
            return;
        }

        const progress = calculateProfileProgress(user);
        if (progress < 100) {
            toast.error('You can only apply for this job if your profile is 100% complete.');
            navigate('/profile-builder');
            return;
        }

        if (method === 'generator') {
            onShowResume();
        } else {
            setApplying(true);
            try {
                await jobAPI.applyToJob(job._id);
                setApplied(true);
                toast.success('Successfully applied for the job!');
            } catch (err) {
                console.error("Failed to apply:", err);
                toast.error(err.response?.data?.message || "Failed to submit application. Please try again.");
            } finally {
                setApplying(false);
            }
        }
    };

    return (
        <div className="job-detail-panel">
            <button className="job-back-btn" onClick={onBack}>
                <ArrowLeft size={16} /> Back to Jobs
            </button>

            {/* Hero */}
            <div className="job-detail-hero">
                <div className="job-detail-logo">
                    {job.logo && isEmoji(job.logo) ? job.logo : <Building2 size={32} className="text-primary" />}
                </div>
                <div className="job-detail-hero-info">
                    <h1 className="job-detail-title">{job.title}</h1>
                    <p className="job-detail-company">
                        <Building2 size={16} /> <strong>{job.company}</strong>
                    </p>
                    <div className="job-detail-pills">
                        <span className="job-detail-pill-item"><MapPin size={14} /> {job.location}</span>
                        <span className="job-detail-pill-item" style={{ background: badge.bg, color: badge.color }}>{job.type}</span>
                        <span className="job-detail-pill-item"><Clock size={14} /> {job.experience}</span>
                        <span className="job-detail-pill-item"><Users size={14} /> {job.applications} applicants</span>
                    </div>
                </div>
                <div className="job-detail-salary-box">
                    <p className="job-detail-salary-label">Annual Package</p>
                    <p className="job-detail-salary">{job.salary || 'Not disclosed'}</p>
                    {applied ? (
                        <div className="applied-badge">
                            <CheckCircle size={18} /> Application Sent!
                        </div>
                    ) : (
                        <div className="job-apply-group">
                            <button className="btn btn-primary job-apply-btn-inline generate-btn" onClick={() => checkAndApply('generator')}>
                                <Sparkles size={16} /> Resume Generator
                            </button>
                            <button className="btn btn-secondary job-apply-btn-inline" onClick={() => checkAndApply('default')} disabled={applying}>
                                {applying ? <Loader2 className="animate-spin" size={16} /> : <FileText size={16} />}
                                {applying ? 'Applying…' : 'Apply Default'}
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Body */}
            <div className="job-detail-body">
                <section className="job-detail-section">
                    <h2 className="job-detail-section-title">About This Role</h2>
                    <p className="job-detail-description">{job.description}</p>
                </section>

                <section className="job-detail-section">
                    <h2 className="job-detail-section-title">Requirements</h2>
                    <ul className="job-req-list">
                        {job.requirements?.map((req, i) => (
                            <li key={i} className="job-req-item">
                                <span className="req-dot" /> {req}
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="job-detail-section">
                    <h2 className="job-detail-section-title">Tech Stack & Skills</h2>
                    <div className="job-skills-grid">
                        {job.skills?.map(sk => (
                            <span key={sk} className="skill-chip skill-chip-lg">{sk}</span>
                        ))}
                    </div>
                </section>

                {!applied && (
                    <div className="job-detail-cta-group">
                        <p className="text-light text-sm mb-4">Click below to generate a tailored resume for this specific role or apply with your default profile.</p>
                        <div className="flex gap-4">
                            <button className="btn btn-primary btn-large generate-btn flex-1" onClick={() => checkAndApply('generator')}>
                                <Sparkles size={18} /> Tailor Resume & Apply
                            </button>
                            <button className="btn btn-secondary btn-large flex-1" onClick={() => checkAndApply('default')} disabled={applying}>
                                {applying ? <Loader2 className="animate-spin" size={18} /> : <FileText size={18} />}
                                Apply with Profile
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
                .job-apply-group {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    width: 100%;
                    margin-top: 15px;
                }
                .job-apply-btn-inline {
                    width: 100%;
                    justify-content: center;
                    gap: 8px;
                    font-size: 14px;
                    padding: 10px;
                }
                .generate-btn {
                    background: linear-gradient(135deg, var(--primary) 0%, #1e3a8a 100%) !important;
                    border: none !important;
                    color: white !important;
                }
                .job-detail-cta-group {
                    margin-top: 40px;
                    padding-top: 30px;
                    border-top: 1px solid var(--border);
                    text-align: center;
                }
                .btn-large {
                    padding: 14px 24px;
                    gap: 10px;
                }
            `}</style>
        </div>
    );
};

// ──────────────────────────────────────────────────────────────────────────────
// Main JobBoard Page
// ──────────────────────────────────────────────────────────────────────────────
const JobBoard = () => {
    const { user } = useAuth();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedJob, setSelectedJob] = useState(null);
    const [search, setSearch] = useState('');
    const [searchInput, setSearchInput] = useState('');
    const [activeType, setActiveType] = useState('All');
    const [activeCategory, setActiveCategory] = useState('All');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const [showResumeModal, setShowResumeModal] = useState(false);

    // Suggestion State
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);

    const fetchJobs = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const res = await jobAPI.getJobs({
                search: search || undefined,
                type: activeType !== 'All' ? activeType : undefined,
                category: activeCategory !== 'All' ? activeCategory : undefined,
                page,
                limit: 6,
            });
            setJobs(res.data.jobs);
            setTotal(res.data.total);
            setTotalPages(res.data.totalPages);
        } catch (err) {
            setError('Could not load jobs. Please check your connection and try again.');
        } finally {
            setLoading(false);
        }
    }, [search, activeType, activeCategory, page]);

    useEffect(() => { fetchJobs(); }, [fetchJobs]);

    // Real-time suggestions effect
    useEffect(() => {
        const fetchSuggestions = async () => {
            if (!searchInput.trim() || searchInput.length < 2) {
                setSuggestions([]);
                setShowSuggestions(false);
                return;
            }
            setIsLoadingSuggestions(true);
            try {
                const res = await jobAPI.getJobs({
                    search: searchInput,
                    limit: 5,
                });
                setSuggestions(res.data.jobs || []);
                setShowSuggestions(true);
            } catch (err) {
                console.error("Failed to load suggestions", err);
            } finally {
                setIsLoadingSuggestions(false);
            }
        };

        const timeoutId = setTimeout(() => {
            fetchSuggestions();
        }, 300); // 300ms debounce

        return () => clearTimeout(timeoutId);
    }, [searchInput]);

    const handleSearch = (e) => {
        e.preventDefault();
        setShowSuggestions(false);
        setPage(1);
        setSearch(searchInput);
    };

    const handleSuggestionClick = (suggestion) => {
        setSearchInput(suggestion.title);
        setSearch(suggestion.title);
        setShowSuggestions(false);
        setPage(1);
    };

    const clearFilters = () => {
        setSearch('');
        setSearchInput('');
        setActiveType('All');
        setActiveCategory('All');
        setPage(1);
    };

    const hasFilters = search || activeType !== 'All' || activeCategory !== 'All';

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">

                {selectedJob ? (
                    <JobDetailPanel
                        job={selectedJob}
                        onBack={() => setSelectedJob(null)}
                        onShowResume={() => setShowResumeModal(true)}
                    />
                ) : (
                    <>
                        {/* Header */}
                        <header className="job-board-header">
                            <div>
                                <h1 className="job-board-title">
                                    <Briefcase size={32} className="text-primary" /> Job Board
                                </h1>
                                <p className="text-light">
                                    {loading ? 'Loading listings…' : `${total} opportunities matching your profile`}
                                </p>
                            </div>
                        </header>

                        {/* Search Bar */}
                        <form className="job-search-bar" onSubmit={handleSearch}>
                            <div className="job-search-input-wrap" style={{ position: 'relative' }}>
                                <Search size={18} className="job-search-icon" />
                                <input
                                    type="text"
                                    placeholder="Search by role, company, skill or location…"
                                    value={searchInput}
                                    onChange={e => setSearchInput(e.target.value)}
                                    // Make sure clicking the input re-triggers suggestions if length > 1
                                    onFocus={() => { if (searchInput.length > 1) setShowSuggestions(true); }}
                                    className="job-search-input"
                                    autoComplete="off"
                                />
                                {searchInput && (
                                    <button type="button" className="job-search-clear" onClick={() => { setSearchInput(''); setSearch(''); setPage(1); setSuggestions([]); setShowSuggestions(false); }}>
                                        <X size={16} />
                                    </button>
                                )}

                                {/* Real-time Suggestions Dropdown */}
                                {showSuggestions && (
                                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-2xl shadow-2xl z-50 overflow-hidden" style={{ maxHeight: '350px', overflowY: 'auto' }}>
                                        {isLoadingSuggestions ? (
                                            <div className="p-5 text-center text-sm text-gray-500 flex items-center justify-center gap-3">
                                                <Loader2 size={18} className="animate-spin text-primary" /> <span className="font-medium">Searching for jobs...</span>
                                            </div>
                                        ) : suggestions.length > 0 ? (
                                            <ul className="py-2">
                                                {suggestions.map((item) => (
                                                    <li
                                                        key={item._id}
                                                        className="px-5 py-3 hover:bg-gray-50 cursor-pointer flex items-center gap-4 transition-colors group"
                                                        onClick={() => handleSuggestionClick(item)}
                                                    >
                                                        <div className="bg-gray-100 p-2.5 rounded-full text-gray-500 group-hover:bg-blue-50 group-hover:text-[var(--primary)] transition-colors">
                                                            <Search size={18} />
                                                        </div>
                                                        <div className="flex flex-col flex-1">
                                                            <span className="font-bold text-gray-900 text-base">{item.title}</span>
                                                            <div className="flex items-center gap-2 text-sm text-gray-500 mt-0.5">
                                                                <span className="font-medium text-gray-700">{item.company}</span>
                                                                <span className="text-gray-300">•</span>
                                                                <span className="flex items-center gap-1"><MapPin size={12} /> {item.location}</span>
                                                            </div>
                                                        </div>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <div className="p-5 text-center text-sm text-gray-500 font-medium">
                                                No matches found
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                            <button type="submit" className="btn btn-primary job-search-btn">
                                <Search size={16} /> Search
                            </button>
                        </form>

                        {/* Filters */}
                        <div className="job-filters-row">
                            <div className="job-filter-group">
                                <Filter size={14} className="text-light" />
                                <span className="text-xs text-light uppercase tracking-widest font-bold">Type</span>
                                {JOB_TYPES.map(t => (
                                    <button
                                        key={t}
                                        className={`job-filter-chip ${activeType === t ? 'active' : ''}`}
                                        onClick={() => { setActiveType(t); setPage(1); }}
                                    >{t}</button>
                                ))}
                            </div>
                            <div className="job-filter-group" style={{ marginTop: '10px' }}>
                                <Briefcase size={14} className="text-light" />
                                <span className="text-xs text-light uppercase tracking-widest font-bold">Category</span>
                                {CATEGORIES.map(c => (
                                    <button
                                        key={c}
                                        className={`job-filter-chip ${activeCategory === c ? 'active' : ''}`}
                                        onClick={() => { setActiveCategory(c); setPage(1); }}
                                    >{c}</button>
                                ))}
                            </div>
                            {hasFilters && (
                                <button className="job-clear-all" onClick={clearFilters}>
                                    <X size={14} /> Clear all filters
                                </button>
                            )}
                        </div>

                        {/* Results */}
                        {error && (
                            <div className="job-error-box">
                                <p>{error}</p>
                                <button className="btn btn-secondary" onClick={fetchJobs}>Retry</button>
                            </div>
                        )}

                        {loading ? (
                            <div className="job-loading">
                                <Loader2 size={40} className="animate-spin text-primary" />
                                <p className="text-light mt-4">Scanning job database…</p>
                            </div>
                        ) : jobs.length === 0 ? (
                            <div className="job-empty">
                                <span className="job-empty-icon">🔍</span>
                                <h3>No jobs found</h3>
                                <p className="text-light">Try adjusting your search or filters.</p>
                                <button className="btn btn-secondary mt-4" onClick={clearFilters}>Clear Filters</button>
                            </div>
                        ) : (
                            <div className="job-grid">
                                {jobs.map(job => (
                                    <JobCard key={job._id} job={job} onSelect={setSelectedJob} />
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        {!loading && totalPages > 1 && (
                            <div className="job-pagination">
                                <button
                                    className="btn btn-secondary job-page-btn"
                                    disabled={page === 1}
                                    onClick={() => setPage(p => p - 1)}
                                >Previous</button>
                                <span className="job-page-info">Page {page} of {totalPages}</span>
                                <button
                                    className="btn btn-secondary job-page-btn"
                                    disabled={page === totalPages}
                                    onClick={() => setPage(p => p + 1)}
                                >Next</button>
                            </div>
                        )}
                    </>
                )}
            </main>

            <ResumeModal
                isOpen={showResumeModal}
                onClose={() => setShowResumeModal(false)}
                user={user}
                job={selectedJob}
            />
        </div>
    );
};

export default JobBoard;
