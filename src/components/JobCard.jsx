import { MapPin, DollarSign, Clock, Heart, Star } from 'lucide-react';

const JobCard = ({ job, isSelected, onClick }) => {
  return (
    <div
      className={`job-card ${isSelected ? 'selected' : ''}`}
      onClick={() => onClick(job)}
    >
      <div className="job-card-header">
        <h3 className="job-title">{job.title}</h3>
        <button className="save-btn" onClick={(e) => { e.stopPropagation(); }}>
          <Heart size={20} />
        </button>
      </div>

      <div className="company-info">
        <span className="company-name">{job.company}</span>
        {job.rating && (
          <div className="rating">
            <Star size={14} fill="currentColor" stroke="none" className="star-icon" />
            <span>{job.rating}</span>
          </div>
        )}
      </div>

      <div className="job-meta">
        <div className="meta-item">
          <MapPin size={16} />
          <span>{job.location}</span>
        </div>
        {job.salary && (
          <div className="meta-item salary-tag">
            <DollarSign size={16} />
            <span>{job.salary}</span>
          </div>
        )}
      </div>

      <div className="job-tags">
        <span className="tag">{job.type}</span>
      </div>

      <div className="job-description">
        <ul>
          {(job.shortDesc || job.requirements || []).slice(0, 3).map((desc, i) => (
            <li key={i}>{desc}</li>
          ))}
          {(!job.shortDesc && (!job.requirements || job.requirements.length === 0) && job.description) && (
            <li>{job.description.substring(0, 100)}...</li>
          )}
        </ul>
      </div>

      <div className="job-card-footer">
        <span className="posted-date">
          <Clock size={14} />
          {job.posted ? `Posted ${job.posted}` : `Posted ${new Date(job.createdAt).toLocaleDateString()}`}
        </span>
      </div>
    </div>
  );
};

export default JobCard;
