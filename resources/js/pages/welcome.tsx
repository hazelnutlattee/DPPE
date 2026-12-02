
import { Head, Link } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';
import ThemeToggle from '@/components/ui/theme-toggle';
import { useEffect, useState } from 'react';
import { getCurrentUser, type User } from '@/lib/auth';

const features = [
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
                <line x1="8" y1="6" x2="21" y2="6"></line>
                <line x1="8" y1="12" x2="21" y2="12"></line>
                <line x1="8" y1="18" x2="21" y2="18"></line>
                <line x1="3" y1="6" x2="3.01" y2="6"></line>
                <line x1="3" y1="12" x2="3.01" y2="12"></line>
                <line x1="3" y1="18" x2="3.01" y2="18"></line>
            </svg>
        ),
        title: 'Plain-language breakdowns',
        description: 'Every request is explained twice — what the app can do, and why it matters for your privacy.',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                <path d="M2 12h20"></path>
            </svg>
        ),
        title: 'Risk scoring',
        description: 'Each permission and each application carries a clear risk level, from low through to high.',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
            </svg>
        ),
        title: 'Combined filtering',
        description: 'Search by name and filter by category or by the exact permission an application requests.',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
        ),
        title: 'Community reviews',
        description: 'Submit your own privacy notes and follow their review status from your personal dashboard.',
    },
];

const steps = [
    {
        number: '01',
        title: 'Browse the Directory',
        description:
            'Explore different application scenarios and find the application you want to understand.',
    },
    {
        number: '02',
        title: 'Read the Breakdown',
        description:
            'Review permission requests, their purposes and the associated privacy risk levels.',
    },
    {
        number: '03',
        title: 'Share Your Review',
        description:
            'Read community feedback or submit your own review to help other users.',
    },
];

export default function Welcome() {
    const [user, setUser] = useState<User | null>(null);
    const [showNotice, setShowNotice] = useState(false);

    useEffect(() => {
        // Check Local Storage login status
        const currentUser = getCurrentUser();
        setUser(currentUser);

        // Check simulation notice
        const noticeAccepted = localStorage.getItem('dppe_notice_accepted');

        if (!noticeAccepted) {
            setShowNotice(true);
        }
    }, []);

    const handleAcceptNotice = () => {
        localStorage.setItem('dppe_notice_accepted', 'true');
        setShowNotice(false);
    };

    return (
        <>
            <Head title="DPPE - Digital Privacy Permission Explorer" />

            {/* SIMULATION NOTICE POP-UP */}
            {showNotice && (
                <div className="simulation-modal-overlay">
                    <div className="simulation-modal">
                        <div className="simulation-modal-icon">
                            ⚠️
                        </div>

                        <h2>Simulation Notice</h2>

                        <p className="simulation-modal-intro">
                            Before you start exploring DPPE, please read
                            the following notice.
                        </p>

                        <div className="simulation-modal-content">
                            <p>
                                DPPE is an educational simulation platform
                                that uses fictional applications and
                                simulated permission requests.
                            </p>

                            <p>
                                It does not access your actual camera,
                                microphone, location, or notifications,
                                or collect your device data.
                            </p>

                            <p>
                                All Allow and Deny choices are for
                                demonstration purposes only. They do not
                                grant or revoke real device permissions.
                            </p>
                        </div>

                        <button
                            className="simulation-modal-button"
                            onClick={handleAcceptNotice}
                        >
                            I Understand — Continue
                        </button>
                    </div>
                </div>
            )}

            <div className="dppe-page">

                {/* NAVIGATION */}
                <header className="dppe-navbar sticky top-0 z-50">
                    <div className="dppe-nav-inner">

                        <Link href="/" className="dppe-brand">
                            <span className="dppe-brand-icon">◈</span>
                            <span>
                                DPPE
                                <small>Digital Privacy Explorer</small>
                            </span>
                        </Link>

                        <nav className="dppe-nav-links">
                            <Link href="/">
                                Home
                            </Link>

                            <Link href="/scenarios">
                                Scenario Directory
                            </Link>

                            <Link href="/scenario-details">
                                Scenario Details
                            </Link>

                            <Link href="/permission-workbench">
                                Permission Workbench
                            </Link>

                            <Link href="/my-reviews">
                                My Reviews
                            </Link>

                            <Link href="/about">
                                About & Help
                            </Link>
                        </nav>

                        <div className="dppe-nav-actions">
                            <ThemeToggle />

                            {user ? (
                                <Link href={dashboard()} className="dppe-button">
                                    Dashboard <span>→</span>
                                </Link>
                            ) : (
                                <>
                                    <Link href={login()} className="dppe-login">
                                        Log in
                                    </Link>

                                    <Link href={register()} className="dppe-button">
                                        Get Started <span>→</span>
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                <main>

                    {/* HERO / LEARNING PURPOSE */}
                    <section className="dppe-hero" id="home">
                        <div className="dppe-hero-inner">
                            <div className="dppe-hero-content">

                                <div className="dppe-eyebrow">
                                    <span className="dppe-live-dot"></span>
                                    DIGITAL PRIVACY TRANSPARENCY
                                </div>

                                <h1>
                                    See what an app really <br className="hidden-mobile" />
                                    asks for before you <br className="hidden-mobile" />
                                    install it
                                </h1>

                                <p className="dppe-hero-description">
                                    Understand application permissions, discover
                                    potential privacy risks and make smarter
                                    decisions about your digital privacy.
                                </p>

                                <div className="dppe-hero-buttons">
                                    <Link href="/scenarios" className="dppe-button">
                                        Explore Scenarios
                                        <span>→</span>
                                    </Link>

                                    <a href="#about" className="dppe-secondary-button">
                                        Learn More
                                    </a>
                                </div>

                                <div className="dppe-hero-note">
                                    <span>✓</span>
                                    Make informed decisions. Stay privacy-aware.
                                </div>

                            </div>
                        </div>
                    </section>

                    {/* REVIEWED COUNT */}
                    <section className="dppe-stats-box">
                        <div className="dppe-stats-box-inner">
                            <div className="dppe-stat-card">
                                <strong>0</strong>
                                <span>Reviews Submitted</span>
                            </div>
                        </div>
                    </section>

                    {/* ABOUT THE EXPLORER */}
                    <section className="dppe-section dppe-about" id="about">
                        <div className="dppe-section-inner dppe-about-grid">

                            <div className="dppe-about-visual">
                                <div className="dppe-about-card">

                                    <div className="dppe-about-card-top">
                                        <span className="dppe-about-shield">◈</span>
                                        <span className="dppe-about-tag">PRIVACY FIRST</span>
                                    </div>

                                    <div className="dppe-about-visual-title">
                                        Your privacy.
                                        <br />
                                        Your decision.
                                    </div>

                                    <div className="dppe-about-check">
                                        <span>✓</span>
                                        Understand permissions
                                    </div>

                                    <div className="dppe-about-check">
                                        <span>✓</span>
                                        Identify potential risks
                                    </div>

                                    <div className="dppe-about-check">
                                        <span>✓</span>
                                        Make informed choices
                                    </div>

                                    <div className="dppe-about-decoration decoration-one"></div>
                                    <div className="dppe-about-decoration decoration-two"></div>

                                </div>
                            </div>

                            <div className="dppe-about-content">

                                <div className="dppe-eyebrow">
                                    ABOUT THE EXPLORER
                                </div>

                                <h2>
                                    Understand permissions.
                                    <span> Protect your privacy.</span>
                                </h2>

                                <p>
                                    Digital Privacy Permission Explorer (DPPE)
                                    is designed to help users understand the
                                    permissions requested by different
                                    applications.
                                </p>

                                <p>
                                    Instead of accepting permission requests
                                    without understanding them, users can
                                    explore what information an application
                                    may access and identify potential privacy
                                    concerns.
                                </p>

                                <a href="#features" className="dppe-text-link">
                                    Discover what DPPE offers <span>→</span>
                                </a>

                            </div>
                        </div>
                    </section>

                    {/* WHAT THE EXPLORER DOES */}
                    <section className="dppe-section dppe-features-new" id="features">
                        <div className="dppe-section-inner">

                            <div className="dppe-features-header">
                                <div className="dppe-eyebrow-badge">
                                    WHAT THE EXPLORER DOES
                                </div>

                                <h2>
                                    A clear view of every permission request
                                </h2>

                                <p>
                                    Instead of a wall of technical warnings,
                                    each scenario shows the four permissions
                                    an app asks for, what that access actually
                                    allows, and how much it exposes about you.
                                </p>
                            </div>

                            <div className="dppe-features-grid-new">
                                {features.map((feature, index) => (
                                    <article className="dppe-feature-card" key={index}>
                                        <div className="dppe-feature-icon-box">
                                            {feature.icon}
                                        </div>

                                        <h3>{feature.title}</h3>
                                        <p>{feature.description}</p>
                                    </article>
                                ))}
                            </div>

                        </div>
                    </section>

                    {/* SIMPLE AND STRAIGHTFORWARD */}
                    <section className="dppe-section dppe-how" id="how-it-works">
                        <div className="dppe-section-inner">

                            <div className="dppe-section-heading">
                                <div className="dppe-eyebrow">
                                    SIMPLE AND STRAIGHTFORWARD
                                </div>

                                <h2>How DPPE works</h2>

                                <p>
                                    Three simple steps to make better
                                    application privacy decisions.
                                </p>
                            </div>

                            <div className="dppe-steps">
                                {steps.map((step) => (
                                    <div className="dppe-step" key={step.number}>

                                        <div className="dppe-step-number">
                                            {step.number}
                                        </div>

                                        <h3>{step.title}</h3>
                                        <p>{step.description}</p>

                                    </div>
                                ))}
                            </div>

                        </div>
                    </section>

                    {/* EXPLORE SCENARIOS CTA */}
                    <section className="dppe-cta-section">
                        <div className="dppe-cta">

                            <div className="dppe-cta-glow"></div>

                            <div className="dppe-cta-content">

                                <div className="dppe-cta-badge">
                                    START EXPLORING
                                </div>

                                <h2>
                                    Know what an app asks for before you tap install
                                </h2>

                                <p>
                                    Open the scenario directory, read each
                                    permission request in plain language,
                                    and add your own privacy review.
                                </p>

                                <div className="dppe-cta-buttons">

                                    <Link href="/scenarios" className="dppe-cta-btn-white">
                                        Open the scenario directory <span>→</span>
                                    </Link>

                                    <Link href="/about" className="dppe-cta-btn-outline">
                                        Learn how permissions work
                                    </Link>

                                </div>
                            </div>
                        </div>
                    </section>

                </main>

                {/* FOOTER */}
                <footer className="dppe-footer">
                    <div className="dppe-footer-inner">

                        {/* BRAND & DESCRIPTION */}
                        <div className="dppe-footer-brand">

                            <Link href="/" className="dppe-brand">
                                <span className="dppe-brand-icon">◈</span>
                                <span>
                                    DPPE
                                    <small>Digital Privacy Explorer</small>
                                </span>
                            </Link>

                            <p>
                                A transparency platform that explains the permission
                                requests behind everyday mobile apps — what each
                                one allows, and how risky it really is.
                            </p>

                        </div>

                        {/* EXPLORE */}
                        <div className="dppe-footer-links">
                            <strong>EXPLORE</strong>

                            <Link href="/">
                                Home
                            </Link>

                            <Link href="/scenarios">
                                Scenario directory
                            </Link>

                            <Link href="/my-reviews">
                                My reviews
                            </Link>
                        </div>

                        {/* LEARN */}
                        <div className="dppe-footer-links">
                            <strong>LEARN</strong>

                            <Link href="/about">
                                About the project
                            </Link>

                            <Link href="/about#permission-guide">
                                Permission guide
                            </Link>

                            <Link href="/about#faq">
                                Frequently asked questions
                            </Link>
                        </div>

                        {/* RISK LEVELS */}
                        <div className="dppe-footer-risk-levels">
                            <strong>RISK LEVELS</strong>

                            <div className="dppe-risk-item">
                                <span className="dot dot-low"></span>
                                Low — minimal exposure
                            </div>

                            <div className="dppe-risk-item">
                                <span className="dot dot-moderate"></span>
                                Moderate — worth reviewing
                            </div>

                            <div className="dppe-risk-item">
                                <span className="dot dot-elevated"></span>
                                Elevated — limited access
                            </div>

                            <div className="dppe-risk-item">
                                <span className="dot dot-high"></span>
                                High — broad personal access
                            </div>
                        </div>

                    </div>

                    {/* FOOTER BOTTOM */}
                    <div className="dppe-footer-bottom">
                        <span>
                            © {new Date().getFullYear()} DPPE · Digital Privacy Explorer.
                        </span>

                        <span>
                            All applications shown are fictional and created
                            for demonstration purposes.
                        </span>
                    </div>

                </footer>

            </div>
        </>
    );
}
