import { useState, useEffect } from 'react';
import {
    User as UserIcon,
    Mail,
    Phone,
    MapPin,
    Briefcase,
    GraduationCap,
    Link as LinkIcon,
    Code,
    Plus,
    X,
    Save,
    RotateCcw,
    LayoutDashboard,
    Settings,
    LogOut,
    Github,
    Globe,
    Loader2
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { authAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { calculateProfileProgress } from '../utils/profileUtils';

const ProfileBuilder = () => {
    const location = useLocation();
    const { user, login } = useAuth();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        title: '',
        summary: '',
        phone: '',
        address: '',
        experience: [],
        education: [],
        linkedin: '',
        skills: [],
        languages: [],
        projects: []
    });

    const [isFresher, setIsFresher] = useState(false);
    const [newSkill, setNewSkill] = useState('');
    const [newLang, setNewLang] = useState('');

    const progress = calculateProfileProgress(formData);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await authAPI.getProfile();
                const userData = response.data;
                const profile = userData.profile || {};
                setFormData({
                    name: userData.name || '',
                    email: userData.email || '',
                    title: profile.title || '',
                    summary: profile.summary || '',
                    phone: profile.phone || '',
                    address: profile.address || '',
                    linkedin: profile.linkedin || '',
                    experience: profile.experience?.map(e => ({ title: e.title || '', company: e.company || '', duration: e.duration || '', description: e.description || '' })) || [],
                    education: profile.education?.map(e => ({ degree: e.degree || '', institution: e.institution || '', duration: e.duration || '', gpa: e.gpa || '' })) || [],
                    skills: profile.skills || [],
                    languages: profile.languages || [],
                    projects: profile.projects?.map(p => ({ title: p.title || '', description: p.description || '', projectLink: p.projectLink || '', githubLink: p.githubLink || '' })) || []
                });
                if (profile.experience && profile.experience.length > 0) {
                    setIsFresher(false);
                } else {
                    setIsFresher(true);
                }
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

    const addArrayItem = (field, defaultObj) => {
        setFormData(prev => ({
            ...prev,
            [field]: [...prev[field], defaultObj]
        }));
    };

    const updateArrayItem = (field, index, subField, value) => {
        const updatedArray = [...formData[field]];
        updatedArray[index][subField] = value;
        setFormData(prev => ({ ...prev, [field]: updatedArray }));
    };

    const addProject = () => addArrayItem('projects', { title: '', description: '', projectLink: '', githubLink: '' });
    const updateProject = (index, field, value) => updateArrayItem('projects', index, field, value);

    const addExperience = () => addArrayItem('experience', { title: '', company: '', duration: '', description: '' });
    const updateExperience = (index, field, value) => updateArrayItem('experience', index, field, value);

    const addEducation = () => addArrayItem('education', { degree: '', institution: '', duration: '', gpa: '' });
    const updateEducation = (index, field, value) => updateArrayItem('education', index, field, value);

    const handleReset = () => {
        if (window.confirm('Are you sure you want to reset all changes?')) {
            window.location.reload();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const { name, email, ...profileFields } = formData;
            const payload = {
                name: name,
                profile: profileFields
            };

            await authAPI.updateProfile(payload);

            if (user) {
                login({ ...user, name: payload.name, profile: payload.profile });
            }

            toast.success('Profile saved successfully!');
        } catch (err) {
            console.error(err);
            toast.error('Failed to save profile.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main flex justify-center items-center">
                <Loader2 className="animate-spin text-primary" size={48} />
            </main>
        </div>
    );

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <div className="profile-container">
                    {/* Profile Completion Status */}
                    <div className="profile-section mb-6" style={{ background: 'var(--bg-soft)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                        <div className="flex justify-between items-center mb-2">
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>Profile Completion</h3>
                            <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.2rem' }}>{progress}%</span>
                        </div>
                        <div style={{ width: '100%', height: '12px', background: 'var(--background)', borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--border)' }}>
                            <div style={{ width: `${progress}%`, height: '100%', background: 'var(--primary)', transition: 'width 0.5s ease-in-out', borderRadius: '6px' }} />
                        </div>
                        <p style={{ marginTop: '12px', fontSize: '0.9rem', color: 'var(--text-light)' }}>
                            {progress === 100 ? 'Your profile is complete! 🎉' : 'Complete your profile to stand out to employers.'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {/* Basic Information */}
                        <section className="profile-section">
                            <h2 className="section-title">
                                <UserIcon size={24} /> Basic Information
                            </h2>
                            <div className="form-group-full">
                                <label>Professional Title</label>
                                <div className="input-with-icon">
                                    <Briefcase size={18} className="input-icon" />
                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        placeholder="e.g. Senior Software Engineer"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <div className="form-group-full" style={{ marginBottom: '1.5rem' }}>
                                <label>Profile Summary</label>
                                <textarea
                                    name="summary"
                                    rows="4"
                                    value={formData.summary}
                                    onChange={handleChange}
                                    placeholder="Briefly describe your professional background and achievements..."
                                    style={{ width: '100%', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border)', borderRadius: '12px', padding: '12px' }}
                                />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <div className="input-with-icon">
                                        <UserIcon size={18} className="input-icon" />
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <div className="input-with-icon">
                                        <Mail size={18} className="input-icon" />
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            disabled
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <div className="input-with-icon">
                                        <Phone size={18} className="input-icon" />
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Location</label>
                                    <div className="input-with-icon">
                                        <MapPin size={18} className="input-icon" />
                                        <input
                                            type="text"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Professional Details */}
                        <section className="profile-section">
                            <h2 className="section-title">
                                <Briefcase size={24} /> Work Experience
                            </h2>

                            <div className="form-group-full mb-6">
                                <label>Experience Level</label>
                                <select
                                    value={isFresher ? 'fresher' : 'experienced'}
                                    onChange={(e) => {
                                        const value = e.target.value === 'fresher';
                                        setIsFresher(value);
                                        if (value) {
                                            setFormData(prev => ({ ...prev, experience: [] }));
                                        }
                                    }}
                                    className="w-full mt-2"
                                    style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-soft)', color: 'var(--text-dark)' }}
                                >
                                    <option value="fresher">Fresher (No formal experience)</option>
                                    <option value="experienced">Experienced Professional</option>
                                </select>
                            </div>

                            {!isFresher && (
                                <>
                                    <div className="flex justify-end mb-4">
                                        <button type="button" className="btn btn-text" onClick={addExperience} style={{ color: 'var(--accent)' }}>
                                            <Plus size={18} /> Add Experience
                                        </button>
                                    </div>
                                    <div className="project-card-list">
                                        {formData.experience.map((exp, index) => (
                                            <div key={index} className="project-editor-card">
                                                <X size={18} className="remove-project" onClick={() => removeItem('experience', index)} />
                                                <div className="form-row">
                                                    <div className="form-group">
                                                        <label>Job Title</label>
                                                        <input type="text" value={exp.title} onChange={(e) => updateExperience(index, 'title', e.target.value)} placeholder="e.g. Frontend Developer" />
                                                    </div>
                                                    <div className="form-group">
                                                        <label>Company</label>
                                                        <input type="text" value={exp.company} onChange={(e) => updateExperience(index, 'company', e.target.value)} placeholder="e.g. Acme Corp" />
                                                    </div>
                                                </div>
                                                <div className="form-group-full">
                                                    <label>Duration / Dates</label>
                                                    <input type="text" value={exp.duration} onChange={(e) => updateExperience(index, 'duration', e.target.value)} placeholder="e.g. Jan 2020 - Present" />
                                                </div>
                                                <div className="form-group-full">
                                                    <label>Description</label>
                                                    <textarea rows="3" value={exp.description} onChange={(e) => updateExperience(index, 'description', e.target.value)} placeholder="Key responsibilities and achievements..." style={{ width: '100%', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border)', borderRadius: '12px', padding: '12px' }} />
                                                </div>
                                            </div>
                                        ))}
                                        {formData.experience.length === 0 && (
                                            <p className="text-light italic" style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>No experience entries added yet.</p>
                                        )}
                                    </div>
                                </>
                            )}
                        </section>

                        {/* Education */}
                        <section className="profile-section">
                            <h2 className="section-title">
                                <GraduationCap size={24} /> Education
                            </h2>
                            <div className="flex justify-end mb-4 mt-[-40px]">
                                <button type="button" className="btn btn-text" onClick={addEducation} style={{ color: 'var(--accent)' }}>
                                    <Plus size={18} /> Add Education
                                </button>
                            </div>
                            <div className="project-card-list">
                                {formData.education.map((edu, index) => (
                                    <div key={index} className="project-editor-card">
                                        <X size={18} className="remove-project" onClick={() => removeItem('education', index)} />
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Degree / Field of Study</label>
                                                <input type="text" value={edu.degree} onChange={(e) => updateEducation(index, 'degree', e.target.value)} placeholder="e.g. B.S. Computer Science" />
                                            </div>
                                            <div className="form-group">
                                                <label>Institution</label>
                                                <input type="text" value={edu.institution} onChange={(e) => updateEducation(index, 'institution', e.target.value)} placeholder="e.g. Stanford University" />
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Duration / Years</label>
                                                <input type="text" value={edu.duration} onChange={(e) => updateEducation(index, 'duration', e.target.value)} placeholder="e.g. 2018 - 2022" />
                                            </div>
                                            <div className="form-group">
                                                <label>GPA (Optional)</label>
                                                <input type="text" value={edu.gpa} onChange={(e) => updateEducation(index, 'gpa', e.target.value)} placeholder="e.g. 3.8 / 4.0" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="profile-section">
                            <h2 className="section-title">
                                <LinkIcon size={24} /> Social Links
                            </h2>
                            <div className="form-group-full">
                                <label>LinkedIn Profile</label>
                                <div className="input-with-icon">
                                    <LinkIcon size={18} className="input-icon" />
                                    <input
                                        type="url"
                                        name="linkedin"
                                        value={formData.linkedin}
                                        placeholder="https://linkedin.com/in/username"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Skills */}
                        <section className="profile-section">
                            <h2 className="section-title">
                                <Code size={24} /> Core Skills
                            </h2>
                            <div className="tags-wrapper">
                                {formData.skills.map((skill, index) => (
                                    <span key={index} className="tag-item">
                                        {skill}
                                        <X size={14} className="remove-tag" onClick={() => removeItem('skills', index)} />
                                    </span>
                                ))}
                            </div>
                            <div className="tag-input-group">
                                <div className="input-with-icon" style={{ flex: 1 }}>
                                    <Plus size={18} className="input-icon" />
                                    <input
                                        type="text"
                                        placeholder="Add a skill (e.g. Python)"
                                        value={newSkill}
                                        onChange={(e) => setNewSkill(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addItem('skills', newSkill, setNewSkill))}
                                    />
                                </div>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => addItem('skills', newSkill, setNewSkill)}
                                >
                                    Add
                                </button>
                            </div>
                        </section>

                        {/* Languages */}
                        <section className="profile-section">
                            <h2 className="section-title">
                                <Globe size={24} /> Languages
                            </h2>
                            <div className="tags-wrapper">
                                {formData.languages?.map((lang, index) => (
                                    <span key={index} className="tag-item" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
                                        {lang}
                                        <X size={14} className="remove-tag" onClick={() => removeItem('languages', index)} />
                                    </span>
                                ))}
                            </div>
                            <div className="tag-input-group">
                                <div className="input-with-icon" style={{ flex: 1 }}>
                                    <Plus size={18} className="input-icon" />
                                    <input
                                        type="text"
                                        placeholder="e.g. English: Fluent"
                                        value={newLang}
                                        onChange={(e) => setNewLang(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addItem('languages', newLang, setNewLang))}
                                    />
                                </div>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => addItem('languages', newLang, setNewLang)}
                                >
                                    Add
                                </button>
                            </div>
                        </section>

                        {/* Project Showcase */}
                        <section className="profile-section">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="section-title" style={{ marginBottom: 0 }}>
                                    <Github size={24} /> Project Showcase
                                </h2>
                                <button type="button" className="btn btn-text" onClick={addProject} style={{ color: 'var(--accent)' }}>
                                    <Plus size={18} /> Add Project
                                </button>
                            </div>

                            <div className="project-card-list">
                                {formData.projects.map((project, index) => (
                                    <div key={index} className="project-editor-card">
                                        <X size={18} className="remove-project" onClick={() => removeItem('projects', index)} />
                                        <div className="form-group-full">
                                            <label>Project Title</label>
                                            <input
                                                type="text"
                                                value={project.title}
                                                onChange={(e) => updateProject(index, 'title', e.target.value)}
                                                placeholder="Project Name"
                                                className="w-full"
                                            />
                                        </div>
                                        <div className="form-group-full">
                                            <label>Description</label>
                                            <textarea
                                                rows="3"
                                                value={project.description}
                                                onChange={(e) => updateProject(index, 'description', e.target.value)}
                                                placeholder="Briefly describe what you built..."
                                                style={{ width: '100%', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border)', borderRadius: '12px', padding: '12px' }}
                                            />
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Live Link</label>
                                                <input
                                                    type="url"
                                                    value={project.projectLink}
                                                    onChange={(e) => updateProject(index, 'projectLink', e.target.value)}
                                                    placeholder="https://demo.com"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>GitHub Repo</label>
                                                <input
                                                    type="url"
                                                    value={project.githubLink}
                                                    onChange={(e) => updateProject(index, 'githubLink', e.target.value)}
                                                    placeholder="https://github.com/..."
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Actions */}
                        <div className="profile-actions">
                            <button type="submit" className="btn btn-primary" style={{ flex: 1, height: '56px', fontSize: '18px' }} disabled={saving}>
                                {saving ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                                {saving ? ' Saving...' : ' Save Profile Changes'}
                            </button>
                            <button type="button" className="btn btn-secondary" onClick={handleReset} style={{ padding: '0 32px' }}>
                                <RotateCcw size={20} /> Reset
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default ProfileBuilder;
