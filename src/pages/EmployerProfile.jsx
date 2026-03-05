import { useState, useEffect } from 'react';
import {
    Building2,
    Mail,
    Phone,
    MapPin,
    Globe,
    Briefcase,
    Save,
    RotateCcw,
    Loader2,
    FileText,
    Link as LinkIcon
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { authAPI } from '../utils/api';
import { toast } from 'react-hot-toast';

const EmployerProfile = () => {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: {
            name: '',
            description: '',
            website: '',
            industry: '',
            location: '',
            contactEmail: '',
            contactPhone: '',
            logo: ''
        }
    });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await authAPI.getProfile();
                const userData = response.data;
                setFormData({
                    name: userData.name || '',
                    email: userData.email || '',
                    company: {
                        name: userData.company?.name || '',
                        description: userData.company?.description || '',
                        website: userData.company?.website || '',
                        industry: userData.company?.industry || '',
                        location: userData.company?.location || '',
                        contactEmail: userData.company?.contactEmail || '',
                        contactPhone: userData.company?.contactPhone || '',
                        logo: userData.company?.logo || ''
                    }
                });
            } catch (err) {
                console.error('Failed to fetch profile:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.startsWith('company.')) {
            const field = name.split('.')[1];
            setFormData(prev => ({
                ...prev,
                company: { ...prev.company, [field]: value }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleReset = () => {
        if (window.confirm('Are you sure you want to reset all changes?')) {
            window.location.reload();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await authAPI.updateProfile(formData);
            toast.success('Company profile saved successfully!');
        } catch (err) {
            toast.error('Failed to save profile.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main flex items-center justify-center">
                <Loader2 className="animate-spin text-primary" size={48} />
            </main>
        </div>
    );

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <div className="profile-container">
                    <header style={{ marginBottom: '3rem' }}>
                        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Company Profile</h1>
                        <p className="text-light" style={{ marginTop: '0.5rem' }}>Manage your organization's presence and hiring identity.</p>
                    </header>

                    <form onSubmit={handleSubmit}>
                        {/* Company Identity */}
                        <section className="profile-section">
                            <h2 className="section-title">
                                <Building2 size={24} /> Company Identity
                            </h2>
                            <div className="form-group-full">
                                <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>Company Name</label>
                                <div className="input-with-icon">
                                    <Building2 size={18} className="input-icon" style={{ zIndex: 10 }} />
                                    <input
                                        type="text"
                                        name="company.name"
                                        className="modern-input"
                                        value={formData.company.name}
                                        onChange={handleChange}
                                        placeholder="Enter company registered name"
                                        required
                                        style={{ paddingLeft: '44px' }}
                                    />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>Industry</label>
                                    <div className="input-with-icon">
                                        <Briefcase size={18} className="input-icon" style={{ zIndex: 10 }} />
                                        <input
                                            type="text"
                                            name="company.industry"
                                            className="modern-input"
                                            value={formData.company.industry}
                                            onChange={handleChange}
                                            placeholder="e.g. Technology, Finance"
                                            style={{ paddingLeft: '44px' }}
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>Company Website</label>
                                    <div className="input-with-icon">
                                        <Globe size={18} className="input-icon" style={{ zIndex: 10 }} />
                                        <input
                                            type="url"
                                            name="company.website"
                                            className="modern-input"
                                            value={formData.company.website}
                                            onChange={handleChange}
                                            placeholder="https://company.com"
                                            style={{ paddingLeft: '44px' }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* About the Company */}
                        <section className="profile-section">
                            <h2 className="section-title">
                                <FileText size={24} /> About the Company
                            </h2>
                            <div className="form-group-full">
                                <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>Company Description</label>
                                <textarea
                                    name="company.description"
                                    rows="5"
                                    className="modern-textarea"
                                    value={formData.company.description}
                                    onChange={handleChange}
                                    placeholder="Tell potential candidates about your company culture, mission, and vision..."
                                />
                            </div>
                            <div className="form-group-full">
                                <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>Headquarters Location</label>
                                <div className="input-with-icon">
                                    <MapPin size={18} className="input-icon" style={{ zIndex: 10 }} />
                                    <input
                                        type="text"
                                        name="company.location"
                                        className="modern-input"
                                        value={formData.company.location}
                                        onChange={handleChange}
                                        placeholder="e.g. San Francisco, CA"
                                        style={{ paddingLeft: '44px' }}
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Contact Information */}
                        <section className="profile-section">
                            <h2 className="section-title">
                                <Mail size={24} /> Contact Details (For Hiring)
                            </h2>
                            <div className="form-row">
                                <div className="form-group">
                                    <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>Hiring Email</label>
                                    <div className="input-with-icon">
                                        <Mail size={18} className="input-icon" style={{ zIndex: 10 }} />
                                        <input
                                            type="email"
                                            name="company.contactEmail"
                                            className="modern-input"
                                            value={formData.company.contactEmail}
                                            onChange={handleChange}
                                            placeholder="jobs@company.com"
                                            style={{ paddingLeft: '44px' }}
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>Contact Phone</label>
                                    <div className="input-with-icon">
                                        <Phone size={18} className="input-icon" style={{ zIndex: 10 }} />
                                        <input
                                            type="tel"
                                            name="company.contactPhone"
                                            className="modern-input"
                                            value={formData.company.contactPhone}
                                            onChange={handleChange}
                                            placeholder="+1 (555) 000-0000"
                                            style={{ paddingLeft: '44px' }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Admin Info */}
                        <section className="profile-section">
                            <h2 className="section-title">
                                <LinkIcon size={24} /> Admin Account Details
                            </h2>
                            <div className="form-row">
                                <div className="form-group">
                                    <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>Contact Person Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="modern-input"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>Account Email (Read-only)</label>
                                    <input
                                        type="email"
                                        className="modern-input"
                                        value={formData.email}
                                        disabled
                                        style={{ opacity: 0.6, cursor: 'not-allowed' }}
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Actions */}
                        <div className="profile-actions">
                            <button type="submit" className="btn btn-primary" style={{ flex: 1, padding: '16px', fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }} disabled={saving}>
                                {saving ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                                {saving ? ' Saving...' : ' Save Company Profile'}
                            </button>
                            <button type="button" className="btn btn-secondary" onClick={handleReset} style={{ padding: '0 32px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <RotateCcw size={20} /> Reset
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default EmployerProfile;
