import React from 'react';

const Hero = () => {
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
                    <div style={{
                        maxWidth: '600px',
                        margin: '0 auto',
                        background: 'var(--color-bg)',
                        border: '2px dashed var(--color-border)',
                        borderRadius: 'var(--radius-md)',
                        padding: 'var(--spacing-lg) var(--spacing-md)',
                        position: 'relative',
                        transition: 'border-color 0.2s'
                    }}
                        onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--color-accent)'}
                        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--color-border)'}
                    >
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

                        <button style={{
                            background: '#3e2b26',
                            color: '#fdfbf7',
                            padding: '0.75rem 2rem',
                            borderRadius: 'var(--radius-sm)',
                            fontWeight: 500,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            marginBottom: 'var(--spacing-sm)'
                        }}>
                            📄 Choose File
                        </button>

                        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', opacity: 0.7 }}>
                            Supported formats: JPG, PNG, WebP (Max 10MB)
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

