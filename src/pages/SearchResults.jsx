import { useState, useEffect } from 'react';
import JobCard from '../components/JobCard';
import { ChevronDown, Search, MapPin, Loader2, Sparkles, FileText, CheckCircle } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { jobAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { calculateProfileProgress } from '../utils/profileUtils';
import ResumeModal from '../components/ResumeModal';

const SearchResults = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      const params = new URLSearchParams(location.search);
      const q = params.get('q');
      const l = params.get('l');

      try {
        const res = await jobAPI.getJobs({ search: q || undefined, location: l || undefined });
        setJobs(res.data.jobs || []);
      } catch (err) {
        console.error("Search failed:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [location.search]);

  const handleApplyAction = async (method) => {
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
      setShowResumeModal(true);
    } else {
      setApplying(true);
      try {
        await jobAPI.applyToJob(selectedJob._id);
        setAppliedJobs(prev => [...prev, selectedJob._id]);
        toast.success(`Successfully applied to ${selectedJob.company}!`);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to apply");
      } finally {
        setApplying(false);
      }
    }
  };

  const isApplied = selectedJob && appliedJobs.includes(selectedJob._id);

  return (
    <div className="search-results-page">
      {/* Search Header */}
      <div className="results-header">
        <div className="container">
          <form className="mini-search">
            <div className="mini-field">
              <Search size={18} />
              <input type="text" placeholder="Job Title" />
            </div>
            <div className="mini-divider"></div>
            <div className="mini-field">
              <MapPin size={18} />
              <input type="text" placeholder="Location" />
            </div>
            <button className="btn btn-primary" onClick={(e) => e.preventDefault()}>Find Jobs</button>
          </form>

          <div className="filter-pills">
            {['Date Posted', 'Remote', 'Salary Estimate', 'Job Type', 'Company', 'Education'].map((filter) => (
              <button key={filter} className="filter-pill">
                {filter} <ChevronDown size={14} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="results-layout">
          {/* Left Column: Job List */}
          <div className="job-list-col">
            <div className="results-count">
              <span>Sort by: <b>relevance - date</b></span>
              <span>{loading ? 'Searching...' : `Page 1 of ${jobs.length} jobs`}</span>
            </div>

            <div className="job-list">
              {loading ? (
                <div className="flex justify-center p-12"><Loader2 className="animate-spin text-primary" size={40} /></div>
              ) : jobs.length > 0 ? (
                jobs.map(job => (
                  <JobCard
                    key={job._id}
                    job={job}
                    isSelected={selectedJob?._id === job._id}
                    onClick={setSelectedJob}
                  />
                ))
              ) : (
                <div className="text-center p-12 text-light">No jobs match your search.</div>
              )}
            </div>

            {!loading && jobs.length > 0 && (
              <div className="pagination">
                <button className="page-btn active">1</button>
              </div>
            )}
          </div>

          {/* Right Column: Job Detail Preview (Desktop only) */}
          <div className="job-detail-preview">
            {selectedJob ? (
              <div className="preview-card">
                <div className="sticky-content">
                  <div className="preview-header">
                    <h2>{selectedJob.title}</h2>
                    <p>{selectedJob.company} - {selectedJob.location}</p>
                    <div className="preview-actions search-preview-actions">
                      {isApplied ? (
                        <div className="applied-pill">
                          <CheckCircle size={18} /> Already Applied
                        </div>
                      ) : (
                        <>
                          <button
                            className="btn btn-primary generate-btn"
                            onClick={() => handleApplyAction('generator')}
                          >
                            <Sparkles size={16} /> Resume Generator
                          </button>
                          <button
                            className="btn btn-secondary"
                            onClick={() => handleApplyAction('default')}
                            disabled={applying}
                          >
                            {applying ? <Loader2 className="animate-spin" size={16} /> : <FileText size={16} />}
                            {applying ? 'Applying...' : 'Apply Default'}
                          </button>
                        </>
                      )}
                      <button className="btn btn-text">Save job</button>
                    </div>
                  </div>

                  <div className="preview-body">
                    <div className="detail-section">
                      <h3>Job details</h3>
                      <div className="detail-item">
                        <b>Salary</b>
                        <span>{selectedJob.salary}</span>
                      </div>
                      <div className="detail-item">
                        <b>Job Type</b>
                        <span>{selectedJob.type}</span>
                      </div>
                    </div>

                    <div className="detail-section">
                      <h3>Full Job Description</h3>
                      <p>
                        We are looking for a motivated {selectedJob.title} to join our growing team.
                        In this role, you will be responsible for building high-quality web applications
                        and providing excellent user experiences.
                      </p>
                      <ul className="short-desc-list">
                        {(selectedJob.shortDesc || []).map((desc, i) => (
                          <li key={i}>{desc}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="empty-preview">
                <div className="empty-icon">Select a job to view details</div>
              </div>
            )}
          </div>
        </div>
      </div>

      <ResumeModal
        isOpen={showResumeModal}
        onClose={() => setShowResumeModal(false)}
        user={user}
        job={selectedJob}
      />

      <style>{`
        .search-preview-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 16px;
        }
        .generate-btn {
          background: linear-gradient(135deg, var(--primary) 0%, #1e40af 100%) !important;
          border: none !important;
          color: white !important;
          gap: 8px;
        }
        .btn-secondary {
          gap: 8px;
        }
        .applied-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #16a34a;
          font-weight: 600;
          background: #f0fdf4;
          padding: 8px 16px;
          border-radius: 8px;
          border: 1px solid #bbf7d0;
        }
        .short-desc-list {
          padding-left: 20px;
          margin-top: 10px;
        }
        .short-desc-list li {
          margin-bottom: 5px;
          color: var(--text-light);
        }
      `}</style>
    </div>
  );
};

export default SearchResults;
