export const calculateATSScore = (resumeText, jobDescription) => {
    if (!resumeText || !jobDescription) return 0;

    const resumeWords = new Set(resumeText.toLowerCase().match(/\b(\w+)\b/g));
    const jobWords = jobDescription.toLowerCase().match(/\b(\w+)\b/g);

    const matches = jobWords.filter(word => resumeWords.has(word));
    const score = (matches.length / jobWords.length) * 100;

    return Math.round(score);
};
