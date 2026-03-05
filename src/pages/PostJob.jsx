import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Briefcase, MapPin, DollarSign, Type, FileText, Plus, X, Loader2, Save } from 'lucide-react';
import { jobAPI, authAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

const PostJob = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        location: '',
        type: 'Full-time',
        salary: '',
        description: '',
        requirements: [],
        skills: [],
        category: 'Engineering',
        logo: ''
    });

    useEffect(() => {
        const fetchCompanyInfo = async () => {
            try {
                const res = await authAPI.getProfile();
                const userData = res.data;
                if (userData.company?.name) {
                    setFormData(prev => ({
                        ...prev,
                        company: userData.company.name,
                        location: userData.company.location || prev.location,
                        logo: userData.company.logo || prev.logo
                    }));
                }
            } catch (err) {
                console.error("Failed to fetch company info:", err);
            }
        };
        fetchCompanyInfo();
    }, []);

    const [newRequirement, setNewRequirement] = useState('');
    const [newSkill, setNewSkill] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const addItem = (field, value, clearFn) => {
        if (value.trim()) {
            setFormData(prev => ({
                ...prev,
                [field]: [...prev[field], value.trim()]
            }));
            clearFn('');
        }
    };

    const removeItem = (field, index) => {
        setFormData(prev => ({
            ...prev,
            [field]: prev[field].filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await jobAPI.createJob(formData);
            toast.success('Job posted successfully!');
            navigate('/employer-dashboard');
        } catch (err) {
            console.error('Failed to post job:', err);
            toast.error(err.response?.data?.message || 'Failed to post job. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <section className="section-card">
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dark)', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                                <Briefcase size={24} color="var(--primary)" /> Post a New Job
                            </h2>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: 'var(--text-light)', fontSize: '14px' }}>Job Title</label>
                                <div className="input-with-icon" style={{ position: 'relative' }}>
                                    <Briefcase size={18} className="input-icon" />
                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="e.g. Senior Full Stack Engineer"
                                        className="modern-input"
                                        required
                                        style={{ width: '100%', paddingLeft: '44px' }}
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                                <div style={{ flex: '1 1 calc(50% - 0.75rem)' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: 'var(--text-light)', fontSize: '14px' }}>Company Name</label>
                                    <div className="input-with-icon" style={{ position: 'relative' }}>
                                        <Briefcase size={18} className="input-icon" />
                                        <input
                                            type="text"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            placeholder="Your Company Name"
                                            className="modern-input"
                                            required
                                            style={{ width: '100%', paddingLeft: '44px' }}
                                        />
                                    </div>
                                </div>
                                <div style={{ flex: '1 1 calc(50% - 0.75rem)' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: 'var(--text-light)', fontSize: '14px' }}>Location</label>
                                    <div className="input-with-icon" style={{ position: 'relative' }}>
                                        <MapPin size={18} className="input-icon" />
                                        <input
                                            type="text"
                                            name="location"
                                            value={formData.location}
                                            onChange={handleChange}
                                            placeholder="e.g. Remote or San Francisco, CA"
                                            className="modern-input"
                                            required
                                            style={{ width: '100%', paddingLeft: '44px' }}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                                <div style={{ flex: '1 1 calc(50% - 0.75rem)' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: 'var(--text-light)', fontSize: '14px' }}>Job Type</label>
                                    <div className="input-with-icon" style={{ position: 'relative' }}>
                                        <Type size={18} className="input-icon" />
                                        <select
                                            name="type"
                                            value={formData.type}
                                            onChange={handleChange}
                                            className="modern-input"
                                            style={{ width: '100%', paddingLeft: '44px', appearance: 'none' }}
                                        >
                                            <option value="Full-time">Full-time</option>
                                            <option value="Part-time">Part-time</option>
                                            <option value="Remote">Remote</option>
                                            <option value="Contract">Contract</option>
                                            <option value="Hybrid">Hybrid</option>
                                        </select>
                                    </div>
                                </div>
                                <div style={{ flex: '1 1 calc(50% - 0.75rem)' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: 'var(--text-light)', fontSize: '14px' }}>Category</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        className="modern-input"
                                        style={{ width: '100%' }}
                                    >
                                        <option value="Engineering">Engineering</option>
                                        <option value="Data Science">Data Science</option>
                                        <option value="Design">Design</option>
                                        <option value="Product">Product</option>
                                        <option value="Infrastructure">Infrastructure</option>
                                        <option value="Security">Security</option>
                                    </select>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                                <div style={{ flex: '1 1 calc(50% - 0.75rem)' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: 'var(--text-light)', fontSize: '14px' }}>Salary Range</label>
                                    <div className="input-with-icon" style={{ position: 'relative' }}>
                                        <DollarSign size={18} className="input-icon" />
                                        <input
                                            type="text"
                                            name="salary"
                                            value={formData.salary}
                                            onChange={handleChange}
                                            placeholder="e.g. $120k - $150k"
                                            className="modern-input"
                                            style={{ width: '100%', paddingLeft: '44px' }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="section-card">
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dark)', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                                <FileText size={24} color="var(--primary)" /> Job Description
                            </h2>
                            <textarea
                                name="description"
                                rows="8"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe the role, responsibilities, and what it's like to work at your company..."
                                className="modern-textarea"
                                required
                                style={{ width: '100%' }}
                            />
                        </section>

                        <section className="section-card">
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dark)', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                                <Plus size={24} color="var(--primary)" /> Requirements
                            </h2>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1rem' }}>
                                {formData.requirements.map((req, index) => (
                                    <span key={index} style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'rgba(57, 255, 20, 0.1)', color: 'var(--primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '500', border: '1px solid rgba(57, 255, 20, 0.2)' }}>
                                        {req}
                                        <X size={14} style={{ cursor: 'pointer', opacity: '0.7' }} onClick={() => removeItem('requirements', index)} />
                                    </span>
                                ))}
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <input
                                    type="text"
                                    placeholder="Add a requirement (e.g. 5+ years React exp)"
                                    value={newRequirement}
                                    onChange={(e) => setNewRequirement(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addItem('requirements', newRequirement, setNewRequirement))}
                                    className="modern-input"
                                    style={{ flex: 1 }}
                                />
                                <button type="button" className="btn btn-secondary" onClick={() => addItem('requirements', newRequirement, setNewRequirement)}>Add</button>
                            </div>
                        </section>

                        <section className="section-card">
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dark)', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                                <Plus size={24} color="var(--primary)" /> Desired Skills
                            </h2>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1rem' }}>
                                {formData.skills.map((skill, index) => (
                                    <span key={index} style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'rgba(57, 255, 20, 0.1)', color: 'var(--primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '500', border: '1px solid rgba(57, 255, 20, 0.2)' }}>
                                        {skill}
                                        <X size={14} style={{ cursor: 'pointer', opacity: '0.7' }} onClick={() => removeItem('skills', index)} />
                                    </span>
                                ))}
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <input
                                    type="text"
                                    placeholder="Add a skill (e.g. Node.js)"
                                    value={newSkill}
                                    onChange={(e) => setNewSkill(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addItem('skills', newSkill, setNewSkill))}
                                    className="modern-input"
                                    style={{ flex: 1 }}
                                />
                                <button type="button" className="btn btn-secondary" onClick={() => addItem('skills', newSkill, setNewSkill)}>Add</button>
                            </div>
                        </section>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                            <button type="submit" className="btn btn-primary" style={{ height: '56px', fontSize: '16px', padding: '0 2.5rem', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }} disabled={loading}>
                                {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                                {loading ? ' Posting...' : ' Post Job Listing'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default PostJob;
