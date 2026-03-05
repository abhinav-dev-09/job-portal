const TemplateTwo = ({ data }) => {
    return (
        <div className="bg-[#f3f4f6] min-h-full p-0 flex font-sans">
            {/* Sidebar */}
            <div className="w-1/3 bg-[#1e293b] text-white p-8">
                <div className="w-24 h-24 bg-gray-400 rounded-full mb-8"></div>
                <h1 className="text-2xl font-bold mb-2">{data.personalInfo?.name}</h1>
                <p className="text-sm text-gray-400 mb-8 lowercase tracking-wider">{data.personalInfo?.phone}</p>

                <section className="mb-10">
                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">Contact</h2>
                    <div className="text-xs space-y-2">
                        <p>{data.personalInfo?.email}</p>
                        <p>{data.personalInfo?.address}</p>
                    </div>
                </section>

                <section>
                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">Skills</h2>
                    <div className="flex flex-col gap-2">
                        {data.skills?.map(s => (
                            <div key={s} className="w-full bg-slate-700 h-1 rounded-full relative overflow-hidden">
                                <div className="absolute inset-0 bg-blue-400 w-4/5"></div>
                                <span className="text-[10px] absolute -top-4 right-0">{s}</span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* Main Content */}
            <div className="w-2/3 bg-white p-12">
                <section className="mb-12">
                    <h2 className="text-xl font-bold text-slate-800 border-l-4 border-blue-500 pl-4 mb-6 uppercase tracking-widest">Experience</h2>
                    {data.experience?.map((exp, i) => (
                        <div key={i} className="mb-8 relative pl-6 border-l border-slate-200">
                            <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-blue-500"></div>
                            <h3 className="font-bold text-slate-900">{exp.title}</h3>
                            <div className="text-sm text-blue-600 font-semibold mb-2">{exp.company} • {exp.duration}</div>
                            <p className="text-sm text-slate-600 leading-relaxed">{exp.description}</p>
                        </div>
                    ))}
                </section>
            </div>
        </div>
    );
};

export default TemplateTwo;
