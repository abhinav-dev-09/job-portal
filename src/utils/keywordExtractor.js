export const extractKeywords = (text) => {
    if (!text) return [];

    // Basic list of common industry keywords to look for
    const keywords = ['react', 'node', 'python', 'javascript', 'machine learning', 'nlp', 'sql', 'mongodb', 'docker', 'aws'];

    const lowerText = text.toLowerCase();
    return keywords.filter(kw => lowerText.includes(kw));
};
