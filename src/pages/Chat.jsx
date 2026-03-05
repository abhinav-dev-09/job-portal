import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { MessageSquare, Send, Loader2, User, MapPin } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { chatAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

let socket;

const Chat = () => {
    const { user } = useAuth();
    const [rooms, setRooms] = useState([]);
    const [activeRoom, setActiveRoom] = useState(null);
    const [messages, setMessages] = useState([]);
    const [messageInput, setMessageInput] = useState('');
    const [loadingRooms, setLoadingRooms] = useState(true);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const messagesEndRef = useRef(null);

    const userRole = user?.role || user?.user?.role;
    const isEmployer = userRole === 'employer';

    useEffect(() => {
        // Init socket connection
        socket = io('http://localhost:5001');

        fetchRooms();

        return () => {
            socket.disconnect();
        };
    }, []);

    useEffect(() => {
        if (!socket) return;
        socket.on('receive_message', (newMsg) => {
            setMessages((prev) => [...prev, newMsg]);
        });
        return () => {
            socket.off('receive_message');
        };
    }, []);

    useEffect(() => {
        // Scroll to bottom whenever messages update
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const fetchRooms = async () => {
        try {
            setLoadingRooms(true);
            const res = await chatAPI.getRooms();
            setRooms(res.data);
        } catch (err) {
            console.error('Failed to load chat rooms:', err);
        } finally {
            setLoadingRooms(false);
        }
    };

    const handleRoomSelect = async (room) => {
        setActiveRoom(room);
        setLoadingMessages(true);
        try {
            // Join socket room
            socket.emit('join_application', room._id);

            // fetch old messages, which will mark them as read
            const res = await chatAPI.getMessages(room._id);
            setMessages(res.data);

            // refresh rooms list to clear any unread notifications on the room itself
            fetchRooms();
        } catch (err) {
            console.error('Failed to fetch messages:', err);
        } finally {
            setLoadingMessages(false);
        }
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!messageInput.trim() || !activeRoom) return;

        try {
            const res = await chatAPI.sendMessage(activeRoom._id, {
                content: messageInput,
                senderRole: isEmployer ? 'employer' : 'applicant' // We determine this dynamically
            });
            const newMsg = res.data;

            // Emit directly 
            socket.emit('send_message', newMsg);

            setMessageInput('');
        } catch (err) {
            console.error('Failed to send message:', err);
        }
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main" style={{ display: 'flex', flexDirection: 'column', padding: '1.5rem', height: '100vh', boxSizing: 'border-box', background: '#f1f5f9' }}>
                <header style={{ marginBottom: '1.5rem', flexShrink: 0 }}>
                    <h1 className="text-3xl font-bold" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'linear-gradient(135deg, #0f172a, var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        <MessageSquare size={32} color="var(--primary)" style={{ WebkitTextFillColor: 'initial' }} /> Messages
                    </h1>
                </header>

                <div style={{ display: 'flex', flexGrow: 1, background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)', border: '1px solid rgba(226, 232, 240, 0.8)', borderRadius: '20px', boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.05), 0 0 20px rgba(0, 0, 0, 0.02)', overflow: 'hidden' }}>

                    {/* Chat Sidebar */}
                    <div style={{ width: '320px', borderRight: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)' }}>
                        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #e2e8f0', backgroundColor: 'transparent', fontWeight: '700', fontSize: '1.1rem', color: '#1e293b' }}>
                            Conversations
                        </div>
                        <div style={{ overflowY: 'auto', flexGrow: 1 }}>
                            {loadingRooms ? (
                                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                                    <Loader2 className="animate-spin text-primary" size={24} />
                                </div>
                            ) : rooms.length === 0 ? (
                                <div style={{ padding: '2rem 1rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.95rem' }}>
                                    You have no active conversations yet.
                                </div>
                            ) : (
                                rooms.map((room) => {
                                    const isActive = activeRoom?._id === room._id;
                                    const roomName = isEmployer
                                        ? `${room.applicant.name} (${room.job.title})`
                                        : `${room.job.company} - ${room.job.title}`;

                                    return (
                                        <div
                                            key={room._id}
                                            onClick={() => handleRoomSelect(room)}
                                            style={{
                                                padding: '1.25rem 1.5rem',
                                                borderBottom: '1px solid #f1f5f9',
                                                cursor: 'pointer',
                                                background: isActive ? 'linear-gradient(90deg, #f0f9ff 0%, #e0f2fe 100%)' : 'transparent',
                                                borderLeft: isActive ? '4px solid var(--primary)' : '4px solid transparent',
                                                transition: 'all 0.2s ease',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '1rem'
                                            }}
                                            onMouseOver={(e) => !isActive && (e.currentTarget.style.backgroundColor = '#f8fafc')}
                                            onMouseOut={(e) => !isActive && (e.currentTarget.style.backgroundColor = 'transparent')}
                                        >
                                            <div style={{
                                                width: '46px', height: '46px', borderRadius: '50%',
                                                background: 'linear-gradient(135deg, var(--primary), #0284c7)',
                                                color: 'white', display: 'flex', alignItems: 'center',
                                                justifyContent: 'center', flexShrink: 0, fontWeight: 'bold', fontSize: '1.1rem',
                                                boxShadow: '0 4px 10px rgba(2, 132, 199, 0.25)'
                                            }}>
                                                {isEmployer ? room.applicant.name.charAt(0).toUpperCase() : room.job.company.charAt(0).toUpperCase()}
                                            </div>
                                            <div style={{ overflow: 'hidden' }}>
                                                <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: isActive ? '700' : '600', color: isActive ? '#0f172a' : '#334155', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                    {roomName}
                                                </h4>
                                                <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: isActive ? 'var(--primary)' : '#64748b', fontWeight: '500' }}>
                                                    Status: {room.status}
                                                </p>
                                            </div>
                                            {room.unreadCount > 0 && !isActive && (
                                                <div style={{
                                                    marginLeft: 'auto',
                                                    backgroundColor: '#ef4444',
                                                    color: 'white',
                                                    borderRadius: '50%',
                                                    width: '24px',
                                                    height: '24px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '0.75rem',
                                                    fontWeight: 'bold'
                                                }}>
                                                    {room.unreadCount}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    {/* Chat Area */}
                    <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', background: 'transparent', position: 'relative' }}>
                        {/* Subtle background decoration */}
                        <div style={{ position: 'absolute', top: 0, right: 0, width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(14,165,233,0.03) 0%, rgba(255,255,255,0) 70%)', pointerEvents: 'none' }} />
                        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(37,99,235,0.03) 0%, rgba(255,255,255,0) 70%)', pointerEvents: 'none' }} />

                        {activeRoom ? (
                            <>
                                {/* Chat Header */}
                                <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #e2e8f0', backgroundColor: 'rgba(255, 255, 255, 0.65)', backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: '700', fontSize: '1.1rem', color: '#0f172a', zIndex: 10 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '38px', height: '38px', borderRadius: '10px', background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)', color: 'var(--primary)', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' }}>
                                        <User size={20} />
                                    </div>
                                    {isEmployer ? `${activeRoom.applicant.name} - ${activeRoom.job.title}` : `${activeRoom.job.company} - ${activeRoom.job.title}`}
                                </div>

                                {/* Messages */}
                                <div style={{ flexGrow: 1, padding: '1.5rem 2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem', zIndex: 1 }}>
                                    {loadingMessages ? (
                                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                                            <Loader2 className="animate-spin text-primary" size={32} />
                                        </div>
                                    ) : messages.length === 0 ? (
                                        <div style={{ textAlign: 'center', color: '#94a3b8', margin: 'auto 0', padding: '2.5rem', background: 'linear-gradient(145deg, #ffffff, #f8fafc)', borderRadius: '20px', border: '1px dashed #cbd5e1', maxWidth: '400px', alignSelf: 'center', boxShadow: '0 10px 25px rgba(0,0,0,0.02)' }}>
                                            <MessageSquare size={52} style={{ color: '#cbd5e1', marginBottom: '1.25rem' }} />
                                            <h3 style={{ margin: '0 0 0.5rem', color: '#334155', fontWeight: '700' }}>Start the conversation</h3>
                                            <p style={{ margin: 0, fontSize: '0.95rem' }}>Send a message to discuss the application details.</p>
                                        </div>
                                    ) : (
                                        messages.map((msg, index) => {
                                            // Handle system messages differently
                                            if (msg.senderRole === 'system') {
                                                const locationMatch = msg.content.match(/📍 Location:\s*(.+)$/m);
                                                const locationStr = locationMatch ? locationMatch[1].trim() : null;
                                                const isMapLink = locationStr && !locationStr.startsWith('http');

                                                return (
                                                    <div key={msg._id || index} style={{ alignSelf: 'center', background: 'linear-gradient(145deg, #f8fafc, #f1f5f9)', border: '1px solid #e2e8f0', color: '#475569', padding: '1rem 1.5rem', borderRadius: '1.5rem', fontSize: '0.85rem', margin: '0.5rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontWeight: '500', boxShadow: '0 2px 5px rgba(0,0,0,0.02)', maxWidth: '85%' }}>
                                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', whiteSpace: 'pre-wrap' }}>
                                                            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#94a3b8', flexShrink: 0, marginTop: '6px' }} /> <div>{msg.content}</div>
                                                        </div>
                                                        {isMapLink && (
                                                            <div style={{ paddingLeft: '1.125rem', marginTop: '0.25rem' }}>
                                                                <a
                                                                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(locationStr)}`}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: '#3b82f6', color: 'white', textDecoration: 'none', borderRadius: '0.5rem', fontSize: '0.8rem', fontWeight: '600', transition: 'background 0.2s', boxShadow: '0 2px 4px rgba(59, 130, 246, 0.3)' }}
                                                                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
                                                                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#3b82f6'}
                                                                >
                                                                    <MapPin size={14} /> Get Directions
                                                                </a>
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            }

                                            // Normal messages
                                            const isMe = msg.senderRole === (isEmployer ? 'employer' : 'applicant');

                                            return (
                                                <div key={msg._id || index} style={{
                                                    alignSelf: isMe ? 'flex-end' : 'flex-start',
                                                    maxWidth: '70%',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    alignItems: isMe ? 'flex-end' : 'flex-start'
                                                }}>
                                                    <span style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.35rem', padding: '0 6px', fontWeight: '600' }}>
                                                        {msg.sender?.name || (isMe ? 'You' : 'Them')}
                                                    </span>
                                                    <div style={{
                                                        background: isMe ? 'linear-gradient(135deg, var(--primary) 0%, #1d4ed8 100%)' : 'white',
                                                        color: isMe ? 'white' : '#1e293b',
                                                        padding: '1.1rem 1.4rem',
                                                        borderRadius: '1.5rem',
                                                        borderBottomRightRadius: isMe ? '0.35rem' : '1.5rem',
                                                        borderBottomLeftRadius: !isMe ? '0.35rem' : '1.5rem',
                                                        lineHeight: '1.5',
                                                        fontSize: '0.95rem',
                                                        boxShadow: isMe ? '0 8px 15px rgba(29, 78, 216, 0.2)' : '0 4px 15px rgba(0, 0, 0, 0.04)',
                                                        border: isMe ? 'none' : '1px solid #f1f5f9',
                                                        whiteSpace: 'pre-wrap'
                                                    }}>
                                                        {msg.content}
                                                    </div>
                                                    <span style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.35rem', padding: '0 6px' }}>
                                                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                </div>
                                            );
                                        })
                                    )}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Input Area */}
                                <div style={{ padding: '1.25rem 2rem', borderTop: '1px solid #e2e8f0', backgroundColor: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(12px)', zIndex: 10 }}>
                                    <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                        <div style={{ flexGrow: 1, position: 'relative' }}>
                                            <input
                                                type="text"
                                                value={messageInput}
                                                onChange={(e) => setMessageInput(e.target.value)}
                                                placeholder="Type your message..."
                                                style={{ width: '100%', padding: '1.1rem 1.5rem', border: '1px solid #e2e8f0', borderRadius: '3rem', outline: 'none', backgroundColor: '#f8fafc', fontSize: '1rem', transition: 'all 0.3s', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)' }}
                                                onFocus={(e) => { e.target.style.borderColor = 'var(--primary)'; e.target.style.backgroundColor = '#ffffff'; e.target.style.boxShadow = '0 0 0 4px rgba(37, 99, 235, 0.1)'; }}
                                                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.backgroundColor = '#f8fafc'; e.target.style.boxShadow = 'none'; }}
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={!messageInput.trim()}
                                            style={{
                                                width: '56px', height: '56px',
                                                borderRadius: '50%',
                                                background: messageInput.trim() ? 'linear-gradient(135deg, var(--primary), #1d4ed8)' : '#e2e8f0',
                                                color: 'white', border: 'none',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                cursor: messageInput.trim() ? 'pointer' : 'not-allowed',
                                                flexShrink: 0,
                                                transition: 'all 0.3s ease',
                                                boxShadow: messageInput.trim() ? '0 8px 15px rgba(29, 78, 216, 0.25)' : 'none',
                                                transform: messageInput.trim() ? 'scale(1)' : 'scale(0.95)'
                                            }}
                                            onMouseOver={(e) => messageInput.trim() && (e.currentTarget.style.transform = 'scale(1.05)')}
                                            onMouseOut={(e) => messageInput.trim() && (e.currentTarget.style.transform = 'scale(1)')}
                                        >
                                            <Send size={24} style={{ marginLeft: '-2px' }} />
                                        </button>
                                    </form>
                                </div>
                            </>
                        ) : (
                            <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', zIndex: 1 }}>
                                <div style={{ width: '110px', height: '110px', borderRadius: '50%', background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.03), 0 10px 25px rgba(0,0,0,0.02)' }}>
                                    <MessageSquare size={48} style={{ color: '#cbd5e1' }} />
                                </div>
                                <h2 style={{ color: '#334155', margin: '0 0 0.5rem', fontSize: '1.75rem', fontWeight: '700' }}>Your Messages</h2>
                                <p style={{ fontSize: '1.05rem', color: '#64748b' }}>Select a conversation to view or send messages.</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Chat;
