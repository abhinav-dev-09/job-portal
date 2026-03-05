export const calculateProfileProgress = (data) => {
    if (!data) return 0;

    // Support both the full user object AND a plain profile object
    const profile = data.profile || data;
    const name = data.name || profile.name || '';
    const email = data.email || profile.email || '';

    const profileData = {
        name,
        email,
        ...profile
    };

    const fields = ['name', 'email', 'title', 'summary', 'phone', 'address', 'linkedin'];
    const arrayFields = ['education', 'skills', 'languages', 'projects'];

    // Conditional for experience: only counts if NOT a fresher (implicit in presence of data)
    // Or we can just count it if it's there. 
    // In our app, experience is required for 100% unless marked as fresher. 
    // Let's stick to the current logic: if experience exists, it must be filled.
    if (profileData.experience && Array.isArray(profileData.experience) && profileData.experience.length > 0) {
        arrayFields.push('experience');
    }

    let filled = 0;
    fields.forEach(field => {
        if (profileData[field] && String(profileData[field]).trim() !== '') filled++;
    });
    arrayFields.forEach(field => {
        if (profileData[field] && Array.isArray(profileData[field]) && profileData[field].length > 0) filled++;
    });

    const totalFields = fields.length + arrayFields.length;
    return totalFields === 0 ? 0 : Math.round((filled / totalFields) * 100);
};

export const checkIsProfileComplete = (data) => {
    return calculateProfileProgress(data) === 100;
};
