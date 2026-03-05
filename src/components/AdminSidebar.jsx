import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Building, MessageSquare, FileText, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminSidebar = () => {
    const { logout, user } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin' },
        { name: 'Seekers', icon: <Users size={20} />, path: '/admin/users' },
        { name: 'Companies', icon: <Building size={20} />, path: '/admin/companies' },
        { name: 'Feedback', icon: <MessageSquare size={20} />, path: '/admin/feedback' },
        { name: 'Blogs', icon: <FileText size={20} />, path: '/admin/blogs' },
    ];

    return (
        <aside className="dashboard-sidebar">
            <div className="sidebar-logo">
                <Sparkles size={20} className="sidebar-logo-icon" />
                <span>NextGen<strong>AI</strong></span>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`sidebar-item ${(location.pathname === item.path || (location.pathname === '/admin/dashboard' && item.path === '/admin')) ? 'active' : ''}`}
                    >
                        {item.icon}
                        <span>{item.name}</span>
                    </Link>
                ))}
            </nav>

            <div className="sidebar-footer">
                {user && (
                    <div className="sidebar-user">
                        <div className="sidebar-user-avatar">
                            {user.name?.[0]?.toUpperCase() || 'A'}
                        </div>
                        <div className="sidebar-user-info">
                            <p className="sidebar-user-name">{user.name || 'Admin'}</p>
                            <p className="sidebar-user-role">{user.role || 'Administrator'}</p>
                        </div>
                    </div>
                )}
                <button className="sidebar-item sidebar-logout" onClick={handleLogout}>
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default AdminSidebar;
