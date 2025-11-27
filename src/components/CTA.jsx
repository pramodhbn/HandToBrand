import React from 'react';

const CTA = () => {
    return (
        <section style={{ padding: 'var(--spacing-xl) 0', textAlign: 'center' }}>
            <div className="container">
                <h2 style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-sm)' }}>
                    Ready to Discover Your Brand?
                </h2>
                <p style={{
                    color: 'var(--color-text-secondary)',
                    marginBottom: 'var(--spacing-md)',
                    maxWidth: '600px',
                    margin: '0 auto var(--spacing-md)'
                }}>
                    Start with a free analysis and unlock your authentic personal brand
                </p>

                <button style={{
                    background: '#7a3e3e', // Reddish brown
                    color: 'white',
                    padding: '1rem 2.5rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}>
                    ⬆️ Upload Your Sample Now
                </button>
            </div>
        </section>
    );
};

export default CTA;
