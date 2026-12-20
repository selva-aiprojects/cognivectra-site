import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import storeAIImg from "../assets/generated/product-storeai.png";
import ProductLogo from "../components/ProductLogo";
import { trackEvent } from "../lib/analytics";
import { supabase } from "../lib/supabase";

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
};

const pricingPlans = [
    {
        name: "Basic",
        price: "$149",
        period: "month",
        description: "Perfect for small retail stores and boutiques",
        features: [
            "Up to 100 SKUs",
            "Basic inventory tracking",
            "Sales analytics dashboard",
            "Mobile app access",
            "Email support"
        ],
        highlighted: false
    },
    {
        name: "Professional",
        price: "$399",
        period: "month",
        description: "Ideal for growing retail chains and multi-store operations",
        features: [
            "Unlimited SKUs",
            "Advanced AI-powered inventory optimization",
            "Predictive sales forecasting",
            "Customer behavior analytics",
            "Multi-store management",
            "API access",
            "Priority support"
        ],
        highlighted: true
    },
    {
        name: "Enterprise",
        price: "Custom",
        period: "",
        description: "Tailored solutions for large retail enterprises",
        features: [
            "All Professional features",
            "Custom AI model training",
            "White-label mobile app",
            "Advanced supply chain integration",
            "Dedicated account manager",
            "On-premise deployment option",
            "Custom reporting and analytics"
        ],
        highlighted: false
    }
];

export default function StoreAIDetail() {
    const { hash } = useLocation();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [demoStatus, setDemoStatus] = useState(null);

    const handleQuickDemo = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setDemoStatus(null);
        const email = e.target.email.value;
        const org = e.target.organization.value;

        trackEvent('lead_generated', {
            type: 'quick_demo_detail',
            platform: 'storeai',
            organization: org
        }, 'CONVERSION');

        await supabase.from("chat_conversations").upsert([
            {
                user_name: "Quick Demo Lead",
                user_email: email,
                company: org,
                stage: "storeai",
                challenge: "(Quick Demo Inquiry from StoreAI Detail Page)",
                source: "product_storeai_detail",
                lead_score: "hot",
                updated_at: new Date().toISOString(),
            },
        ], { onConflict: "user_email" });

        setDemoStatus("Request received! Our team will contact you shortly.");
        e.target.reset();
        setIsSubmitting(false);
    };

    useEffect(() => {
        if (hash) {
            const id = hash.replace("#", "");
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        } else {
            window.scrollTo(0, 0);
        }
    }, [hash]);

    return (
        <main>
            <Helmet>
                <title>StoreAI | Enterprise GenAI for Retail Intelligence</title>
                <meta name="description" content="Production-ready GenAI platform for retail management. Optimize inventory, predict sales trends, and gain customer insights with our scalable AI platform." />
                <meta name="keywords" content="retail AI, smart inventory management, predictive analytics, StoreAI, retail tech automation" />
            </Helmet>
            {/* HERO */}
            <section className="hero-modern">
                <div className="hero-modern-inner">
                    <motion.div
                        className="hero-copy"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="hero-badge">Retail Intelligence</span>
                        <div className="flex items-center gap-4 mb-4">
                            <ProductLogo type="store" style={{ marginBottom: '1rem' }} />
                            <h1>StoreAI Platform</h1>
                        </div>
                        <div className="glass-panel" style={{ marginTop: '1.75rem', padding: '1.5rem', width: '100%', maxWidth: '500px' }}>
                            <h4 style={{ fontSize: '1.05rem', marginBottom: '0.85rem' }}>Request a Live Demo</h4>
                            <form onSubmit={handleQuickDemo} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                                <div className="product-demo-form" style={{ display: 'flex', gap: '0.75rem' }}>
                                    <input type="email" name="email" placeholder="Work Email" required className="contact-input" style={{ flex: 1 }} />
                                    <input type="text" name="organization" placeholder="Org" required className="contact-input" style={{ width: '140px' }} />
                                </div>
                                <button type="submit" disabled={isSubmitting} className="btn-primary" style={{ width: '100%' }}>
                                    {isSubmitting ? "Processing..." : "Schedule My Demo"}
                                </button>
                            </form>
                            {demoStatus ? (
                                <div className="form-status-banner" role="status" style={{ marginTop: '1rem' }}>
                                    {demoStatus}
                                </div>
                            ) : (
                                <p style={{ marginTop: '0.85rem', marginBottom: 0, fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                                    Deployment-ready instances available today.
                                </p>
                            )}
                        </div>

                        <div className="hero-cta" style={{ marginTop: '1.5rem' }}>
                            <Link to="/contact?product=storeai" className="btn">
                                Book Strategy Call
                            </Link>
                            <a
                                href="https://storeai-app.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-outline"
                            >
                                Try Live Demo ↗
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >           <div className="industry-visual glass-panel">
                            <img src={storeAIImg} alt="StoreAI Dashboard" className="w-full h-full object-cover rounded-xl" />
                        </div>
                    </motion.div>
                </div>
            </section >

            {/* KEY FEATURES */}
            < section className="services-modern" >
                <motion.div
                    className="section-header text-center"
                    {...fadeInUp}
                >
                    <span className="hero-badge">Smart Retail Features</span>
                    <h3>Transform Your Store Operations</h3>
                </motion.div>

                <div className="services-modern-grid">
                    {[
                        {
                            icon: "🤖",
                            title: "AI Inventory Management",
                            desc: "Automated stock tracking with predictive replenishment and optimization suggestions"
                        },
                        {
                            icon: "📊",
                            title: "Sales Forecasting",
                            desc: "Advanced machine learning models predict demand and optimize inventory levels"
                        },
                        {
                            icon: "👥",
                            title: "Customer Analytics",
                            desc: "Deep insights into customer behavior, preferences, and purchasing patterns"
                        },
                        {
                            icon: "📱",
                            title: "Mobile Management",
                            desc: "Complete store management from anywhere with our intuitive mobile app"
                        },
                        {
                            icon: "🔄",
                            title: "Supply Chain Sync",
                            desc: "Seamless integration with suppliers and automated purchase order generation"
                        },
                        {
                            icon: "📈",
                            title: "Real-time Dashboards",
                            desc: "Comprehensive analytics and reporting for data-driven decision making"
                        }
                    ].map((feature, i) => (
                        <motion.div
                            key={i}
                            className="service-modern-card glass-panel"
                            {...fadeInUp}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div className="service-icon-wrapper">{feature.icon}</div>
                            <h4>{feature.title}</h4>
                            <p>{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section >

            {/* PRICING */}
            < section id="pricing" className="services-modern" style={{ background: 'rgba(2, 6, 23, 0.5)' }
            }>
                <motion.div
                    className="section-header text-center"
                    {...fadeInUp}
                >
                    <span className="hero-badge">Pricing Plans</span>
                    <h3>Choose Your Retail Intelligence Level</h3>
                    <p style={{ color: "var(--text-secondary)", maxWidth: "700px", margin: "0 auto" }}>
                        Flexible pricing designed to grow with your retail business. Start with our 14-day free trial.
                    </p>
                </motion.div>

                <div className="services-modern-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
                    {pricingPlans.map((plan, i) => (
                        <motion.div
                            key={i}
                            className={`service-modern-card glass-panel ${plan.highlighted ? 'highlighted-plan' : ''}`}
                            {...fadeInUp}
                            transition={{ delay: i * 0.1 }}
                            style={{
                                border: plan.highlighted ? '2px solid var(--accent-primary)' : '1px solid rgba(255,255,255,0.1)',
                                position: 'relative'
                            }}
                        >
                            {plan.highlighted && (
                                <span className="hero-badge" style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)' }}>
                                    Most Popular
                                </span>
                            )}
                            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                                <h4 style={{ marginBottom: '0.5rem' }}>{plan.name}</h4>
                                <div style={{ fontSize: '2.75rem', fontWeight: '800', color: 'var(--accent-light)', fontVariantNumeric: 'tabular-nums' }}>
                                    {plan.price}
                                    {plan.period && <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/{plan.period}</span>}
                                </div>
                                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>{plan.description}</p>
                            </div>
                            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', flex: 1 }}>
                                {plan.features.map((feature, j) => (
                                    <li key={j} style={{ padding: '0.5rem 0', borderBottom: '1px solid var(--border-subtle)', fontSize: '0.9rem' }}>
                                        ✓ {feature}
                                    </li>
                                ))}
                            </ul>
                            <Link
                                to={`/contact?product=storeai&plan=${plan.name.toLowerCase()}`}
                                className={`btn ${plan.highlighted ? '' : 'btn-outline'}`}
                                style={{ width: '100%', textAlign: 'center' }}
                            >
                                {plan.name === 'Enterprise' ? 'Contact Sales' : 'Start Free Trial'}
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section >

            {/* CTA */}
            < section className="cta-modern" >
                <div className="container text-center">
                    <motion.div {...fadeInUp}>
                        <h3>Ready to Revolutionize Your Retail Operations?</h3>
                        <p className="mb-8">
                            Get a personalized demo and see how StoreAI can transform your store management and boost sales.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link to="/contact?product=storeai" className="btn">
                                Book Strategy Call
                            </Link>
                            <a
                                href="https://storeai-app.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-outline"
                            >
                                Try Live Platform
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section >
        </main >
    );
}
