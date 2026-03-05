import { useState, useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import { adminAPI } from '../utils/api';
import { Loader2, Trash2 } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const location = useLocation();

    // Determine if we are on the companies view or seekers view
    const isCompanies = location.pathname.includes('companies');
    const title = isCompanies ? 'Companies' : 'Seekers';

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = isCompanies ? await adminAPI.getCompanies() : await adminAPI.getUsers();
            setUsers(response.data);
        } catch (err) {
            console.error(`Failed to fetch ${title}:`, err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [isCompanies]);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this account?')) return;
        try {
            await adminAPI.deleteUser(id);
            setUsers(users.filter(u => u._id !== id));
        } catch (err) {
            console.error('Failed to delete:', err);
        }
    };

    return (
        <div className="dashboard-layout">
            <AdminSidebar />
            <main className="dashboard-main">
                <div className="container">
                    <header style={{ paddingBottom: '1.5rem', marginBottom: '3rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>Manage {title}</h1>
                        <p className="text-light" style={{ marginTop: '0.5rem' }}>View and manage all registered {title.toLowerCase()}.</p>
                    </header>

                    {loading ? (
                        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}><Loader2 className="animate-spin" style={{ color: 'var(--primary)' }} size={40} /></div>
                    ) : (
                        <div className="section-card">
                            {users.length === 0 ? (
                                <p className="text-light" style={{ textAlign: 'center', padding: '2rem 0' }}>No {title.toLowerCase()} found.</p>
                            ) : (
                                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                                            <th style={{ padding: '0.75rem 1rem' }}>Name</th>
                                            <th style={{ padding: '0.75rem 1rem' }}>Email</th>
                                            <th style={{ padding: '0.75rem 1rem' }}>Joined On</th>
                                            <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.map((user) => (
                                            <tr key={user._id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)', transition: 'background-color 0.2s', cursor: 'pointer' }} onMouseOver={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                                                <td style={{ padding: '1rem', fontWeight: '500' }}>{user.name}</td>
                                                <td className="text-light" style={{ padding: '1rem' }}>{user.email}</td>
                                                <td className="text-light" style={{ padding: '1rem', fontSize: '0.875rem' }}>{new Date(user.createdAt).toLocaleDateString()}</td>
                                                <td style={{ padding: '1rem', textAlign: 'right' }}>
                                                    <button onClick={() => handleDelete(user._id)} className="btn btn-sm" style={{ backgroundColor: 'rgba(239, 68, 68, 0.2)', color: '#ef4444', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginLeft: 'auto' }}>
                                                        <Trash2 size={16} /> Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default AdminUsers;
