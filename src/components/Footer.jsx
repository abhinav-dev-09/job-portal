import { Link } from 'react-router-dom';
import { Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>About</h4>
            <ul>
              <li><Link to="/about">About NextGen AI</Link></li>
              <li><Link to="/press">Press</Link></li>
              <li><Link to="/career-advice">Career Advice</Link></li>
              <li><Link to="/browse-jobs">Browse Jobs</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Help Center</h4>
            <ul>
              <li><Link to="/help">Help Center</Link></li>
              <li><Link to="/guidelines">Job Seeker Guidelines</Link></li>
              <li><Link to="/privacy">Privacy Center</Link></li>
              <li><Link to="/security">Security</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Work at NextGen AI</h4>
            <ul>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/engineering">Engineering</Link></li>
              <li><Link to="/transparency">Transparency in Coverage</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li><Link to="/terms">Terms</Link></li>
              <li><Link to="/cookies">Cookies</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/accessibility">Accessibility</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="country-selector">
            <Globe size={18} />
            <span>India</span>
          </div>
          <p className="copyright">© 2026 NextGen AI - All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
