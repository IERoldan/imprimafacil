
import React, { useState, useEffect } from 'react';
import {
    hasConsented,
    getDefaultPreferences,
    getConsentPreferences,
    saveConsentPreferences,
    acceptAll,
    rejectAll,
    type ConsentPreferences,
} from '../services/cookieConsent';

type View = 'banner' | 'settings' | 'hidden';

const CookieConsent: React.FC = () => {
    const [view, setView] = useState<View>('hidden');
    const [visible, setVisible] = useState(false);
    const [prefs, setPrefs] = useState<ConsentPreferences>(getDefaultPreferences());

    useEffect(() => {
        if (!hasConsented()) {
            setView('banner');
            setTimeout(() => setVisible(true), 150);
        }
    }, []);

    const handleAcceptAll = () => {
        setVisible(false);
        setTimeout(() => {
            acceptAll();
            setView('hidden');
        }, 300);
    };

    const handleRejectAll = () => {
        setVisible(false);
        setTimeout(() => {
            rejectAll();
            setView('hidden');
        }, 300);
    };

    const handleOpenSettings = () => {
        // Load existing prefs if any, else defaults
        const existing = getConsentPreferences();
        setPrefs(existing || getDefaultPreferences());
        setView('settings');
    };

    const handleSaveSettings = () => {
        setVisible(false);
        setTimeout(() => {
            saveConsentPreferences(prefs);
            setView('hidden');
        }, 300);
    };

    if (view === 'hidden') return null;

    // Shared styles
    const overlayStyle: React.CSSProperties = {
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        alignItems: view === 'settings' ? 'center' : 'flex-end',
        justifyContent: 'center',
        background: view === 'settings' ? 'rgba(0,0,0,0.5)' : 'transparent',
        transition: 'background 0.3s',
        padding: view === 'settings' ? '16px' : 0,
    };

    // --- SETTINGS MODAL ---
    if (view === 'settings') {
        return (
            <div style={overlayStyle} onClick={(e) => { if (e.target === e.currentTarget) handleRejectAll(); }}>
                <div
                    style={{
                        background: '#fff',
                        borderRadius: '16px',
                        maxWidth: '520px',
                        width: '100%',
                        boxShadow: '0 8px 40px rgba(0,0,0,0.2)',
                        transform: visible ? 'scale(1)' : 'scale(0.95)',
                        opacity: visible ? 1 : 0,
                        transition: 'transform 0.3s ease-out, opacity 0.3s ease-out',
                    }}
                >
                    {/* Header */}
                    <div style={{ padding: '16px 20px 12px', borderBottom: '1px solid #eee' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                            <span className="material-symbols-outlined" style={{ color: '#E53935', fontSize: '20px' }}>cookie</span>
                            <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#1a1a2e' }}>Configuración de Cookies</h2>
                        </div>
                        <p style={{ margin: 0, fontSize: '12px', color: '#666', lineHeight: 1.4 }}>
                            Elegí qué cookies querés aceptar. Las esenciales son necesarias para que el sitio funcione.
                        </p>
                    </div>

                    {/* Categories */}
                    <div style={{ padding: '4px 0' }}>
                        {/* Essential — Always on */}
                        <CookieCategory
                            icon="lock"
                            title="Esenciales"
                            description="Necesarias para el funcionamiento del sitio. No se pueden desactivar."
                            checked={true}
                            disabled={true}
                        />

                        {/* Analytics */}
                        <CookieCategory
                            icon="analytics"
                            title="Analíticas"
                            description="Google Analytics — nos ayudan a entender cómo usás el sitio para mejorarlo."
                            checked={prefs.analytics}
                            onChange={(v) => setPrefs({ ...prefs, analytics: v })}
                        />

                        {/* Marketing */}
                        <CookieCategory
                            icon="campaign"
                            title="Marketing"
                            description="Facebook Pixel — permiten mostrarte anuncios relevantes en redes sociales."
                            checked={prefs.marketing}
                            onChange={(v) => setPrefs({ ...prefs, marketing: v })}
                        />
                    </div>

                    {/* Footer Buttons */}
                    <div style={{
                        padding: '12px 20px 16px',
                        display: 'flex',
                        gap: '10px',
                        borderTop: '1px solid #eee',
                    }}>
                        <button onClick={handleRejectAll} style={btnOutlineStyle}>
                            Rechazar todo
                        </button>
                        <button onClick={handleSaveSettings} style={btnPrimaryStyle}>
                            Guardar preferencias
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // --- INITIAL BANNER ---
    return (
        <div
            style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 60,
                transform: visible ? 'translateY(0)' : 'translateY(100%)',
                transition: 'transform 0.4s ease-out',
            }}
        >
            <div style={{
                background: 'rgba(17, 24, 39, 0.95)',
                backdropFilter: 'blur(12px)',
                borderTop: '1px solid rgba(255,255,255,0.1)',
                padding: '20px 24px',
            }}>
                <div className="max-w-5xl mx-auto" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {/* Text */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                        <span className="material-symbols-outlined" style={{ color: '#E53935', fontSize: '24px', marginTop: '2px', flexShrink: 0 }}>cookie</span>
                        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
                            Usamos <strong style={{ color: '#fff' }}>cookies</strong> para mejorar tu experiencia,
                            analizar el tráfico y personalizar anuncios.
                        </p>
                    </div>

                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                        <button onClick={handleOpenSettings} style={bannerBtnOutline}>
                            Configurar
                        </button>
                        <button onClick={handleAcceptAll} style={bannerBtnPrimary}>
                            Aceptar todas
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Toggle Component ---
interface CookieCategoryProps {
    icon: string;
    title: string;
    description: string;
    checked: boolean;
    disabled?: boolean;
    onChange?: (value: boolean) => void;
}

const CookieCategory: React.FC<CookieCategoryProps> = ({ icon, title, description, checked, disabled, onChange }) => {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '10px 20px',
            borderBottom: '1px solid #f3f3f3',
        }}>
            <span className="material-symbols-outlined" style={{ color: '#E53935', fontSize: '20px', flexShrink: 0 }}>
                {icon}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: '#1a1a2e' }}>{title}</p>
                <p style={{ margin: '1px 0 0', fontSize: '11px', color: '#888', lineHeight: 1.3 }}>{description}</p>
            </div>
            {/* Toggle */}
            <button
                onClick={() => !disabled && onChange?.(!checked)}
                disabled={disabled}
                style={{
                    width: '40px',
                    height: '22px',
                    borderRadius: '12px',
                    border: 'none',
                    background: checked ? '#E53935' : '#ddd',
                    position: 'relative',
                    cursor: disabled ? 'not-allowed' : 'pointer',
                    transition: 'background 0.2s',
                    flexShrink: 0,
                    opacity: disabled ? 0.6 : 1,
                }}
            >
                <span style={{
                    position: 'absolute',
                    top: '2px',
                    left: checked ? '20px' : '2px',
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    background: '#fff',
                    transition: 'left 0.2s',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                }} />
            </button>
        </div>
    );
};

// --- Button Styles ---

const bannerBtnOutline: React.CSSProperties = {
    padding: '10px 20px',
    fontSize: '14px',
    color: 'rgba(255,255,255,0.8)',
    border: '1px solid rgba(255,255,255,0.25)',
    borderRadius: '9999px',
    background: 'transparent',
    cursor: 'pointer',
    transition: 'all 0.2s',
};

const bannerBtnPrimary: React.CSSProperties = {
    padding: '10px 28px',
    fontSize: '14px',
    color: '#fff',
    fontWeight: 600,
    background: '#E53935',
    border: 'none',
    borderRadius: '9999px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 4px 12px rgba(229, 57, 53, 0.3)',
};

const btnOutlineStyle: React.CSSProperties = {
    flex: 1,
    padding: '12px 16px',
    fontSize: '14px',
    color: '#666',
    border: '1px solid #ddd',
    borderRadius: '10px',
    background: 'transparent',
    cursor: 'pointer',
    transition: 'all 0.2s',
};

const btnPrimaryStyle: React.CSSProperties = {
    flex: 1,
    padding: '12px 16px',
    fontSize: '14px',
    color: '#fff',
    fontWeight: 600,
    background: '#E53935',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 4px 12px rgba(229, 57, 53, 0.3)',
};

export default CookieConsent;
