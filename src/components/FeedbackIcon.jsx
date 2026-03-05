import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { MessageSquarePlus } from 'lucide-react';
import FeedbackModal from './FeedbackModal';

const FeedbackIcon = () => {
    const { user } = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    const isSeeker = user?.role === 'seeker' || user?.user?.role === 'seeker';

    if (!isSeeker) {
        return null; // Only show for seeker users
    }

    return (
        <>
            <FeedbackModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
            {!isOpen && (
                <div
                    onClick={() => setIsOpen(true)}
                    style={{
                        position: 'fixed',
                        right: '25px',
                        bottom: '100px',
                        backgroundColor: 'var(--primary, #2563eb)',
                        color: 'white',
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        cursor: 'pointer',
                        zIndex: 9999,
                        transition: 'transform 0.3s, background-color 0.3s',
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                        e.currentTarget.style.backgroundColor = '#1d4ed8'; // darker primary
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.backgroundColor = 'var(--primary, #2563eb)';
                    }}
                    title="Send us your Feedback"
                >
                    <MessageSquarePlus size={28} />
                </div>
            )}
        </>
    );
};

export default FeedbackIcon;
