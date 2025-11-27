import React from 'react';

const AnalysisResult = ({ result, onReset }) => {
    if (!result) return null;

    return (
        <section id="analysis-result" style={{ padding: 'var(--spacing-xl) 0', background: 'var(--color-bg)' }}>
            <div className="container">
                <div className="section-title">
                    <h2>Your Handwriting Profile</h2>
                    <p>Based on AI analysis of your sample</p>
                </div>

                <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
                    {/* Main Traits */}
                    <div className="glass-panel" style={{ padding: 'var(--spacing-md)' }}>
                        <h3 style={{ marginBottom: 'var(--spacing-sm)', color: '#d4af37' }}>Key Personality Traits</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {result.traits.map((trait, index) => (
                                <span key={index} style={{
                                    background: '#3e2b26',
                                    color: '#fdfbf7',
                                    padding: '0.5rem 1rem',
                                    borderRadius: 'var(--radius-full)',
                                    fontSize: '0.9rem'
                                }}>
                                    {trait}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Detailed Analysis */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-md)' }}>
                        <div className="glass-panel" style={{ padding: 'var(--spacing-md)' }}>
                            <h3 style={{ marginBottom: 'var(--spacing-sm)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span>🧠</span> Cognitive Style
                            </h3>
                            <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                                {result.cognitive}
                            </p>
                        </div>

                        <div className="glass-panel" style={{ padding: 'var(--spacing-md)' }}>
                            <h3 style={{ marginBottom: 'var(--spacing-sm)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span>⚡</span> Energy & Drive
                            </h3>
                            <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                                {result.energy}
                            </p>
                        </div>

                        <div className="glass-panel" style={{ padding: 'var(--spacing-md)' }}>
                            <h3 style={{ marginBottom: 'var(--spacing-sm)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span>🤝</span> Social Interaction
                            </h3>
                            <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                                {result.social}
                            </p>
                        </div>
                    </div>

                    {/* Brand Recommendation */}
                    <div className="glass-panel" style={{
                        padding: 'var(--spacing-md)',
                        background: 'linear-gradient(135deg, #3e2b26 0%, #2a1d15 100%)',
                        color: '#fdfbf7',
                        textAlign: 'center'
                    }}>
                        <h3 style={{ marginBottom: 'var(--spacing-xs)', color: '#d4af37' }}>Recommended Brand Archetype</h3>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--spacing-sm)' }}>
                            {result.archetype}
                        </div>
                        <p style={{ maxWidth: '600px', margin: '0 auto', opacity: 0.9 }}>
                            {result.archetypeDescription}
                        </p>
                    </div>
                </div>

                <div style={{ textAlign: 'center', marginTop: 'var(--spacing-lg)' }}>
                    <button onClick={onReset} className="btn-outline">
                        Analyze Another Sample
                    </button>
                </div>
            </div>
        </section>
    );
};

export default AnalysisResult;
