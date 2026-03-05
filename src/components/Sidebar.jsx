import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    User,
    Settings,
    LogOut,
    FileEdit,
    FileText,
    Briefcase,
    Sparkles,
    Search,
    Users,
    MessageSquare,
    Wand2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { chatAPI } from '../utils/api';

const Sidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout, user } = useAuth();
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        const fetchUnreadCount = async () => {
            if (!user) return;
            try {
                const res = await chatAPI.getUnreadCount();
                setUnreadCount(res.data.unreadCount || 0);
            } catch (error) {
                console.error('Failed to fetch unread count:', error);
            }
        };
        fetchUnreadCount();

        // Polling for updates every 15 seconds to keep it fresh
        const intervalId = setInterval(fetchUnreadCount, 15000);
        return () => clearInterval(intervalId);
    }, [user]);

    const userRole = user?.role || user?.user?.role;
    const menuItems = userRole === 'admin' ? [
        { name: 'Admin Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin-dashboard' },
        { name: 'Manage Users', icon: <User size={20} />, path: '/manage-users' },
        { name: 'Manage Jobs', icon: <Briefcase size={20} />, path: '/manage-jobs' },
        { name: 'System Settings', icon: <Settings size={20} />, path: '/settings' },
    ] : userRole === 'employer' ? [
        { name: 'Employer Dashboard', icon: <LayoutDashboard size={20} />, path: '/employer-dashboard' },
        { name: 'Manage Jobs', icon: <Briefcase size={20} />, path: '/manage-jobs' },
        { name: 'Company Profile', icon: <User size={20} />, path: '/employer-profile' },
        { name: 'View Applicants', icon: <Users size={20} />, path: '/applicants' },
        { name: 'Messages', icon: <MessageSquare size={20} />, path: '/chat' },
    ] : [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
        { name: 'Job Board', icon: <Briefcase size={20} />, path: '/job-board' },
        { name: 'Profile', icon: <User size={20} />, path: '/profile-builder' },
        { name: 'Job Input', icon: <Search size={20} />, path: '/job-input' },
        { name: 'BG Remover', icon: <Wand2 size={20} />, path: '/remove-bg' },
        { name: 'Messages', icon: <MessageSquare size={20} />, path: '/chat' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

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
                        className={`sidebar-item ${location.pathname === item.path ? 'active' : ''}`}
                    >
                        {item.icon}
                        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                            {item.name}
                            {item.name === 'Messages' && unreadCount > 0 && (
                                <span style={{
                                    backgroundColor: '#ef4444',
                                    color: 'white',
                                    borderRadius: '50%',
                                    padding: '2px 6px',
                                    fontSize: '0.75rem',
                                    fontWeight: 'bold',
                                    marginLeft: 'auto'
                                }}>
                                    {unreadCount}
                                </span>
                            )}
                        </span>
                    </Link>
                ))}
            </nav>

            <div className="sidebar-footer">
                {user && (
                    <div className="sidebar-user">
                        <div className="sidebar-user-avatar">
                            {user.user?.name?.[0]?.toUpperCase() || user.name?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <div className="sidebar-user-info">
                            <p className="sidebar-user-name">{user.user?.name || user.name || 'User'}</p>
                            <p className="sidebar-user-role">{user.user?.role || user.role || 'Member'}</p>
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

export default Sidebar;
