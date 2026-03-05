import React from 'react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import { Download, Edit } from 'lucide-react';
import { Link } from 'react-router-dom';

const ResumeGenerator = () => {
    const { user } = useAuth();

    if (!user) return null;

    const u = user?.user || user || {};
    const profile = u.profile || u.user?.profile || {};
    const name = u.name || '';
    const title = profile.title || '';
    const phone = profile.phone || '';
    const email = u.email || '';
    const address = profile.address || '';
    const linkedin = profile.linkedin || '';
    const summary = profile.summary || '';

    const experiences = profile.experience || [];
    const edus = profile.education || [];
    const projects = profile.projects || [];
    const skills = profile.skills || [];
    const languages = profile.languages || [];

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main resume-generator-main" style={{ padding: '2rem' }}>
                <style>{`
                    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

                    @media print {
                        @page { margin: 0; size: A4 portrait; }
                        body * { visibility: hidden; }
                        #resume-to-print, #resume-to-print * { visibility: visible; }
                        #resume-to-print {
                            position: absolute;
                            left: 0;
                            top: 0;
                            width: 100%;
                            height: 100%;
                            border: none !important;
                            box-shadow: none !important;
                            margin: 0 !important;
                            padding: 40px !important;
                        }
                        .dashboard-sidebar, .btn-print, .header-text, .alert-banner { display: none !important; }
                    }

                    .resume-container {
                        width: 794px;
                        min-height: 1123px;
                        background: white;
                        color: #111;
                        font-family: 'Inter', sans-serif;
                        margin: 0 auto;
                        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                        padding: 50px 60px;
                        position: relative;
                        box-sizing: border-box;
                    }

                    .resume-header {
                        text-align: center;
                        margin-bottom: 24px;
                        border-bottom: 2px solid #222;
                        padding-bottom: 20px;
                    }

                    .resume-name {
                        font-size: 32px;
                        font-weight: 700;
                        color: #111;
                        text-transform: uppercase;
                        margin-bottom: 6px;
                        letter-spacing: 1px;
                    }

                    .resume-title {
                        font-size: 16px;
                        color: #444;
                        font-weight: 500;
                        text-transform: uppercase;
                        letter-spacing: 1px;
                        margin-bottom: 12px;
                    }

                    .contact-info {
                        display: flex;
                        flex-wrap: wrap;
                        justify-content: center;
                        gap: 16px;
                        font-size: 13.5px;
                        color: #333;
                    }

                    .contact-info span {
                        display: flex;
                        align-items: center;
                        gap: 4px;
                    }

                    .resume-section {
                        margin-bottom: 24px;
                    }

                    .section-heading {
                        font-size: 16px;
                        font-weight: 700;
                        color: #111;
                        text-transform: uppercase;
                        border-bottom: 1px solid #ddd;
                        padding-bottom: 4px;
                        margin-bottom: 14px;
                        letter-spacing: 0.5px;
                    }

                    .summary-text {
                        font-size: 14px;
                        line-height: 1.6;
                        color: #333;
                        text-align: left;
                    }

                    .exp-item, .edu-item {
                        margin-bottom: 18px;
                    }

                    .item-header {
                        display: flex;
                        justify-content: space-between;
                        align-items: baseline;
                        margin-bottom: 4px;
                    }

                    .item-title {
                        font-weight: 600;
                        font-size: 15px;
                        color: #111;
                    }

                    .item-date {
                        font-size: 14px;
                        color: #444;
                        font-weight: 500;
                    }

                    .item-subtitle {
                        font-size: 14.5px;
                        color: #333;
                        font-style: italic;
                        margin-bottom: 8px;
                        font-weight: 500;
                    }

                    .item-desc {
                        font-size: 14px;
                        color: #333;
                        line-height: 1.6;
                        list-style-type: disc;
                        padding-left: 20px;
                        margin: 0;
                        text-align: left;
                    }

                    .item-desc li {
                        margin-bottom: 4px;
                    }

                    .skills-group {
                        font-size: 14px;
                        color: #333;
                        line-height: 1.6;
                    }

                    .skills-group span {
                        display: inline-block;
                        background: #f8fafc;
                        padding: 4px 12px;
                        border-radius: 4px;
                        margin-right: 8px;
                        margin-bottom: 8px;
                        font-weight: 500;
                        border: 1px solid #e2e8f0;
                        color: #334155;
                    }
                `}</style>

                <div className="flex justify-between items-center mb-6 header-text w-full max-w-[794px] mx-auto">
                    <div>
                        <h1 className="text-3xl font-bold">Resume Generator</h1>
                        <p className="text-light mt-2">Generate and download a professional ATS-friendly resume instantly based on your profile.</p>
                    </div>
                    <div className="flex gap-4">
                        <Link to="/profile-builder" className="btn btn-secondary flex items-center gap-2">
                            <Edit size={18} /> Edit Profile
                        </Link>
                        <button className="btn btn-primary flex items-center gap-2 btn-print" onClick={handlePrint}>
                            <Download size={18} /> Download PDF
                        </button>
                    </div>
                </div>

                {(!name || !email) && (
                    <div className="alert-banner mb-6 w-full max-w-[794px] mx-auto p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400">
                        <strong>Note:</strong> Your resume looks a bit empty. Go to the Profile section to fill your details, and they will appear here automatically!
                    </div>
                )}

                <div className="resume-container" id="resume-to-print">
                    <div className="resume-header">
                        {name && <div className="resume-name">{name}</div>}
                        {title && <div className="resume-title">{title}</div>}
                        <div className="contact-info">
                            {phone && <span>{phone}</span>}
                            {phone && email && <span>|</span>}
                            {email && <span>{email}</span>}
                            {(phone || email) && address && <span>|</span>}
                            {address && <span>{address}</span>}
                            {(phone || email || address) && linkedin && <span>|</span>}
                            {linkedin && <span>{linkedin.replace(/^https?:\/\//, '')}</span>}
                        </div>
                    </div>

                    {summary && (
                        <div className="resume-section">
                            <div className="section-heading">Professional Summary</div>
                            <div className="summary-text">{summary}</div>
                        </div>
                    )}

                    {experiences && experiences.length > 0 && (
                        <div className="resume-section">
                            <div className="section-heading">Work Experience</div>
                            {experiences.map((exp, idx) => (
                                <div key={idx} className="exp-item">
                                    <div className="item-header">
                                        <div className="item-title">{exp.title}</div>
                                        <div className="item-date">{exp.duration}</div>
                                    </div>
                                    <div className="item-subtitle">{exp.company}</div>
                                    {exp.description && (
                                        <ul className="item-desc">
                                            {exp.description.split('\n').map((line, i) => {
                                                const trimmed = line.trim();
                                                if (trimmed) return <li key={i}>{trimmed.replace(/^- /, '')}</li>;
                                                return null;
                                            })}
                                        </ul>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    {edus && edus.length > 0 && (
                        <div className="resume-section">
                            <div className="section-heading">Education</div>
                            {edus.map((edu, idx) => (
                                <div key={idx} className="edu-item">
                                    <div className="item-header">
                                        <div className="item-title">{edu.degree}</div>
                                        <div className="item-date">{edu.duration}</div>
                                    </div>
                                    <div className="item-subtitle">
                                        {edu.institution} {edu.gpa ? `- GPA: ${edu.gpa}` : ''}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {projects && projects.length > 0 && (
                        <div className="resume-section">
                            <div className="section-heading">Projects</div>
                            {projects.map((proj, idx) => (
                                <div key={idx} className="edu-item">
                                    <div className="item-header">
                                        <div className="item-title">{proj.title}</div>
                                        <div className="item-date" style={{ display: 'flex', gap: '8px' }}>
                                            {proj.projectLink && <a href={proj.projectLink} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none' }}>Link</a>}
                                            {proj.githubLink && <a href={proj.githubLink} target="_blank" rel="noopener noreferrer" style={{ color: '#475569', textDecoration: 'none' }}>GitHub</a>}
                                        </div>
                                    </div>
                                    {proj.description && (
                                        <div className="summary-text" style={{ marginTop: '4px' }}>{proj.description}</div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    {skills && skills.length > 0 && (
                        <div className="resume-section">
                            <div className="section-heading">Skills</div>
                            <div className="skills-group">
                                {skills.map((skill, idx) => (
                                    <span key={idx}>{skill}</span>
                                ))}
                            </div>
                        </div>
                    )}

                    {languages && languages.length > 0 && (
                        <div className="resume-section">
                            <div className="section-heading">Languages</div>
                            <div className="skills-group">
                                {languages.map((lang, idx) => (
                                    <span key={idx}>{lang}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default ResumeGenerator;
