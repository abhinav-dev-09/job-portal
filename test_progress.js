const user = {
    "profile": {
        "title": "node js developer",
        "summary": "dsdggghyjyjukihghiiooiioi",
        "phone": "1234567890",
        "address": "kannur",
        "linkedin": "https://linkedln/sam",
        "experience": [],
        "education": [
            {
                "degree": "bsc cs",
                "institution": "kannur",
                "duration": "2022-25",
                "gpa": "65",
                "_id": "69a681e0498fe35a61311177"
            }
        ],
        "skills": [
            "node",
            "react"
        ],
        "languages": [
            "english"
        ],
        "projects": [
            {
                "title": "job portal",
                "description": "gfghjkkoopiyyuuiiio",
                "projectLink": "https://demo.com",
                "githubLink": "https://github.com/sam",
                "_id": "69a681e0498fe35a61311176"
            }
        ]
    },
    "_id": "69a467a1ba60f780b8829e67",
    "name": "sam",
    "email": "sam@gmail.com",
    "role": "seeker"
};

const profileData = {
    name: user.name,
    email: user.email,
    ...(user.profile || {})
};
const fields = ['name', 'email', 'title', 'summary', 'phone', 'address', 'linkedin'];
const arrayFields = ['education', 'skills', 'languages', 'projects'];

if (profileData.experience && profileData.experience.length > 0) {
    arrayFields.push('experience');
}

let filled = 0;
fields.forEach(field => {
    let tf = (profileData[field] && String(profileData[field]).trim() !== '');
    if (!tf) console.log('failed string:', field, profileData[field]);
    if (tf) filled++;
});
arrayFields.forEach(field => {
    let tf = (profileData[field] && Array.isArray(profileData[field]) && profileData[field].length > 0);
    if (!tf) console.log('failed array:', field, profileData[field]);
    if (tf) filled++;
});

const totalFields = fields.length + arrayFields.length;
const p = totalFields === 0 ? 0 : Math.round((filled / totalFields) * 100);
console.log('Progress', p, filled, totalFields);

