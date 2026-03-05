import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const currentUser = user?.user || user;
    const userRole = currentUser?.role;

    const handleLogout = () => {
        logout();
        setIsMenuOpen(false);
        navigate('/');
    };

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
                            {currentUser && (
                                <>
                                    {userRole === 'admin' ? (
                                        <li><Link to="/admin/dashboard">Dashboard</Link></li>
                                    ) : userRole === 'employer' ? (
                                        <>
                                            <li><Link to="/employer-dashboard">Dashboard</Link></li>
                                            <li><Link to="/post-job">Post Job</Link></li>
                                        </>
                                    ) : (
                                        <>
                                            <li><Link to="/dashboard">Dashboard</Link></li>
                                            <li><Link to="/profile-builder">Build Resume</Link></li>
                                        </>
                                    )}
                                </>
                            )}
                        </ul>
                    </nav>
                </div>

                <div className="flex items-center gap-4">
                    <div className="actions-desktop flex items-center gap-6">
                        {currentUser ? (
                            <>
                                <span className="font-medium text-sm text-[var(--secondary)]">Hi, {currentUser.name}</span>
                                <button onClick={handleLogout} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Log Out</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-text">Sign In</Link>
                                <div className="nav-divider"></div>
                                <Link to="/register" className="btn btn-primary">Join Now</Link>
                            </>
                        )}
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
                        {currentUser && (
                            <>
                                {userRole === 'admin' ? (
                                    <li><Link to="/admin/dashboard" onClick={() => setIsMenuOpen(false)}>Dashboard</Link></li>
                                ) : userRole === 'employer' ? (
                                    <>
                                        <li><Link to="/employer-dashboard" onClick={() => setIsMenuOpen(false)}>Dashboard</Link></li>
                                        <li><Link to="/post-job" onClick={() => setIsMenuOpen(false)}>Post Job</Link></li>
                                    </>
                                ) : (
                                    <>
                                        <li><Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>Dashboard</Link></li>
                                        <li><Link to="/profile-builder" onClick={() => setIsMenuOpen(false)}>Build Resume</Link></li>
                                    </>
                                )}
                            </>
                        )}
                        <li className="mobile-divider"></li>
                        {currentUser ? (
                            <li><button onClick={handleLogout} className="text-left w-full text-red-500 font-medium">Log Out</button></li>
                        ) : (
                            <>
                                <li><Link to="/login" onClick={() => setIsMenuOpen(false)}>Sign In</Link></li>
                                <li><Link to="/register" onClick={() => setIsMenuOpen(false)}>Join Now</Link></li>
                            </>
                        )}
                    </ul>
                </div>
            )}
        </header>
    );
};

export default Navbar;
