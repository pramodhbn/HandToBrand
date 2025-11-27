import React from 'react';

const HowItWorks = () => {
    const steps = [
        {
            number: "01",
            title: "Upload Sample",
            description: "Submit a handwriting sample (A4 page, 200+ words about yourself)"
        },
        {
            number: "02",
            title: "AI Analysis",
            description: "Our system analyzes your handwriting patterns and traits"
        },
        {
            number: "03",
            title: "Get Your Report",
            description: "Receive a comprehensive profile and brand identity guide"
        },
        {
            number: "04",
            title: "Build Your Brand",
            description: "Use insights to create authentic social media presence"
        }
    ];

    return (
        <section id="how-it-works" style={{ padding: 'var(--spacing-xl) 0', background: 'var(--color-bg)' }}>
            <div className="container">
                <div className="section-title">
                    <h2>How It Works</h2>
                    <p>Four simple steps to discover your authentic brand</p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: 'var(--spacing-md)',
                    position: 'relative'
                }}>
                    {steps.map((step, index) => (
                        <div key={index} style={{ textAlign: 'center', position: 'relative' }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                background: '#3e2b26',
                                color: '#d4af37',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.25rem',
                                fontWeight: 'bold',
                                margin: '0 auto var(--spacing-sm)',
                                position: 'relative',
                                zIndex: 2
                            }}>
                                {step.number}
                            </div>

                            {index < steps.length - 1 && (
                                <div style={{
                                    position: 'absolute',
                                    top: '30px',
                                    left: '50%',
                                    width: '100%',
                                    height: '1px',
                                    background: '#e6e1d6',
                                    zIndex: 1,
                                    display: 'none' // Hide on mobile, show on desktop via media query if needed
                                }} className="step-connector" />
                            )}

                            <h3 style={{ fontSize: '1.1rem', marginBottom: 'var(--spacing-xs)' }}>{step.title}</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
