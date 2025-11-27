import React from 'react';

const Navbar = () => {
    return (
        <nav style={{
            padding: 'var(--spacing-sm) 0',
            borderBottom: '1px solid var(--color-border)',
            background: 'var(--color-bg)'
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                    <div className="logo" style={{
                        fontWeight: 700,
                        fontSize: '1.25rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        <span style={{ fontSize: '1.5rem' }}>🪶</span>
                        HandToBrand
                    </div>

                    <div className="links" style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                        <a href="#" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                            Home
                        </a>
                        <a href="#" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', color: 'var(--color-text-primary)' }}>
                            Dashboard
                        </a>
                        <a href="#" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', color: 'var(--color-text-primary)' }}>
                            Content Studio
                        </a>
                        <a href="#" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', color: 'var(--color-text-primary)' }}>
                            Pricing
                        </a>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: 'var(--spacing-sm)', alignItems: 'center' }}>
                    <a href="#" style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                        Settings
                    </a>
                    <a href="#" style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        Logout
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

