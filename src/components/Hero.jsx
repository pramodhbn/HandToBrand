import React, { useRef, useState } from 'react';

const Hero = ({ onUpload, isAnalyzing }) => {
    const fileInputRef = useRef(null);
    const [dragActive, setDragActive] = useState(false);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            onUpload(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            onUpload(e.target.files[0]);
        }
    };

    const onButtonClick = () => {
        fileInputRef.current.click();
    };

    return (
        <section style={{
            paddingTop: 'var(--spacing-lg)',
            paddingBottom: 'var(--spacing-xl)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <div className="animate-fade-in">
                    <div style={{
                        display: 'inline-block',
                        padding: '0.5rem 1rem',
                        background: '#e6e1d6',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        marginBottom: 'var(--spacing-md)',
                        color: 'var(--color-text-primary)'
                    }}>
                        ✨ AI-Powered Handwriting Analysis
                    </div>

                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        marginBottom: 'var(--spacing-sm)',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.1
                    }}>
                        Transform Your Handwriting <br />
                        <span style={{ color: '#5c4033' }}>Into Your Personal Brand</span>
                    </h1>

                    <p style={{
                        fontSize: '1.1rem',
                        color: 'var(--color-text-secondary)',
                        maxWidth: '600px',
                        margin: '0 auto var(--spacing-lg)',
                        lineHeight: 1.6
                    }}>
                        Discover your authentic personality, professional strengths, and create a
                        personal brand that truly represents who you are.
                    </p>

                    {/* Upload Box */}
                    <div
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        style={{
                            maxWidth: '600px',
                            margin: '0 auto',
                            background: dragActive ? '#f0f0f0' : 'var(--color-bg)',
                            border: `2px dashed ${dragActive ? 'var(--color-accent)' : 'var(--color-border)'}`,
                            borderRadius: 'var(--radius-md)',
                            padding: 'var(--spacing-lg) var(--spacing-md)',
                            position: 'relative',
                            transition: 'all 0.2s'
                        }}
                    >
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleChange}
                            style={{ display: 'none' }}
                        />

                        {isAnalyzing ? (
                            <div style={{ padding: '2rem 0' }}>
                                <div style={{
                                    fontSize: '2rem',
                                    marginBottom: '1rem',
                                    animation: 'spin 2s linear infinite'
                                }}>
                                    ⏳
                                </div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Analyzing your handwriting...</h3>
                                <p style={{ color: 'var(--color-text-secondary)' }}>This usually takes a few seconds.</p>
                                <style>{`
                                    @keyframes spin { 100% { transform: rotate(360deg); } }
                                `}</style>
                            </div>
                        ) : (
                            <>
                                <div style={{
                                    width: '64px',
                                    height: '64px',
                                    background: '#3e2b26',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto var(--spacing-md)',
                                    color: '#d4af37',
                                    fontSize: '1.5rem'
                                }}>
                                    ⬆️
                                </div>

                                <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-xs)' }}>
                                    Upload Your Handwriting Sample
                                </h3>

                                <p style={{
                                    color: 'var(--color-text-secondary)',
                                    fontSize: '0.9rem',
                                    marginBottom: 'var(--spacing-md)',
                                    maxWidth: '400px',
                                    marginLeft: 'auto',
                                    marginRight: 'auto'
                                }}>
                                    Drag and drop your image here, or click to browse. Ensure it's
                                    an A4 page with 200+ words about yourself.
                                </p>

                                <button
                                    onClick={onButtonClick}
                                    style={{
                                        background: '#3e2b26',
                                        color: '#fdfbf7',
                                        padding: '0.75rem 2rem',
                                        borderRadius: 'var(--radius-sm)',
                                        fontWeight: 500,
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        marginBottom: 'var(--spacing-sm)'
                                    }}
                                >
                                    📄 Choose File
                                </button>

                                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', opacity: 0.7 }}>
                                    Supported formats: JPG, PNG, WebP (Max 10MB)
                                </p>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
