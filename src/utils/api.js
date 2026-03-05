import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5001/api',
});

// Add token to requests
api.interceptors.request.use((config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user?.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
});

export const authAPI = {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (data) => api.post('/auth/register', data),
    getProfile: () => api.get('/auth/profile'),
    updateProfile: (data) => api.put('/auth/profile', data),
};

export const resumeAPI = {
    upload: (formData) => api.post('/resumes/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    optimize: (data) => api.post('/resumes/optimize', data),
    getHistory: () => api.get('/resumes/history'),
    generateSummary: (data) => api.post('/resumes/generate-summary', data),
};

export const jobAPI = {
    getJobs: (params) => api.get('/jobs', { params }),
    getJobById: (id) => api.get(`/jobs/${id}`),
    applyToJob: (id, data = {}) => api.post(`/jobs/${id}/apply`, data),
    createJob: (data) => api.post('/jobs', data),
    deleteJob: (id) => api.delete(`/jobs/${id}`),
    getApplicants: (jobId) => api.get(`/jobs/${jobId}/applicants`),
    getAllApplicants: () => api.get('/jobs/applicants/all'),
    getStats: () => api.get('/jobs/stats'),
    updateApplicationStatus: (id, status, schedule = null) => api.patch(`/jobs/applications/${id}/status`, { status, schedule }),
};

export const adminAPI = {
    getStats: () => api.get('/admin/stats'),
    getUsers: () => api.get('/admin/users'),
    getCompanies: () => api.get('/admin/companies'),
    deleteUser: (id) => api.delete(`/admin/users/${id}`),
    getFeedback: () => api.get('/admin/feedback'),
    replyFeedback: (id, reply) => api.post(`/admin/feedback/${id}/reply`, { reply }),
    getBlogs: () => api.get('/admin/blogs'),
    createBlog: (data) => api.post('/admin/blogs', data),
    updateBlog: (id, data) => api.put(`/admin/blogs/${id}`, data),
    deleteBlog: (id) => api.delete(`/admin/blogs/${id}`),
};

export const feedbackAPI = {
    submitFeedback: (data) => api.post('/feedback', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    getUserFeedback: () => api.get('/feedback'),
    updateFeedback: (id, data) => api.put(`/feedback/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    deleteFeedback: (id) => api.delete(`/feedback/${id}`),
};

export const chatAPI = {
    getRooms: () => api.get('/chat/rooms'),
    getUnreadCount: () => api.get('/chat/unread'),
    getMessages: (applicationId) => api.get(`/chat/${applicationId}/messages`),
    sendMessage: (applicationId, data) => api.post(`/chat/${applicationId}/messages`, data),
};

export const blogsAPI = {
    getAllBlogs: () => api.get('/blogs'),
    createBlog: (data) => api.post('/blogs', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    updateBlog: (id, data) => api.put(`/blogs/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    deleteBlog: (id) => api.delete(`/blogs/${id}`),
    likeBlog: (id) => api.put(`/blogs/${id}/like`),
    dislikeBlog: (id) => api.put(`/blogs/${id}/dislike`),
    addComment: (id, data) => api.post(`/blogs/${id}/comment`, data),
    addReply: (blogId, commentId, data) => api.post(`/blogs/${blogId}/comment/${commentId}/reply`, data),
};

export default api;
