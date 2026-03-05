import { useState, useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import { adminAPI } from '../utils/api';
import { Loader2, MessageSquare, Send } from 'lucide-react';

const AdminFeedback = () => {
    const [feedbackList, setFeedbackList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [replyingTo, setReplyingTo] = useState(null);
    const [replyText, setReplyText] = useState('');

    const fetchFeedback = async () => {
        try {
            const response = await adminAPI.getFeedback();
            setFeedbackList(response.data);
        } catch (err) {
            console.error('Failed to fetch feedback:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFeedback();
    }, []);

    const handleReply = async (id) => {
        if (!replyText.trim()) return;
        try {
            await adminAPI.replyFeedback(id, replyText);
            setReplyText('');
            setReplyingTo(null);
            fetchFeedback(); // Refresh list to show updated status
        } catch (err) {
            console.error('Failed to send reply:', err);
        }
    };

    return (
        <div className="dashboard-layout">
            <AdminSidebar />
            <main className="dashboard-main">
                <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <header style={{ paddingBottom: '1.5rem', marginBottom: '3rem', borderBottom: '1px solid #e2e8f0' }}>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <MessageSquare size={32} color="var(--primary)" /> User Feedback
                        </h1>
                        <p style={{ marginTop: '0.5rem', color: '#64748b', fontSize: '1.125rem' }}>Read and reply to user feedback queries.</p>
                    </header>

                    {loading ? (
                        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}><Loader2 className="animate-spin" style={{ color: 'var(--primary)' }} size={40} /></div>
                    ) : (
                        <div style={{ display: 'grid', gap: '1.5rem' }}>
                            {feedbackList.length === 0 ? (
                                <p style={{ textAlign: 'center', padding: '2.5rem 0', backgroundColor: '#f8fafc', borderRadius: '12px', color: '#64748b', fontSize: '1.125rem', border: '1px dashed #cbd5e1' }}>No feedback received yet.</p>
                            ) : (
                                feedbackList.map((item) => (
                                    <div key={item._id} className="section-card" style={{ opacity: item.status === 'replied' ? 0.8 : 1, transition: 'all 0.3s' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                            <div>
                                                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1e293b' }}>{item.name}</h3>
                                                <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.25rem' }}>{item.email} &bull; {new Date(item.createdAt).toLocaleDateString()}</p>
                                            </div>
                                            <span style={{
                                                padding: '4px 12px',
                                                borderRadius: '20px',
                                                fontSize: '12px',
                                                fontWeight: 'bold',
                                                textTransform: 'uppercase',
                                                backgroundColor: item.status === 'replied' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                                                color: item.status === 'replied' ? '#10b981' : '#ef4444'
                                            }}>
                                                {item.status}
                                            </span>
                                        </div>

                                        <p style={{ marginBottom: '1.5rem', padding: '1.25rem', backgroundColor: '#f8fafc', borderRadius: '8px', color: '#334155', borderLeft: '4px solid var(--primary)', lineHeight: '1.6' }}>
                                            "{item.message}"
                                        </p>

                                        {item.imageUrl && (
                                            <div style={{ marginBottom: '1.5rem' }}>
                                                <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem', fontWeight: '600' }}>Attached Image:</p>
                                                <img
                                                    src={`http://localhost:5001${item.imageUrl}`}
                                                    alt="Feedback Attachment"
                                                    style={{ maxWidth: '100%', maxHeight: '400px', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                                />
                                            </div>
                                        )}

                                        {item.status === 'replied' ? (
                                            <div style={{ marginTop: '1rem', padding: '1.25rem', borderLeft: '4px solid #10b981', backgroundColor: '#ecfdf5', borderRadius: '0 8px 8px 0' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                                                    <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#10b981', letterSpacing: '0.05em' }}>ADMIN REPLY</span>
                                                </div>
                                                <p style={{ fontSize: '0.95rem', color: '#064e3b', lineHeight: '1.5' }}>{item.reply}</p>
                                            </div>
                                        ) : replyingTo === item._id ? (
                                            <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                                <textarea
                                                    style={{ padding: '1rem', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', color: '#1e293b', resize: 'vertical', fontFamily: 'inherit' }}
                                                    placeholder="Write your professional reply here..."
                                                    rows={3}
                                                    value={replyText}
                                                    onChange={e => setReplyText(e.target.value)}
                                                />
                                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                                                    <button onClick={() => setReplyingTo(null)} className="btn-text">Cancel</button>
                                                    <button onClick={() => handleReply(item._id)} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                                                        <Send size={16} /> Send Reply
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <button onClick={() => setReplyingTo(item._id)} style={{ width: '100%', padding: '0.75rem', fontSize: '0.875rem', backgroundColor: '#f1f5f9', color: '#334155', border: '1px solid #e2e8f0', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                                <MessageSquare size={16} /> Reply to Feedback
                                            </button>
                                        )}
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

export default AdminFeedback;
