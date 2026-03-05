import { useState, useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import { adminAPI } from '../utils/api';
import { Loader2, FileText, Trash2, Edit, Plus } from 'lucide-react';
import { toast } from 'react-hot-toast';

const AdminBlogs = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [currentBlog, setCurrentBlog] = useState({ title: '', content: '', tags: '' });

    const fetchBlogs = async () => {
        setLoading(true);
        try {
            const response = await adminAPI.getBlogs();
            setBlogs(response.data);
        } catch (err) {
            console.error('Failed to fetch blogs:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this blog?')) return;
        try {
            await adminAPI.deleteBlog(id);
            setBlogs(blogs.filter(b => b._id !== id));
        } catch (err) {
            console.error('Failed to delete blog:', err);
        }
    };

    const handleSave = async () => {
        if (!currentBlog.title || !currentBlog.content) {
            toast.error("Title and Content are required.");
            return;
        }

        const payload = {
            ...currentBlog,
            tags: typeof currentBlog.tags === 'string' ? currentBlog.tags.split(',').map(t => t.trim()) : currentBlog.tags
        };

        try {
            if (currentBlog._id) {
                await adminAPI.updateBlog(currentBlog._id, payload);
            } else {
                await adminAPI.createBlog(payload);
            }
            setIsEditing(false);
            setCurrentBlog({ title: '', content: '', tags: '' });
            fetchBlogs();
        } catch (err) {
            console.error('Failed to save blog:', err);
        }
    };

    return (
        <div className="dashboard-layout">
            <AdminSidebar />
            <main className="dashboard-main">
                <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
                    <header style={{ paddingBottom: '1.5rem', marginBottom: '3rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                        <div>
                            <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <FileText size={32} color="var(--primary)" /> Blogs Management
                            </h1>
                            <p className="text-light" style={{ marginTop: '0.5rem' }}>Create and manage content for your platform.</p>
                        </div>
                        {!isEditing && (
                            <button onClick={() => { setIsEditing(true); setCurrentBlog({ title: '', content: '', tags: '' }); }} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Plus size={16} /> New Post
                            </button>
                        )}
                    </header>

                    {isEditing ? (
                        <div className="section-card" style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>{currentBlog._id ? 'Edit' : 'Create'} Blog Post</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <input
                                    placeholder="Blog Title"
                                    value={currentBlog.title}
                                    onChange={e => setCurrentBlog({ ...currentBlog, title: e.target.value })}
                                />
                                <input
                                    placeholder="Tags (comma separated)"
                                    value={Array.isArray(currentBlog.tags) ? currentBlog.tags.join(', ') : currentBlog.tags}
                                    onChange={e => setCurrentBlog({ ...currentBlog, tags: e.target.value })}
                                />
                                <textarea
                                    placeholder="Write your content here... (HTML or Markdown, currently plain text)"
                                    rows={10}
                                    value={currentBlog.content}
                                    onChange={e => setCurrentBlog({ ...currentBlog, content: e.target.value })}
                                />
                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                                    <button onClick={() => setIsEditing(false)} className="btn btn-secondary">Cancel</button>
                                    <button onClick={handleSave} className="btn btn-primary">Save Post</button>
                                </div>
                            </div>
                        </div>
                    ) : loading ? (
                        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}><Loader2 className="animate-spin" style={{ color: 'var(--primary)' }} size={40} /></div>
                    ) : (
                        <div style={{ display: 'grid', gap: '1.5rem' }}>
                            {blogs.length === 0 ? (
                                <p className="text-light" style={{ textAlign: 'center', padding: '2rem 0' }}>No blogs published yet.</p>
                            ) : (
                                blogs.map((blog) => (
                                    <div key={blog._id} className="section-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '1.5rem', transition: 'border-color 0.3s' }}>
                                        <div style={{ flex: 1, paddingRight: '2rem' }}>
                                            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{blog.title}</h3>
                                            <p className="text-light" style={{ fontSize: '0.875rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                                                {new Date(blog.createdAt).toLocaleDateString()}
                                                {blog.tags && blog.tags.length > 0 && ` • ${blog.tags.join(', ')}`}
                                            </p>
                                            <p style={{ color: '#d1d5db', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                                {blog.content}
                                            </p>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: '120px' }}>
                                            <button onClick={() => { setIsEditing(true); setCurrentBlog(blog); }} className="btn btn-sm btn-secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%' }}>
                                                <Edit size={16} /> Edit
                                            </button>
                                            <button onClick={() => handleDelete(blog._id)} className="btn btn-sm btn-danger" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%', backgroundColor: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}>
                                                <Trash2 size={16} /> Delete
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default AdminBlogs;
