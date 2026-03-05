const TemplateThree = ({ data }) => {
    return (
        <div className="bg-white p-12 max-w-4xl mx-auto border-t-8 border-gray-800 font-mono">
            <div className="flex justify-between items-start mb-12">
                <div>
                    <h1 className="text-5xl font-black text-gray-900 mb-2">{data.personalInfo?.name}</h1>
                    <p className="text-xl text-gray-500 uppercase tracking-[0.3em]">Software Engineer</p>
                </div>
                <div className="text-right text-xs leading-loose text-gray-600">
                    <p>{data.personalInfo?.email}</p>
                    <p>{data.personalInfo?.phone}</p>
                    <p>{data.personalInfo?.linkedin}</p>
                </div>
            </div>

            <main className="space-y-12">
                <section>
                    <h2 className="text-2xl font-black mb-6 bg-gray-900 text-white inline-block px-4 py-1">EXPERIENCE</h2>
                    <div className="space-y-8">
                        {data.experience?.map((exp, i) => (
                            <div key={i}>
                                <div className="flex justify-between items-baseline mb-2">
                                    <h3 className="text-xl font-bold">{exp.title}</h3>
                                    <span className="text-sm font-bold bg-gray-100 px-2 py-1">{exp.duration}</span>
                                </div>
                                <div className="text-gray-600 mb-4">{exp.company}</div>
                                <p className="border-l-2 border-gray-200 pl-6 text-sm leading-relaxed">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-black mb-6 bg-gray-900 text-white inline-block px-4 py-1">SKILLS</h2>
                    <div className="flex flex-wrap gap-4">
                        {data.skills?.map(s => (
                            <span key={s} className="border-2 border-gray-900 px-4 py-2 font-bold hover:bg-gray-900 hover:text-white transition-colors cursor-default">
                                {s}
                            </span>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default TemplateThree;
