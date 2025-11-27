import React from 'react';

const Features = () => {
    const features = [
        {
            title: "Personality Profile",
            description: "Discover your cognitive, emotional, and energy patterns through handwriting analysis",
            icon: "📄"
        },
        {
            title: "Professional Strengths",
            description: "Understand your leadership style, decision making, and communication tendencies",
            icon: "⭐"
        },
        {
            title: "Brand Identity Guide",
            description: "Get personalized colors, typography, and visual identity recommendations",
            icon: "🎨"
        },
        {
            title: "Social Media Strategy",
            description: "Platform-specific content strategies tailored to your unique personality",
            icon: "🔗"
        }
    ];

    return (
        <section id="features" style={{ padding: 'var(--spacing-xl) 0', background: '#f3efe5' }}>
            <div className="container">
                <div className="section-title">
                    <h2>What You'll Discover</h2>
                    <p>
                        A comprehensive analysis that goes beyond personality to actionable brand insights
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: 'var(--spacing-md)'
                }}>
                    {features.map((feature, index) => (
                        <div key={index} style={{
                            padding: 'var(--spacing-md)',
                            background: 'var(--color-bg)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-sm)',
                            transition: 'transform 0.3s ease',
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{
                                fontSize: '1.5rem',
                                marginBottom: 'var(--spacing-sm)',
                                background: '#3e2b26',
                                color: '#d4af37',
                                width: '48px',
                                height: '48px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: 'var(--radius-sm)'
                            }}>
                                {feature.icon}
                            </div>
                            <h3 style={{ marginBottom: 'var(--spacing-xs)', fontSize: '1.1rem' }}>{feature.title}</h3>
                            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;

