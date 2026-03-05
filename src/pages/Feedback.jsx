import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { MessageSquare, Send, Loader2, RefreshCw, Trash2, Edit3, X, Check } from 'lucide-react';
import { feedbackAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const Feedback = () => {
    const { user } = useAuth();
    const [message, setMessage] = useState('');
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [feedbacks, setFeedbacks] = useState([]);

    // UI states
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    // Edit states
    const [editingId, setEditingId] = useState(null);
    const [editMessage, setEditMessage] = useState('');
    const [editImage, setEditImage] = useState(null);
    const [editImagePreview, setEditImagePreview] = useState(null);
    const [editImageRemoved, setEditImageRemoved] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);

    // Delete states
    const [deletingId, setDeletingId] = useState(null);

    const fetchFeedbacks = async () => {
        try {
            setLoading(true);
            const response = await feedbackAPI.getUserFeedback();
            setFeedbacks(response.data);
        } catch (err) {
            console.error('Failed to fetch feedbacks', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFeedbacks();
    }, []);

    const resetMessages = () => {
        setSuccessMsg('');
        setErrorMsg('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        resetMessages();
        setSubmitting(true);

        try {
            const submitName = user?.name || user?.user?.name || 'Anonymous';
            const submitEmail = user?.email || user?.user?.email || 'Anonymous';

            const formData = new FormData();
            formData.append('name', submitName);
            formData.append('email', submitEmail);
            formData.append('message', message);
            if (image) {
                formData.append('image', image);
            }

            await feedbackAPI.submitFeedback(formData);
            setSuccessMsg('Feedback submitted successfully!');
            setMessage('');
            setImage(null);
            setImagePreview(null);
            fetchFeedbacks();
        } catch (err) {
            setErrorMsg(err.response?.data?.message || 'Failed to submit feedback');
        } finally {
            setSubmitting(false);
            setTimeout(resetMessages, 3000);
        }
    };

    const handleEditStart = (feedback) => {
        setEditingId(feedback._id);
        setEditMessage(feedback.message);
        setEditImage(null);
        setEditImagePreview(feedback.imageUrl ? `http://localhost:5001${feedback.imageUrl}` : null);
        setEditImageRemoved(false);
    };

    const handleEditCancel = () => {
        setEditingId(null);
        setEditMessage('');
        setEditImage(null);
        setEditImagePreview(null);
        setEditImageRemoved(false);
    };

    const handleEditSave = async (id) => {
        if (!editMessage.trim()) return;

        resetMessages();
        setIsUpdating(true);

        try {
            const formData = new FormData();
            formData.append('message', editMessage);

            if (editImageRemoved) {
                formData.append('imageRemoved', 'true');
            } else if (editImage) {
                formData.append('image', editImage);
            }

            await feedbackAPI.updateFeedback(id, formData);
            setSuccessMsg('Feedback updated successfully!');
            setEditingId(null);
            fetchFeedbacks();
        } catch (err) {
            setErrorMsg(err.response?.data?.message || 'Failed to update feedback');
        } finally {
            setIsUpdating(false);
            setTimeout(resetMessages, 3000);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this feedback?')) return;

        resetMessages();
        setDeletingId(id);

        try {
            await feedbackAPI.deleteFeedback(id);
            setSuccessMsg('Feedback deleted successfully!');
            fetchFeedbacks();
        } catch (err) {
            setErrorMsg(err.response?.data?.message || 'Failed to delete feedback');
        } finally {
            setDeletingId(null);
            setTimeout(resetMessages, 3000);
        }
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <div className="container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1.5rem' }}>

                    <header style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--primary-light, #e0f2fe)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
                            <MessageSquare size={36} color="var(--primary)" />
                        </div>
                        <h1 style={{ fontSize: '2.25rem', fontWeight: '700', color: 'var(--text-dark, #1a1a1a)', marginBottom: '0.5rem' }}>
                            We Value Your Voice
                        </h1>
                        <p style={{ color: 'var(--text-light, #666)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
                            Share your thoughts, report issues, or suggest new features. Your feedback helps us build a better experience for everyone.
                        </p>
                    </header>

                    {/* Global Alerts */}
                    {successMsg && (
                        <div style={{ padding: '1rem 1.5rem', backgroundColor: '#ecfdf5', borderLeft: '4px solid #10b981', color: '#065f46', borderRadius: '8px', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                            <Check size={20} /> <span style={{ fontWeight: '500' }}>{successMsg}</span>
                        </div>
                    )}
                    {errorMsg && (
                        <div style={{ padding: '1rem 1.5rem', backgroundColor: '#fef2f2', borderLeft: '4px solid #ef4444', color: '#991b1b', borderRadius: '8px', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                            <X size={20} /> <span style={{ fontWeight: '500' }}>{errorMsg}</span>
                        </div>
                    )}

                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '2.5rem' }}>

                        {/* Compose Card */}
                        <section style={{ backgroundColor: 'var(--bg-card, #ffffff)', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.05)' }}>
                            <div style={{ padding: '1.5rem 2rem', backgroundColor: 'var(--primary)', color: 'white', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                <h2 style={{ fontSize: '1.25rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.75rem', margin: 0 }}>
                                    <Send size={22} /> Compose Feedback
                                </h2>
                            </div>

                            <form onSubmit={handleSubmit} style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-dark, #333)', fontSize: '0.9rem' }}>Your Message</label>
                                    <textarea
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        required
                                        rows="4"
                                        placeholder="Please be descriptive so we can best address your thoughts..."
                                        style={{ width: '100%', padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '8px', resize: 'vertical', transition: 'all 0.2s', outline: 'none', fontFamily: 'inherit', backgroundColor: '#f8fafc' }}
                                        onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                                        onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-dark, #333)', fontSize: '0.9rem' }}>Attach a Screenshot (Optional)</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                setImage(file);
                                                setImagePreview(URL.createObjectURL(file));
                                            } else {
                                                setImage(null);
                                                setImagePreview(null);
                                            }
                                        }}
                                        style={{
                                            marginBottom: '0.5rem',
                                            padding: '0.5rem',
                                            border: '1px solid #e2e8f0',
                                            borderRadius: '8px',
                                            width: '100%'
                                        }}
                                    />
                                    {imagePreview && (
                                        <div style={{ marginTop: '0.5rem', position: 'relative', display: 'inline-block' }}>
                                            <img src={imagePreview} alt="Preview" style={{ maxWidth: '200px', maxHeight: '150px', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                                            <button
                                                type="button"
                                                onClick={() => { setImage(null); setImagePreview(null); document.querySelector('input[type="file"]').value = ''; }}
                                                style={{ position: 'absolute', top: '-10px', right: '-10px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '50%', width: '24px', height: '24px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                            >
                                                <X size={14} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '0.5rem' }}>
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: '0.5rem',
                                            padding: '0.75rem 2rem', border: 'none', borderRadius: '8px',
                                            cursor: submitting ? 'not-allowed' : 'pointer',
                                            backgroundColor: 'var(--primary)', color: 'white',
                                            fontWeight: '600', fontSize: '1rem',
                                            boxShadow: '0 4px 6px rgba(0, 119, 255, 0.2)',
                                            transition: 'transform 0.1s, box-shadow 0.1s'
                                        }}
                                        onMouseOver={(e) => !submitting && (e.target.style.transform = 'translateY(-1px)')}
                                        onMouseOut={(e) => !submitting && (e.target.style.transform = 'none')}
                                    >
                                        {submitting ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                                        Submit Feedback
                                    </button>
                                </div>
                            </form>
                        </section>

                        {/* History Card */}
                        <section style={{ backgroundColor: 'var(--bg-card, #ffffff)', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', padding: '2rem', border: '1px solid rgba(0,0,0,0.05)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '2px solid #f1f5f9', paddingBottom: '1rem' }}>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-dark, #1a1a1a)', margin: 0 }}>
                                    Feedback History
                                </h2>
                                <button
                                    onClick={fetchFeedbacks}
                                    style={{
                                        background: '#f8fafc', border: '1px solid #e2e8f0',
                                        padding: '0.5rem', borderRadius: '8px',
                                        cursor: 'pointer', color: 'var(--primary)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        transition: 'background-color 0.2s'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f1f5f9'}
                                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
                                    title="Refresh History"
                                >
                                    <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                                </button>
                            </div>

                            {loading && feedbacks.length === 0 ? (
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '4rem 0', color: 'var(--text-light, #94a3b8)' }}>
                                    <Loader2 className="animate-spin" size={40} style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
                                    <p>Loading your history...</p>
                                </div>
                            ) : feedbacks.length > 0 ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    {feedbacks.map((fb) => (
                                        <div key={fb._id} style={{
                                            borderRadius: '12px',
                                            backgroundColor: '#ffffff',
                                            border: '1px solid #e2e8f0',
                                            boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                                            overflow: 'hidden',
                                            transition: 'transform 0.2s',
                                        }}>
                                            {/* Status Header */}
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem', backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                    <span style={{
                                                        padding: '0.25rem 0.75rem',
                                                        borderRadius: '9999px',
                                                        fontSize: '0.75rem',
                                                        fontWeight: '600',
                                                        letterSpacing: '0.05em',
                                                        textTransform: 'uppercase',
                                                        backgroundColor: fb.status === 'replied' ? '#dcfce7' : '#fef3c7',
                                                        color: fb.status === 'replied' ? '#166534' : '#92400e'
                                                    }}>
                                                        {fb.status === 'replied' ? 'Resolved' : 'Pending'}
                                                    </span>
                                                    <span style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: '500' }}>
                                                        {new Date(fb.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                                                    </span>
                                                </div>

                                                {/* Action Buttons (Only if pending) */}
                                                {fb.status === 'pending' && (
                                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                        {editingId !== fb._id && (
                                                            <button
                                                                onClick={() => handleEditStart(fb)}
                                                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', padding: '0.25rem' }}
                                                                title="Edit Message"
                                                            >
                                                                <Edit3 size={18} />
                                                            </button>
                                                        )}
                                                        <button
                                                            onClick={() => handleDelete(fb._id)}
                                                            disabled={deletingId === fb._id}
                                                            style={{ background: 'none', border: 'none', cursor: deletingId === fb._id ? 'not-allowed' : 'pointer', color: '#ef4444', padding: '0.25rem', opacity: deletingId === fb._id ? 0.5 : 1 }}
                                                            title="Delete Message"
                                                        >
                                                            {deletingId === fb._id ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                                                        </button>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Content Body */}
                                            <div style={{ padding: '1.5rem' }}>
                                                {editingId === fb._id ? (
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                                        <textarea
                                                            value={editMessage}
                                                            onChange={(e) => setEditMessage(e.target.value)}
                                                            rows="3"
                                                            style={{ width: '100%', padding: '0.75rem', border: '2px solid var(--primary)', borderRadius: '8px', resize: 'vertical', outline: 'none' }}
                                                            autoFocus
                                                        />
                                                        <div>
                                                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-dark, #333)', fontSize: '0.9rem' }}>Update Screenshot (Optional)</label>
                                                            <input
                                                                type="file"
                                                                accept="image/*"
                                                                onChange={(e) => {
                                                                    const file = e.target.files[0];
                                                                    if (file) {
                                                                        setEditImage(file);
                                                                        setEditImagePreview(URL.createObjectURL(file));
                                                                        setEditImageRemoved(false);
                                                                    }
                                                                }}
                                                                style={{
                                                                    marginBottom: '0.5rem',
                                                                    padding: '0.5rem',
                                                                    border: '1px solid #e2e8f0',
                                                                    borderRadius: '8px',
                                                                    width: '100%'
                                                                }}
                                                            />
                                                            {editImagePreview && (
                                                                <div style={{ marginTop: '0.5rem', position: 'relative', display: 'inline-block' }}>
                                                                    <img src={editImagePreview} alt="Preview" style={{ maxWidth: '200px', maxHeight: '150px', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setEditImage(null);
                                                                            setEditImagePreview(null);
                                                                            setEditImageRemoved(true);
                                                                        }}
                                                                        style={{ position: 'absolute', top: '-10px', right: '-10px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '50%', width: '24px', height: '24px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                                                    >
                                                                        <X size={14} />
                                                                    </button>
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                                                            <button
                                                                onClick={handleEditCancel}
                                                                style={{ padding: '0.5rem 1rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}
                                                            >
                                                                Cancel
                                                            </button>
                                                            <button
                                                                onClick={() => handleEditSave(fb._id)}
                                                                disabled={isUpdating}
                                                                style={{ padding: '0.5rem 1rem', background: 'var(--primary)', border: 'none', color: 'white', borderRadius: '6px', cursor: 'pointer', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                                                            >
                                                                {isUpdating ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />} Save
                                                            </button>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div>
                                                        <p style={{ margin: 0, color: '#334155', fontSize: '1rem', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
                                                            {fb.message}
                                                        </p>
                                                        {fb.imageUrl && (
                                                            <div style={{ marginTop: '1rem' }}>
                                                                <img
                                                                    src={`http://localhost:5001${fb.imageUrl}`}
                                                                    alt="Feedback attachment"
                                                                    style={{ maxWidth: '100%', maxHeight: '300px', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                                                                />
                                                            </div>
                                                        )}
                                                    </div>
                                                )}

                                                {/* Admin Reply Section */}
                                                {fb.reply && (
                                                    <div style={{
                                                        marginTop: '1.5rem',
                                                        padding: '1.25rem',
                                                        backgroundColor: 'var(--primary-light, #f0f9ff)',
                                                        borderRadius: '8px',
                                                        borderLeft: '4px solid var(--primary)'
                                                    }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary)', fontWeight: '700' }}>
                                                            <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem' }}>
                                                                A
                                                            </div>
                                                            Admin Response
                                                        </div>
                                                        <p style={{ margin: 0, color: '#1e293b', lineHeight: '1.6' }}>{fb.reply}</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div style={{ textAlign: 'center', padding: '4rem 2rem', backgroundColor: '#f8fafc', borderRadius: '12px', border: '2px dashed #e2e8f0' }}>
                                    <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'white', padding: '1rem', borderRadius: '50%', marginBottom: '1rem', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                                        <MessageSquare size={32} color="#94a3b8" />
                                    </div>
                                    <h3 style={{ fontSize: '1.25rem', color: '#334155', marginBottom: '0.5rem' }}>No Feedback Yet</h3>
                                    <p style={{ color: '#64748b', margin: 0, maxWidth: '300px', marginLeft: 'auto', marginRight: 'auto' }}>
                                        You haven't submitted any feedback history. Use the form above to share your thoughts with us.
                                    </p>
                                </div>
                            )}
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Feedback;
