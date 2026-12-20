import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaPalette, FaCheck } from "react-icons/fa";

export default function ThemeSwitcher({ theme, setTheme }) {
    const [isOpen, setIsOpen] = useState(false);

    const themes = [
        { id: 'deep-tech', label: 'Deep Tech', color: '#6366f1' },
        { id: 'vibrant-blue', label: 'Vibrant Blue', color: '#0ea5e9' },
        { id: 'technical-emerald', label: 'Tech Emerald', color: '#10b981' },
        { id: 'sunset-glow', label: 'Sunset Glow', color: '#f59e0b' },
        { id: 'royal-amethyst', label: 'Royal Amethyst', color: '#8b5cf6' },
        { id: 'cyber-oasis', label: 'Cyber Oasis', color: '#d946ef' },
        { id: 'space-dark', label: 'Space Dark', color: '#71717a' },
    ];

    return (
        <div className="theme-switcher-wrapper">
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="nav-theme-trigger"
                aria-label="Switch Theme"
                aria-expanded={isOpen}
            >
                <FaPalette size={14} style={{ color: themes.find(t => t.id === theme)?.color || 'currentColor' }} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <div
                            style={{ position: 'fixed', inset: 0, zIndex: 998 }}
                            onClick={() => setIsOpen(false)}
                        />
                        <motion.div
                            className="theme-switcher-menu"
                            initial={{ opacity: 0, y: 8, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.97 }}
                            transition={{ duration: 0.16 }}
                        >
                            <div className="theme-switcher-title">
                                Select Experience
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                {themes.map((t) => (
                                    <button
                                        key={t.id}
                                        type="button"
                                        className={`theme-switcher-option ${theme === t.id ? 'active' : ''}`}
                                        onClick={() => {
                                            setTheme(t.id);
                                            setIsOpen(false);
                                        }}
                                    >
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: t.color, flexShrink: 0 }} />
                                            {t.label}
                                        </span>
                                        {theme === t.id && <FaCheck size={10} style={{ color: t.color }} />}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
