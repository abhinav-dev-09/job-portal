import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Download, Trash2, ImageIcon, Wand2, Loader2, RefreshCw } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import Sidebar from '../components/Sidebar';

const BackgroundRemover = () => {
    const [originalFile, setOriginalFile] = useState(null);
    const [originalPreview, setOriginalPreview] = useState(null);
    const [processedPreview, setProcessedPreview] = useState(null);
    const [loading, setLoading] = useState(false);

    const onDrop = useCallback(acceptedFiles => {
        const file = acceptedFiles[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                toast.error('File size must be less than 5MB');
                return;
            }
            setOriginalFile(file);
            setOriginalPreview(URL.createObjectURL(file));
            setProcessedPreview(null);
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] },
        multiple: false
    });

    const handleRemoveBackground = async () => {
        if (!originalFile) return;

        setLoading(true);
        const formData = new FormData();
        formData.append('image', originalFile);

        try {
            const response = await axios.post('/api/tools/remove-bg', formData, {
                responseType: 'blob'
            });

            const url = URL.createObjectURL(new Blob([response.data]));
            setProcessedPreview(url);
            toast.success('Background removed successfully!');
        } catch (error) {
            console.error('Processing failed:', error);
            toast.error('Failed to process image. Make sure the backend is running and supports AI processing.');
        } finally {
            setLoading(false);
        }
    };

    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = processedPreview;
        link.download = 'removed-bg.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleClear = () => {
        setOriginalFile(null);
        setOriginalPreview(null);
        setProcessedPreview(null);
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <div className="container" style={{ maxWidth: '900px', padding: '40px 20px' }}>
                    <div className="text-center mb-10" style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-dark)', marginBottom: '12px' }}>
                            AI Background Remover
                        </h1>
                        <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>
                            Upload an image and let our AI handle the transparency for you.
                        </p>
                    </div>

                    {!originalPreview ? (
                        <div
                            {...getRootProps()}
                            style={{
                                border: `2px dashed ${isDragActive ? 'var(--primary)' : 'var(--border)'}`,
                                borderRadius: '24px',
                                padding: '80px 40px',
                                textAlign: 'center',
                                background: isDragActive ? 'rgba(37, 99, 235, 0.05)' : 'var(--bg-soft)',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                boxShadow: isDragActive ? '0 0 20px rgba(37, 99, 235, 0.1)' : 'var(--shadow-sm)'
                            }}
                        >
                            <input {...getInputProps()} />
                            <div style={{ background: 'var(--primary)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'white' }}>
                                <Upload size={32} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Drag & Drop Image</h3>
                            <p style={{ color: 'var(--text-light)' }}>Supports JPG, PNG, WEBP (Max 5MB)</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
                            {/* Original Section */}
                            <div className="card" style={{ background: 'var(--bg-soft)', borderRadius: '24px', padding: '24px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)' }}>
                                <div className="flex justify-between items-center mb-4" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '700' }}>
                                        <ImageIcon size={20} color="var(--primary)" /> Original
                                    </h4>
                                    <button onClick={handleClear} style={{ color: '#ef4444', background: 'transparent', padding: '4px' }} title="Remove">
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                                <div style={{ borderRadius: '16px', overflow: 'hidden', aspectRatio: '1/1', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <img src={originalPreview} alt="Original" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                                </div>
                                {!processedPreview && (
                                    <button
                                        className="btn btn-primary w-full"
                                        style={{ marginTop: '20px', width: '100%' }}
                                        onClick={handleRemoveBackground}
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="animate-spin" size={20} />
                                                Processing AI...
                                            </>
                                        ) : (
                                            <>
                                                <Wand2 size={20} />
                                                Remove Background
                                            </>
                                        )}
                                    </button>
                                )}
                            </div>

                            {/* Processed Section */}
                            <div className="card" style={{ background: 'var(--bg-soft)', borderRadius: '24px', padding: '24px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
                                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '700', marginBottom: '16px' }}>
                                    <Wand2 size={20} color="var(--primary)" /> AI Result
                                </h4>
                                <div style={{
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    aspectRatio: '1/1',
                                    flex: 1,
                                    background: 'url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAMUlEQVQ4T2NkYGAQYcAP3uInB2P8BBLkh6ElSBAWBeMhcIIYjA1kfP8XHmABGgF/LI9AAAAAElFTkSuQmCC")',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    {processedPreview ? (
                                        <img src={processedPreview} alt="Processed" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                                    ) : (
                                        <div style={{ textAlign: 'center', color: 'var(--text-light)' }}>
                                            {loading ? (
                                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                                                    <Loader2 className="animate-spin lg-spinner" size={48} color="var(--primary)" />
                                                    <p>Removing background...</p>
                                                </div>
                                            ) : (
                                                <p>Result will appear here</p>
                                            )}
                                        </div>
                                    )}
                                </div>
                                {processedPreview && (
                                    <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                                        <button
                                            className="btn btn-primary"
                                            style={{ flex: 1 }}
                                            onClick={handleDownload}
                                        >
                                            <Download size={20} /> Download PNG
                                        </button>
                                        <button
                                            className="btn btn-secondary"
                                            onClick={() => setProcessedPreview(null)}
                                            style={{ padding: '12px' }}
                                        >
                                            <RefreshCw size={20} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default BackgroundRemover;
