import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            background: '#3e2b26',
            padding: 'var(--spacing-md) 0',
            color: '#fdfbf7'
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '0.9rem'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                    <span style={{ color: '#d4af37' }}>🪶</span>
                    HandToBrand
                </div>

                <div style={{ color: 'rgba(253, 251, 247, 0.5)', fontSize: '0.8rem' }}>
                    © {new Date().getFullYear()} HandToBrand. Transform your handwriting into your personal brand.
                </div>
            </div>
        </footer>
    );
};

export default Footer;

