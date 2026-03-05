import React, { useState, useEffect } from 'react';
import { MessageSquare, Send, Loader2, RefreshCw, Trash2, Edit3, X, Check, History, Edit } from 'lucide-react';
import { feedbackAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const FeedbackModal = ({ isOpen, onClose }) => {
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

    // Active Tab
    const [activeTab, setActiveTab] = useState('compose'); // 'compose' or 'history'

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
        if (isOpen) {
            fetchFeedbacks();
            setActiveTab('compose');
            resetMessages();
            setMessage('');
            setImage(null);
            setImagePreview(null);
        }
    }, [isOpen]);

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
            // Automatically switch to history soon after sending
            setTimeout(() => {
                setActiveTab('history');
                setSuccessMsg('');
            }, 2000);
        } catch (err) {
            setErrorMsg(err.response?.data?.message || 'Failed to submit feedback');
        } finally {
            setSubmitting(false);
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

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(4px)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
        }}>
            <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                width: '100%',
                maxWidth: '650px',
                maxHeight: '90vh',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
                overflow: 'hidden'
            }}>
                {/* Header */}
                <div style={{
                    padding: '1.5rem',
                    backgroundColor: 'var(--primary)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.75rem', margin: 0 }}>
                        <MessageSquare size={24} /> Feedback
                    </h2>
                    <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', padding: '0.25rem' }}>
                        <X size={24} />
                    </button>
                </div>

                {/* Tabs */}
                <div style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
                    <button
                        onClick={() => setActiveTab('compose')}
                        style={{
                            flex: 1, padding: '1rem', border: 'none', backgroundColor: 'transparent', cursor: 'pointer',
                            fontWeight: '600', color: activeTab === 'compose' ? 'var(--primary)' : '#64748b',
                            borderBottom: activeTab === 'compose' ? '3px solid var(--primary)' : '3px solid transparent',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                            transition: 'all 0.2s'
                        }}
                    >
                        <Edit size={18} /> Compose
                    </button>
                    <button
                        onClick={() => setActiveTab('history')}
                        style={{
                            flex: 1, padding: '1rem', border: 'none', backgroundColor: 'transparent', cursor: 'pointer',
                            fontWeight: '600', color: activeTab === 'history' ? 'var(--primary)' : '#64748b',
                            borderBottom: activeTab === 'history' ? '3px solid var(--primary)' : '3px solid transparent',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                            transition: 'all 0.2s'
                        }}
                    >
                        <History size={18} /> History
                    </button>
                </div>

                {/* Body Content */}
                <div style={{ padding: '1.5rem', overflowY: 'auto', flex: 1 }}>
                    {/* Alerts */}
                    {successMsg && (
                        <div style={{ padding: '1rem', backgroundColor: '#ecfdf5', borderLeft: '4px solid #10b981', color: '#065f46', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Check size={20} /> <span style={{ fontWeight: '500' }}>{successMsg}</span>
                        </div>
                    )}
                    {errorMsg && (
                        <div style={{ padding: '1rem', backgroundColor: '#fef2f2', borderLeft: '4px solid #ef4444', color: '#991b1b', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <X size={20} /> <span style={{ fontWeight: '500' }}>{errorMsg}</span>
                        </div>
                    )}

                    {/* Compose Tab */}
                    {activeTab === 'compose' && (
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#334155' }}>Your Message</label>
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    required
                                    rows="5"
                                    placeholder="Tell us what you think or report an issue..."
                                    style={{ width: '100%', padding: '1rem', border: '1px solid #cbd5e1', borderRadius: '8px', resize: 'vertical', outline: 'none', fontFamily: 'inherit' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#334155' }}>Attach Screenshot (Optional)</label>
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
                                    style={{ padding: '0.5rem', border: '1px solid #cbd5e1', borderRadius: '8px', width: '100%' }}
                                />
                                {imagePreview && (
                                    <div style={{ marginTop: '1rem', position: 'relative', display: 'inline-block' }}>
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
                            <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: '0.5rem',
                                        padding: '0.75rem 2rem', border: 'none', borderRadius: '8px',
                                        cursor: submitting ? 'not-allowed' : 'pointer',
                                        backgroundColor: 'var(--primary)', color: 'white',
                                        fontWeight: '600', fontSize: '1rem',
                                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
                                    }}
                                >
                                    {submitting ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                                    Submit
                                </button>
                            </div>
                        </form>
                    )}

                    {/* History Tab */}
                    {activeTab === 'history' && (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                                <button
                                    onClick={fetchFeedbacks}
                                    style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', padding: '0.5rem', borderRadius: '8px', cursor: 'pointer', color: 'var(--primary)', display: 'flex', alignItems: 'center' }}
                                >
                                    <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
                                </button>
                            </div>

                            {loading && feedbacks.length === 0 ? (
                                <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem 0' }}>
                                    <Loader2 className="animate-spin" size={40} color="var(--primary)" />
                                </div>
                            ) : feedbacks.length > 0 ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    {feedbacks.map((fb) => (
                                        <div key={fb._id} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem', backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                    <span style={{ padding: '0.25rem 0.5rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', backgroundColor: fb.status === 'replied' ? '#dcfce7' : '#fef3c7', color: fb.status === 'replied' ? '#166534' : '#92400e' }}>
                                                        {fb.status === 'replied' ? 'Resolved' : 'Pending'}
                                                    </span>
                                                    <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                                                        {new Date(fb.createdAt).toLocaleDateString()}
                                                    </span>
                                                </div>
                                                {fb.status === 'pending' && (
                                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                        {editingId !== fb._id && (
                                                            <button onClick={() => handleEditStart(fb)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                                                                <Edit3 size={16} />
                                                            </button>
                                                        )}
                                                        <button onClick={() => handleDelete(fb._id)} disabled={deletingId === fb._id} style={{ background: 'none', border: 'none', cursor: deletingId === fb._id ? 'not-allowed' : 'pointer', color: '#ef4444' }}>
                                                            {deletingId === fb._id ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                                                        </button>
                                                    </div>
                                                )}
                                            </div>

                                            <div style={{ padding: '1rem' }}>
                                                {editingId === fb._id ? (
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                                        <textarea
                                                            value={editMessage}
                                                            onChange={(e) => setEditMessage(e.target.value)}
                                                            rows="3"
                                                            style={{ width: '100%', padding: '0.75rem', border: '2px solid var(--primary)', borderRadius: '8px', outline: 'none' }}
                                                            autoFocus
                                                        />
                                                        <div>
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
                                                                style={{ padding: '0.5rem', border: '1px solid #cbd5e1', borderRadius: '8px', width: '100%', marginBottom: '0.5rem' }}
                                                            />
                                                            {editImagePreview && (
                                                                <div style={{ position: 'relative', display: 'inline-block' }}>
                                                                    <img src={editImagePreview} alt="Preview" style={{ maxWidth: '150px', maxHeight: '100px', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => { setEditImage(null); setEditImagePreview(null); setEditImageRemoved(true); }}
                                                                        style={{ position: 'absolute', top: '-10px', right: '-10px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '50%', width: '20px', height: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                                                    >
                                                                        <X size={12} />
                                                                    </button>
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                                            <button onClick={handleEditCancel} style={{ padding: '0.5rem 1rem', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
                                                            <button onClick={() => handleEditSave(fb._id)} disabled={isUpdating} style={{ padding: '0.5rem 1rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
                                                                {isUpdating ? <Loader2 size={16} className="animate-spin" /> : 'Save'}
                                                            </button>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div>
                                                        <p style={{ margin: 0, color: '#334155', whiteSpace: 'pre-wrap', lineHeight: '1.5' }}>{fb.message}</p>
                                                        {fb.imageUrl && (
                                                            <img src={`http://localhost:5001${fb.imageUrl}`} alt="Attachment" style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: '8px', border: '1px solid #e2e8f0', marginTop: '1rem' }} />
                                                        )}
                                                    </div>
                                                )}

                                                {fb.reply && (
                                                    <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#f0fdf4', borderRadius: '8px', borderLeft: '4px solid #10b981' }}>
                                                        <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#059669', marginBottom: '0.25rem' }}>ADMIN REPLY</div>
                                                        <p style={{ margin: 0, color: '#064e3b', fontSize: '0.9rem' }}>{fb.reply}</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                                    <MessageSquare size={32} color="#cbd5e1" style={{ marginBottom: '1rem' }} />
                                    <h3 style={{ color: '#475569', margin: 0 }}>No Recent History</h3>
                                    <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Feedback you submit will appear here.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FeedbackModal;
