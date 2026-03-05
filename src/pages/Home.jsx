import { Search, MapPin, Rocket, Target, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/search?q=${keyword}&l=${location}`);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <form className="search-bar" onSubmit={handleSearch}>
              {/* Search inputs */}
              <div className="search-field job-field">
                <Search size={20} className="field-icon" />
                <input
                  type="text"
                  placeholder="Job title, keywords, or company"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
              </div>
              <div className="field-divider"></div>
              <div className="search-field loc-field">
                <MapPin size={20} className="field-icon" />
                <input
                  type="text"
                  placeholder="City, state"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary search-btn">
                Search Jobs
              </button>
            </form>

            <h1>NextGen AI Resume Analyser</h1>
            <p className="hero-subtitle">
              Bridge the gap between talent and opportunity using intelligent extraction and matching logic.
            </p>

            <div className="hero-actions">
              <button className="btn btn-primary get-started-btn" onClick={() => navigate('/register')}>
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <div className="container">
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <Rocket size={40} color="var(--primary)" />
              </div>
              <h3>AI Resume Upload</h3>
              <p>Upload PDF resumes which are automatically parsed using NLP to extract key skills and information.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <Target size={40} color="var(--primary)" />
              </div>
              <h3>Smart Matching</h3>
              <p>Intelligent matching logic that aligns your unique skills with the perfect job requirements.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <Smartphone size={40} color="var(--primary)" />
              </div>
              <h3>Vacancy Management</h3>
              <p>Streamlined tools for companies to create, update, and manage job listings with ease.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
