import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './KeralaAssistant.css';

const KeralaAssistant = () => {
    const { user } = useAuth();
    const [isVisible, setIsVisible] = useState(false);
    const [step, setStep] = useState('welcome'); // 'welcome', 'dialogue'
    const [gender, setGender] = useState(null);
    const navigate = useNavigate();

    // Only show for seeker role
    const isSeeker = user?.role === 'seeker' || user?.user?.role === 'seeker';

    useEffect(() => {
        if (!isSeeker) {
            setIsVisible(false);
            return;
        }

        // Auto-set gender if available in user profile
        if (user?.gender) {
            setGender(user.gender.toLowerCase());
        }

        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 2000);

        return () => clearTimeout(timer);
    }, [isSeeker, user]);


    const getGreeting = () => {
        const name = user?.name || user?.user?.name || '';
        return name ? `നമസ്കാരം ${name}!` : "നമസ്കാരം!";
    };

    const getDialogue = () => {
        if (gender === 'male') return "ജോലി ഒന്നുമായില്ലേ മോനേ?";
        if (gender === 'female') return "ജോലി ഒന്നുമായില്ലേ മോളേ?";
        return "വിശേഷങ്ങൾ ഒക്കെ പറയൂ...";
    };

    if (!isVisible || !isSeeker) return null;

    return (
        <div className={`kerala-assistant-container ${isVisible ? 'visible' : 'hidden'}`}>
            <div className="speech-bubble">
                {step === 'welcome' && (
                    <div className="welcome-step text-center">
                        <p className="dialogue-text">{getGreeting()}</p>
                        <div className="actions-container">
                            <button className="action-btn" onClick={() => setStep('dialogue')}>
                                എന്തെങ്കിലും ചോദിക്കാനുണ്ടോ?
                            </button>
                        </div>
                    </div>
                )}


                {step === 'dialogue' && (
                    <div className="dialogue-step">
                        <p className="dialogue-text">{getDialogue()}</p>
                        <div className="actions-container">
                            <button
                                className="action-btn"
                                onClick={() => navigate('/search')}
                            >
                                Search Jobs
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <div className="mascot-wrapper" onClick={() => setStep('welcome')}>
                <img src="/kerala_uncle.png" alt="Kerala Uncle Mascot" className="mascot-image" />
            </div>
        </div>
    );
};

export default KeralaAssistant;
