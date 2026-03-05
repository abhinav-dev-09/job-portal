import { createContext, useContext, useState } from 'react';

const ResumeContext = createContext();

export const ResumeProvider = ({ children }) => {
    const [resumeData, setResumeData] = useState({
        personalInfo: {},
        experience: [],
        education: [],
        skills: [],
        projects: []
    });
    const [atsScore, setAtsScore] = useState(0);

    const updateResume = (newData) => {
        setResumeData(prev => ({ ...prev, ...newData }));
    };

    return (
        <ResumeContext.Provider value={{ resumeData, updateResume, atsScore, setAtsScore }}>
            {children}
        </ResumeContext.Provider>
    );
};

export const useResume = () => useContext(ResumeContext);
