import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { blogsAPI } from '../utils/api';
import { toast } from 'react-hot-toast';
import {
    Loader2, Heart, MessageSquare, Share2, Search,
    BookOpen, Trash2, Edit2, Upload, TrendingUp,
    Users, MoreHorizontal, Bookmark, Hash
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CommunityBlogs = () => {
    const { user } = useAuth();
    const currentUser = user?.user || user;

    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [blogForm, setBlogForm] = useState({ title: '', description: '', tags: '' });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        try {
            const res = await blogsAPI.getAllBlogs();
            setBlogs(res.data);
        } catch (err) {
            toast.error('Failed to load blogs');
        } finally {
            setLoading(false);
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleBlogSubmit = async (e) => {
        e.preventDefault();
        if (!blogForm.title.trim() || !blogForm.description.trim()) {
            toast.error("Title and Content are required");
            return;
        }

        setSubmitting(true);
        try {
            const formData = new FormData();
            formData.append('title', blogForm.title);
            formData.append('content', blogForm.description);
            if (blogForm.tags) formData.append('tags', blogForm.tags);
            if (imageFile) formData.append('image', imageFile);

            await blogsAPI.createBlog(formData);
            toast.success('Thought shared with the community!');

            setBlogForm({ title: '', description: '', tags: '' });
            setImageFile(null);
            setImagePreview(null);
            fetchBlogs();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to save blog');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteBlog = async (id) => {
        if (!window.confirm('Remove this post?')) return;
        try {
            await blogsAPI.deleteBlog(id);
            toast.success('Post removed');
            fetchBlogs();
        } catch (err) {
            toast.error('Failed to delete blog');
        }
    };

    const handleLike = async (id) => {
        try {
            const res = await blogsAPI.likeBlog(id);
            setBlogs(prev => prev.map(b => b._id === id ? res.data : b));
        } catch (err) {
            toast.error('Action failed');
        }
    };

    const getImageUrl = (path) => path ? `http://localhost:5001${path}` : null;

    if (loading) return (
        <div className="flex justify-center items-center min-h-screen bg-[#F7F9F9]">
            <Loader2 className="animate-spin text-blue-500" size={40} />
        </div>
    );

    return (
        <div className="min-h-screen bg-[#F7F9F9] font-sans">
            {/* Header / Navbar */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 flex justify-center w-full">
                <div className="max-w-[1300px] w-full flex justify-between items-center px-4 h-16">
                    <Link to="/dashboard" className="flex items-center gap-2 group">
                        <div className="bg-blue-600 p-2 rounded-xl group-hover:scale-110 transition duration-300">
                            <BookOpen size={20} className="text-white" />
                        </div>
                        <span className="text-xl font-black text-gray-900 tracking-tighter">NextGen<span className="text-blue-600">Feed</span></span>
                    </Link>

                    <div className="hidden md:flex items-center flex-1 max-w-xl mx-8 relative">
                        <Search className="absolute left-4 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Explore the community..."
                            className="w-full bg-gray-100 border-none rounded-full py-2.5 pl-12 pr-4 text-sm focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all outline-none font-medium"
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="hidden sm:flex text-gray-500 hover:text-blue-600 p-2 transition">
                            <Bookmark size={22} />
                        </button>
                        <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold ring-2 ring-blue-50 cursor-pointer">
                            {currentUser?.name?.[0]?.toUpperCase()}
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-[1300px] mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Main Feed Section */}
                    <div className="flex-1 min-w-0">

                        {/* Compose Post (Create Blog) */}
                        {currentUser?.role === 'seeker' && (
                            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-8 transition hover:shadow-md">
                                <form onSubmit={handleBlogSubmit} className="space-y-4">
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gray-100 shrink-0 flex items-center justify-center font-bold text-gray-500 overflow-hidden">
                                            {currentUser?.name?.[0]?.toUpperCase()}
                                        </div>
                                        <div className="flex-1 space-y-3">
                                            <input
                                                type="text"
                                                placeholder="Give it a title..."
                                                className="w-full text-lg font-bold text-gray-900 border-none focus:ring-0 placeholder:text-gray-400 p-0"
                                                value={blogForm.title}
                                                onChange={e => setBlogForm({ ...blogForm, title: e.target.value })}
                                            />
                                            <textarea
                                                placeholder="What's happening in your career?"
                                                className="w-full text-base text-gray-600 border-none focus:ring-0 placeholder:text-gray-400 p-0 min-h-[100px] resize-none"
                                                value={blogForm.description}
                                                onChange={e => setBlogForm({ ...blogForm, description: e.target.value })}
                                            />

                                            {imagePreview && (
                                                <div className="relative rounded-2xl overflow-hidden border border-gray-100">
                                                    <img src={imagePreview} alt="Preview" className="w-full h-auto max-h-96 object-cover" />
                                                    <button
                                                        type="button"
                                                        onClick={() => { setImageFile(null); setImagePreview(null); }}
                                                        className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full hover:bg-black transition"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                                        <div className="flex gap-1 items-center">
                                            <label className="p-2 text-blue-500 hover:bg-blue-50 rounded-full transition cursor-pointer">
                                                <Upload size={20} />
                                                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                                            </label>
                                            <button type="button" className="p-2 text-blue-500 hover:bg-blue-50 rounded-full transition">
                                                <Hash size={20} />
                                            </button>
                                            <input
                                                type="text"
                                                placeholder="Tags (comma separated)"
                                                className="text-xs font-bold text-blue-600 border-none focus:ring-0 bg-transparent py-0 w-32"
                                                value={blogForm.tags}
                                                onChange={e => setBlogForm({ ...blogForm, tags: e.target.value })}
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={submitting}
                                            className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition flex items-center gap-2 disabled:opacity-50"
                                        >
                                            {submitting && <Loader2 size={16} className="animate-spin" />}
                                            Publish
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* Feed Grid */}
                        {blogs.length === 0 ? (
                            <div className="bg-white rounded-3xl p-16 text-center border border-gray-100">
                                <TrendingUp size={48} className="mx-auto text-gray-200 mb-4" />
                                <h3 className="text-xl font-bold text-gray-900">Be the first to post!</h3>
                                <p className="text-gray-500 mt-1">Start the conversation in the communityhub.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {blogs.map(blog => {
                                    const isAuthor = blog.author?._id === currentUser?.id || blog.author?._id === currentUser?._id;
                                    const hasLiked = blog.likes?.includes(currentUser?.id || currentUser?._id);

                                    return (
                                        <div key={blog._id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-xl hover:-translate-y-1 transition duration-500">
                                            {/* Image with zoom effect */}
                                            {blog.image && (
                                                <div className="h-56 overflow-hidden relative">
                                                    <img src={getImageUrl(blog.image)} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" alt={blog.title} />
                                                    <div className="absolute top-4 left-4">
                                                        <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-blue-600 shadow-sm">
                                                            Featured
                                                        </span>
                                                    </div>
                                                </div>
                                            )}

                                            <div className="p-6 flex-1 flex flex-col">
                                                <div className="flex justify-between items-start mb-3">
                                                    <h3 className="text-xl font-extrabold text-gray-900 leading-tight line-clamp-2" title={blog.title}>{blog.title}</h3>
                                                    {isAuthor && (
                                                        <button onClick={() => handleDeleteBlog(blog._id)} className="text-gray-300 hover:text-red-500 p-1 transition">
                                                            <Trash2 size={16} />
                                                        </button>
                                                    )}
                                                </div>

                                                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-6">{blog.content}</p>

                                                {/* Author Info */}
                                                <div className="flex items-center gap-3 mb-6 bg-gray-50 p-3 rounded-2xl border border-gray-50">
                                                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs ring-2 ring-white overflow-hidden">
                                                        {blog.author?.name?.[0]?.toUpperCase()}
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-bold text-gray-900 tracking-tight">{blog.author?.name}</span>
                                                        <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1 uppercase">
                                                            {new Date(blog.createdAt).toLocaleDateString()} • {blog.author?.role || 'Seeker'}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Interactions */}
                                                <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
                                                    <button onClick={() => handleLike(blog._id)} className={`flex items-center gap-2 text-sm font-bold transition ${hasLiked ? 'text-rose-500' : 'text-gray-400 hover:text-rose-500'}`}>
                                                        <Heart size={20} className={hasLiked ? 'fill-current' : ''} /> {blog.likes?.length || 0}
                                                    </button>
                                                    <button className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-blue-500 transition">
                                                        <MessageSquare size={20} /> {blog.comments?.length || 0}
                                                    </button>
                                                    <button className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-emerald-500 transition" onClick={() => toast.success('Link copied!')}>
                                                        <Share2 size={20} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Right Sidebar */}
                    <aside className="w-full lg:w-[350px] space-y-8 shrink-0">
                        {/* Search Bar (Mobile/Tablet visible if needed) */}
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                            <h3 className="text-lg font-black text-gray-900 mb-6 flex items-center gap-2">
                                <TrendingUp size={20} className="text-blue-600" />
                                Hot Topics
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {["#React", "#CareerAdvice", "#AI", "#WorkLife", "#Programming", "#Hiring"].map(tag => (
                                    <span key={tag} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 text-gray-600 hover:text-blue-600 rounded-full text-xs font-bold border border-gray-100 transition cursor-pointer">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <button className="w-full mt-6 py-2 text-sm font-bold text-blue-600 hover:bg-blue-50 rounded-xl transition">
                                Show more
                            </button>
                        </div>

                        {/* Top Experts */}
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                            <h3 className="text-lg font-black text-gray-900 mb-6 flex items-center gap-2">
                                <Users size={20} className="text-indigo-600" />
                                Top Contributors
                            </h3>
                            <div className="space-y-4">
                                {[
                                    { name: "Dev Ash", sub: "Senior Architect", color: "bg-purple-100 text-purple-600" },
                                    { name: "Tech Sarah", sub: "Frontend Lead", color: "bg-blue-100 text-blue-600" },
                                    { name: "John Code", sub: "Fullstack Expert", color: "bg-emerald-100 text-emerald-600" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between group cursor-pointer">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center font-black text-xs`}>
                                                {item.name[0]}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-extrabold text-gray-900 group-hover:text-blue-600 transition tracking-tight">{item.name}</span>
                                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{item.sub}</span>
                                            </div>
                                        </div>
                                        <button className="px-4 py-1.5 bg-gray-900 text-white text-[10px] font-black rounded-full hover:bg-blue-600 transition uppercase tracking-widest">
                                            Follow
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Footer Lite */}
                        <div className="px-6 space-y-2">
                            <div className="flex flex-wrap gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                <a href="#" className="hover:text-blue-600 transition">About</a>
                                <a href="#" className="hover:text-blue-600 transition">Privacy</a>
                                <a href="#" className="hover:text-blue-600 transition">Terms</a>
                                <a href="#" className="hover:text-blue-600 transition">Cookies</a>
                            </div>
                            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">© 2026 NextGen Community</p>
                        </div>
                    </aside>

                </div>
            </div>
        </div>
    );
};

export default CommunityBlogs;
