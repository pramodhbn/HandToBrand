import React from 'react';

const SampleRequirements = () => {
    const requirements = [
        {
            title: "A4 size paper",
            description: "Standard letter size for clear visibility",
            icon: "📄"
        },
        {
            title: "200+ words minimum",
            description: "About yourself for personality insights",
            icon: "✍️"
        },
        {
            title: "Natural handwriting",
            description: "Write naturally, don't try to perfect it",
            icon: "🌿"
        }
    ];

    return (
        <section style={{
            padding: 'var(--spacing-xl) 0',
            background: '#3e2b26',
            color: '#fdfbf7'
        }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-lg)' }}>
                    <div style={{
                        fontSize: '2rem',
                        marginBottom: 'var(--spacing-xs)',
                        color: '#d4af37'
                    }}>
                        🪶
                    </div>
                    <h2 style={{
                        fontSize: '2.5rem',
                        marginBottom: 'var(--spacing-sm)',
                        color: '#fdfbf7'
                    }}>
                        Sample Requirements
                    </h2>
                    <p style={{ color: 'rgba(253, 251, 247, 0.7)', maxWidth: '600px', margin: '0 auto' }}>
                        For the most accurate analysis, please ensure your handwriting sample meets these criteria:
                    </p>
                </div>

                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: 'var(--spacing-md)'
                }}>
                    {requirements.map((req, index) => (
                        <div key={index} style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            padding: 'var(--spacing-md)',
                            borderRadius: 'var(--radius-sm)',
                            width: '300px',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '1rem'
                        }}>
                            <div style={{
                                color: '#d4af37',
                                fontSize: '1.25rem',
                                marginTop: '0.25rem'
                            }}>
                                {req.icon}
                            </div>
                            <div>
                                <h3 style={{
                                    fontSize: '1.1rem',
                                    marginBottom: '0.5rem',
                                    color: '#fdfbf7'
                                }}>
                                    {req.title}
                                </h3>
                                <p style={{
                                    fontSize: '0.9rem',
                                    color: 'rgba(253, 251, 247, 0.7)',
                                    lineHeight: 1.5
                                }}>
                                    {req.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SampleRequirements;
