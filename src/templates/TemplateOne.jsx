const TemplateOne = ({ data }) => {
    return (
        <div className="bg-white text-black p-10 font-serif leading-relaxed shadow-sm w-full max-w-[800px] mx-auto min-h-[1123px]">
            <div className="text-center mb-10 pb-6 border-b-2 border-black">
                <h1 className="text-4xl font-bold tracking-tight mb-3 uppercase">{data.name || 'Your Name'}</h1>
                <p className="text-md text-gray-700 font-semibold tracking-wider">
                    {data.email || 'email@example.com'} | {data.profile?.phone || 'Phone Number'} | {data.profile?.address || 'Your Address'}
                </p>
                {data.profile?.linkedin && (
                    <p className="text-sm mt-1 text-gray-500">
                        {data.profile.linkedin}
                    </p>
                )}
            </div>

            {data.profile?.summary && (
                <section className="mb-8">
                    <h2 className="text-lg font-bold border-b border-black mb-4 uppercase tracking-widest pb-1">Professional Summary</h2>
                    <p className="text-sm leading-relaxed text-justify">{data.profile.summary}</p>
                </section>
            )}

            <section className="mb-8">
                <h2 className="text-lg font-bold border-b border-black mb-4 uppercase tracking-widest pb-1">Experience</h2>
                {data.profile?.experience?.length > 0 ? (
                    data.profile.experience.map((exp, i) => (
                        <div key={i} className="mb-6 pl-4 border-l-[3px] border-gray-300">
                            <div className="flex justify-between font-bold text-gray-900 text-lg">
                                <span>{exp.title}</span>
                                <span className="text-sm font-medium text-gray-600">{exp.duration}</span>
                            </div>
                            <div className="italic text-gray-700 mb-2 font-medium">{exp.company}</div>
                            {exp.description && (
                                <ul className="text-sm text-gray-800 list-disc pl-5 mt-2 space-y-1">
                                    {exp.description.split('\n').map((line, j) => {
                                        const trimmed = line.trim();
                                        return trimmed ? <li key={j}>{trimmed.replace(/^- /, '')}</li> : null;
                                    })}
                                </ul>
                            )}
                        </div>
                    ))
                ) : (
                    <p className="text-sm text-gray-500 italic">No experience added yet.</p>
                )}
            </section>

            <section className="mb-8">
                <h2 className="text-lg font-bold border-b border-black mb-4 uppercase tracking-widest pb-1">Education</h2>
                {data.profile?.education?.length > 0 ? (
                    data.profile.education.map((edu, i) => (
                        <div key={i} className="mb-4 flex flex-col sm:flex-row sm:justify-between items-start sm:items-baseline">
                            <div>
                                <h3 className="font-bold text-gray-900 text-[15px]">{edu.degree}</h3>
                                <div className="text-sm text-gray-700 italic">{edu.institution}</div>
                                {edu.gpa && <div className="text-xs text-gray-500 mt-1">GPA: {edu.gpa}</div>}
                            </div>
                            <span className="text-sm font-medium text-gray-600 mt-1 sm:mt-0">{edu.duration}</span>
                        </div>
                    ))
                ) : (
                    <p className="text-sm text-gray-500 italic">No education added yet.</p>
                )}
            </section>

            {data.profile?.projects?.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-lg font-bold border-b border-black mb-4 uppercase tracking-widest pb-1">Projects</h2>
                    {data.profile.projects.map((proj, i) => (
                        <div key={i} className="mb-4">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="font-bold text-gray-900 text-[15px]">{proj.title}</h3>
                                <div className="text-sm font-medium">
                                    {proj.projectLink && <a href={proj.projectLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline border-r border-gray-400 pr-2 mr-2">Link</a>}
                                    {proj.githubLink && <a href={proj.githubLink} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:underline">GitHub</a>}
                                </div>
                            </div>
                            {proj.description && (
                                <p className="text-sm text-gray-800 leading-relaxed mt-1">{proj.description}</p>
                            )}
                        </div>
                    ))}
                </section>
            )}

            <section className="mb-8">
                <h2 className="text-lg font-bold border-b border-black mb-4 uppercase tracking-widest pb-1">Skills</h2>
                <div className="flex flex-wrap gap-2">
                    {data.profile?.skills?.length > 0 ? (
                        data.profile.skills.map(s => (
                            <span key={s} className="bg-gray-100 border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-800 rounded-sm">
                                {s}
                            </span>
                        ))
                    ) : (
                        <p className="text-sm text-gray-500 italic">No skills added yet.</p>
                    )}
                </div>
            </section>

            {data.profile?.languages?.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-lg font-bold border-b border-black mb-4 uppercase tracking-widest pb-1">Languages</h2>
                    <div className="flex flex-wrap gap-4 text-sm font-semibold">
                        {data.profile.languages.map((lang, idx) => (
                            <span key={idx}>{lang}</span>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default TemplateOne;
