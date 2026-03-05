import { Link } from 'react-router-dom';
import { Search, Menu, X, User, Briefcase } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-inner flex items-center justify-between w-full px-8">
        <div className="flex items-center gap-12">
          <Link to="/" className="logo">
            NextGen<span>AI</span>
          </Link>

          <nav className="nav-desktop">
            <ul className="flex gap-8">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/company-reviews">Company Reviews</Link></li>
              <li><Link to="/dashboard/profile">Profile</Link></li>
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="actions-desktop flex items-center gap-6">
            <Link to="/login" className="btn btn-text">Sign In</Link>
            <div className="divider"></div>
            <Link to="/employer" className="btn btn-text">Post Job</Link>
          </div>

          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <ul className="mobile-nav-list">
            <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
            <li><Link to="/company-reviews" onClick={() => setIsMenuOpen(false)}>Company Reviews</Link></li>
            <li><Link to="/dashboard/profile" onClick={() => setIsMenuOpen(false)}>Profile</Link></li>
            <li className="mobile-divider"></li>
            <li><Link to="/login" onClick={() => setIsMenuOpen(false)}>Sign In</Link></li>
            <li><Link to="/employer" onClick={() => setIsMenuOpen(false)}>Post Job</Link></li>
          </ul>
        </div>
      )}

    </header>
  );
};

export default Header;
