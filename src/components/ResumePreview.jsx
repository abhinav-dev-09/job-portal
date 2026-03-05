const ResumePreview = ({ data, template = 'TemplateOne' }) => {
    return (
        <div className="section-card p-0 overflow-hidden bg-white text-gray-900 min-h-[600px] shadow-2xl">
            <div className="p-12">
                <header className="border-b-2 border-gray-900 pb-6 mb-8 text-center">
                    <h1 className="text-4xl font-bold uppercase tracking-widest text-gray-900">{data.personalInfo?.name || 'Your Name'}</h1>
                    <p className="text-lg font-bold text-primary mt-1 uppercase tracking-wider">{data.title || 'Professional Title'}</p>
                    <div className="flex justify-center gap-4 mt-2 text-sm text-gray-600">
                        <span>{data.personalInfo?.email}</span>
                        <span>•</span>
                        <span>{data.personalInfo?.phone}</span>
                        <span>•</span>
                        <span>{data.personalInfo?.address}</span>
                    </div>
                </header>

                {data.summary && (
                    <section className="mb-8">
                        <h2 className="text-xl font-bold border-b border-gray-300 mb-3 pb-1 uppercase tracking-wider">Professional Summary</h2>
                        <p className="text-sm text-gray-700 leading-relaxed text-justify">{data.summary}</p>
                    </section>
                )}

                <section className="mb-8">
                    <h2 className="text-xl font-bold border-b border-gray-300 mb-4 pb-1 uppercase tracking-wider">Professional Experience</h2>
                    {data.experience?.map((exp, idx) => (
                        <div key={idx} className="mb-4">
                            <div className="flex justify-between font-bold text-gray-800">
                                <span>{exp.title}</span>
                                <span className="text-sm font-normal text-gray-500">{exp.duration}</span>
                            </div>
                            <div className="italic text-gray-700 text-sm mb-2">{exp.company}</div>
                            <p className="text-sm text-gray-700 leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </section>

                <section>
                    <h2 className="text-xl font-bold border-b border-gray-300 mb-4 pb-1 uppercase tracking-wider">Core Competencies</h2>
                    <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
                        {data.skills?.map((skill, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                                <span className="font-medium text-gray-700">{skill}</span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default ResumePreview;
