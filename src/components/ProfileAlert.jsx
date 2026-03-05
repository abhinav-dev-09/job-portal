import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { AlertCircle, X, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ProfileAlert = () => {
    const { user } = useAuth();
    const location = useLocation();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (!user || user.role !== 'seeker') {
            setIsVisible(false);
            return;
        }

        // Calculate progress exactly like we do in Dashboard and ProfileBuilder
        const profileData = {
            name: user.name,
            email: user.email,
            ...(user.profile || {})
        };
        const fields = ['name', 'email', 'title', 'summary', 'phone', 'address', 'linkedin'];
        const arrayFields = ['education', 'skills', 'languages', 'projects'];

        if (profileData.experience && profileData.experience.length > 0) {
            arrayFields.push('experience');
        }

        let filled = 0;
        fields.forEach(field => {
            if (profileData[field] && String(profileData[field]).trim() !== '') filled++;
        });
        arrayFields.forEach(field => {
            if (profileData[field] && Array.isArray(profileData[field]) && profileData[field].length > 0) filled++;
        });

        const totalFields = fields.length + arrayFields.length;
        const progress = totalFields === 0 ? 0 : Math.round((filled / totalFields) * 100);

        // Don't show if they are on the profile builder page already
        if (location.pathname === '/profile-builder') {
            setIsVisible(false);
            return;
        }

        if (progress < 100) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    }, [user, location.pathname]);

    if (!isVisible) return null;

    return (
        <div style={{
            position: 'fixed',
            top: '80px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'var(--bg-soft)',
            border: '1px solid var(--border)',
            borderTop: '4px solid var(--primary)',
            padding: '8px 20px',
            borderRadius: '50px',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            minWidth: '450px',
            animation: 'slideInDown 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}>
            <style>
                {`
                    @keyframes slideInDown {
                        from { transform: translate(-50%, -100%); opacity: 0; }
                        to { transform: translate(-50%, 0); opacity: 1; }
                    }
                `}
            </style>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flex: '1' }}>
                <AlertCircle size={20} color="var(--primary)" />
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: 'var(--text-dark)', fontSize: '0.875rem', fontWeight: '800', whiteSpace: 'nowrap' }}>Profile Incomplete:</span>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-light)', whiteSpace: 'nowrap' }}>
                        Complete profile to unlock all features.
                    </p>
                </div>
            </div>

            <Link to="/profile-builder" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: 'white',
                background: 'var(--primary)',
                fontWeight: '700',
                fontSize: '0.8rem',
                textDecoration: 'none',
                padding: '6px 16px',
                borderRadius: '50px',
                boxShadow: '0 4px 10px rgba(37, 99, 235, 0.2)',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap'
            }}>
                Complete Now <ArrowRight size={16} />
            </Link>

            <button onClick={() => setIsVisible(false)} style={{ background: 'none', border: 'none', color: 'var(--text-light)', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '5px' }}>
                <X size={18} />
            </button>
        </div>
    );
};

export default ProfileAlert;
