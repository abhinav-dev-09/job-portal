import React, { useRef } from 'react';
import { Download, Printer, X, User } from 'lucide-react';

const ResumeModal = ({ isOpen, onClose, user, job, onApply, isEmployerReview = false }) => {
    const resumeRef = useRef();

    if (!isOpen || !user) return null;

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
        if (!resumeRef.current) return;

        const printContent = resumeRef.current.innerHTML;
        const printWindow = window.open('', '_blank');

        if (!printWindow) {
            alert('Please allow popups to download/print the resume.');
            return;
        }

        printWindow.document.write(`
            <html>
                <head>
                    <title>Resume - ${name}</title>
                    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
                    <style>
                        body { 
                            font-family: 'Inter', sans-serif; 
                            padding: 40px; 
                            color: #111; 
                            line-height: 1.5;
                        }
                        .resume-header { text-align: center; margin-bottom: 24px; border-bottom: 2px solid #222; padding-bottom: 20px; }
                        .resume-name { font-size: 28pt; font-weight: 700; text-transform: uppercase; margin-bottom: 4px; letter-spacing: 1px; color: #000; }
                        .resume-title { font-size: 14pt; color: #444; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; }
                        .contact-info { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; font-size: 10pt; color: #333; }
                        .resume-section { margin-bottom: 20px; }
                        .section-heading { font-size: 13pt; font-weight: 700; text-transform: uppercase; border-bottom: 1px solid #000; padding-bottom: 2px; margin-bottom: 10px; letter-spacing: 0.5px; color: #000; }
                        .summary-text { font-size: 10.5pt; color: #333; margin-bottom: 10px; }
                        .exp-item, .edu-item { margin-bottom: 15px; }
                        .item-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 2px; }
                        .item-title { font-weight: 700; font-size: 11pt; color: #111; }
                        .item-date { font-size: 10pt; color: #444; font-weight: 500; }
                        .item-subtitle { font-size: 10.5pt; color: #444; font-style: italic; margin-bottom: 5px; }
                        .item-desc { font-size: 10.5pt; color: #333; list-style-type: disc; padding-left: 18px; margin: 0; }
                        .item-desc li { margin-bottom: 3px; }
                        .skills-group { font-size: 10.5pt; color: #333; display: flex; flex-wrap: wrap; gap: 8px; }
                        .skills-group span { background: #f1f5f9; padding: 3px 10px; border-radius: 4px; border: 1px solid #e2e8f0; font-weight: 500; }
                        
                        @media print {
                            body { padding: 0; }
                            .no-print { display: none; }
                        }
                    </style>
                </head>
                <body>
                    ${printContent}
                    <script>
                        window.onload = function() {
                            window.print();
                            // window.close(); // Optional: close window after printing
                        };
                    </script>
                </body>
            </html>
        `);
        printWindow.document.close();
    };

    return (
        <div className="resume-modal-overlay">
            <div className="resume-modal-container animate-fade-in">
                <div className="resume-modal-header">
                    <div className="resume-modal-title">
                        <h2>{isEmployerReview ? `Resume for ${name}` : `Tailored Resume for ${job?.title}`}</h2>
                        <p>{isEmployerReview ? 'View generated resume document' : 'Preview your ATS-friendly resume'}</p>
                    </div>
                    <div className="resume-modal-actions">
                        <button className="btn btn-secondary" onClick={handlePrint}>
                            <Download size={18} /> Download / Print PDF
                        </button>
                        <button className="btn-close" onClick={onClose}>
                            <X size={24} />
                        </button>
                    </div>
                </div>

                <div className="resume-modal-body">
                    <div className="resume-paper" ref={resumeRef}>
                        <div className="resume-header">
                            {name && <div className="resume-name">{name}</div>}
                            <div className="resume-title">{title || job?.title}</div>
                            <div className="contact-info">
                                {phone && <span>{phone}</span>}
                                {phone && email && <span>|</span>}
                                {email && <span>{email}</span>}
                                {(phone || email) && address && <span>|</span>}
                                {address && <span>{address}</span>}
                                {linkedin && <span>|</span>}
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
                                <div className="section-heading">Skills & Competencies</div>
                                <div className="skills-group">
                                    {skills.map((skill, idx) => (
                                        <span key={idx} className={job?.skills?.includes(skill) ? 'highlight-skill' : ''}>
                                            {skill}
                                        </span>
                                    ))}
                                    {/* Tailoring logic: Add job skills if not present */}
                                    {job?.skills?.filter(s => !skills.includes(s)).map((skill, idx) => (
                                        <span key={`tailored-${idx}`} className="tailored-skill">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="resume-modal-footer">
                    <button className="btn btn-secondary btn-large" onClick={onClose}>{isEmployerReview ? 'Close' : 'Cancel'}</button>
                    {!isEmployerReview && (
                        <button className="btn btn-primary btn-large" onClick={() => {
                            if (onApply) {
                                // Extract tailored skills
                                const tailoredSkills = [
                                    ...skills,
                                    ...(job?.skills?.filter(s => !skills.includes(s)) || [])
                                ];
                                onApply({
                                    summary: summary,
                                    skills: tailoredSkills
                                });
                            } else {
                                onClose();
                            }
                        }}>
                            Use this Resume and Apply
                        </button>
                    )}
                </div>
            </div>

            <style>{`
                .resume-modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.75);
                    backdrop-filter: blur(8px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 2000;
                    padding: 20px;
                }

                .resume-modal-container {
                    background: var(--background);
                    width: 100%;
                    max-width: 900px;
                    max-height: 90vh;
                    border-radius: 20px;
                    display: flex;
                    flex-direction: column;
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
                    overflow: hidden;
                    border: 1px solid var(--border);
                }

                .resume-modal-header {
                    padding: 24px 32px;
                    background: var(--bg-soft);
                    border-bottom: 1px solid var(--border);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .resume-modal-title h2 {
                    font-size: 24px;
                    margin-bottom: 4px;
                }

                .resume-modal-title p {
                    color: var(--text-light);
                    font-size: 14px;
                }

                .resume-modal-actions {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                }

                .btn-close {
                    background: transparent;
                    border: none;
                    color: var(--text-light);
                    cursor: pointer;
                    padding: 4px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    transition: all 0.2s;
                }

                .btn-close:hover {
                    background: rgba(0,0,0,0.05);
                    color: var(--accent);
                }

                .resume-modal-body {
                    flex: 1;
                    overflow-y: auto;
                    padding: 40px;
                    background: #f1f5f9;
                    display: block;
                }

                .resume-paper {
                    width: 100%;
                    max-width: 794px;
                    background: white;
                    padding: 60px;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                    color: #111;
                    font-family: 'Inter', sans-serif;
                    margin: 0 auto;
                    min-height: 1123px;
                }

                .resume-header {
                    text-align: center;
                    margin-bottom: 32px;
                    border-bottom: 2px solid #222;
                    padding-bottom: 24px;
                }

                .resume-name {
                    font-size: 36px;
                    font-weight: 800;
                    text-transform: uppercase;
                    margin-bottom: 8px;
                    letter-spacing: 1.5px;
                }

                .resume-title {
                    font-size: 18px;
                    color: var(--primary);
                    font-weight: 600;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    margin-bottom: 16px;
                }

                .contact-info {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 16px;
                    font-size: 14px;
                    color: #444;
                }

                .resume-section {
                    margin-bottom: 32px;
                }

                .section-heading {
                    font-size: 18px;
                    font-weight: 700;
                    text-transform: uppercase;
                    border-bottom: 2px solid #eee;
                    padding-bottom: 8px;
                    margin-bottom: 16px;
                    letter-spacing: 0.5px;
                    color: #111;
                }

                .summary-text {
                    font-size: 15px;
                    line-height: 1.7;
                    color: #333;
                    text-align: left;
                }

                .exp-item, .edu-item {
                    margin-bottom: 24px;
                }

                .item-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: baseline;
                    margin-bottom: 6px;
                }

                .item-title {
                    font-weight: 700;
                    font-size: 16px;
                }

                .item-date {
                    font-size: 14px;
                    color: #666;
                    font-weight: 500;
                }

                .item-subtitle {
                    font-size: 15px;
                    color: #444;
                    font-style: italic;
                    margin-bottom: 12px;
                    font-weight: 500;
                }

                .item-desc {
                    font-size: 15px;
                    color: #333;
                    line-height: 1.7;
                    list-style-type: disc;
                    padding-left: 24px;
                    text-align: left;
                }

                .skills-group {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                }

                .skills-group span {
                    background: #f8fafc;
                    padding: 6px 14px;
                    border-radius: 6px;
                    font-size: 14px;
                    font-weight: 500;
                    border: 1px solid #e2e8f0;
                    color: #475569;
                }

                .highlight-skill {
                    background: #dcfce7 !important;
                    color: #166534 !important;
                    border-color: #bbf7d0 !important;
                    font-weight: 700 !important;
                }

                .tailored-skill {
                    background: #f0f9ff !important;
                    color: #0369a1 !important;
                    border-color: #bae6fd !important;
                    font-style: italic;
                }

                .resume-modal-footer {
                    padding: 24px 32px;
                    background: var(--bg-soft);
                    border-top: 1px solid var(--border);
                    display: flex;
                    justify-content: flex-end;
                    gap: 16px;
                }

                .btn-large {
                    padding: 14px 32px;
                    font-size: 16px;
                }

                @media (max-width: 768px) {
                    .resume-modal-container {
                        max-height: 100vh;
                        border-radius: 0;
                    }
                    .resume-paper {
                        padding: 30px;
                    }
                    .resume-name {
                        font-size: 28px;
                    }
                }
            `}</style>
        </div>
    );
};

export default ResumeModal;
