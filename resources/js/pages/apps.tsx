import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { dashboard, login, register } from '@/routes';
import ThemeToggle from '@/components/ui/theme-toggle';

type AppScenario = {
    name: string;
    category: string;
    description: string;
    permissions: string[];
    risk: string;
};

const scenarios: AppScenario[] = [
    {
        name: 'QuizPro',
        category: 'Learning',
        description:
            'Practices course topics with quizzes and study reminders.',
        permissions: ['Notification'],
        risk: 'Low',
    },
    {
        name: 'Note Master',
        category: 'Learning',
        description: 'Scans handwritten notes and records spoken study notes.',
        permissions: ['Camera', 'Microphone'],
        risk: 'High',
    },
    {
        name: 'Study Space',
        category: 'Learning',
        description:
            'Helps students find study partners nearby and plan meetups.',
        permissions: ['Location', 'Notification'],
        risk: 'Moderate',
    },
    {
        name: 'Learn Hub',
        category: 'Learning',
        description: 'Provides online learning materials and course updates.',
        permissions: ['Notification'],
        risk: 'Low',
    },
    {
        name: 'Campus Connect',
        category: 'Campus Services',
        description:
            'Shares university news, announcements, and event details.',
        permissions: ['Notification'],
        risk: 'Moderate',
    },
    {
        name: 'Bus Tracker',
        category: 'Campus Services',
        description: 'Shows campus bus schedules and nearby bus stops.',
        permissions: ['Location', 'Notification'],
        risk: 'Moderate',
    },
    {
        name: 'QR Check-In',
        category: 'Campus Services',
        description: 'Scans QR codes to record class and event attendance.',
        permissions: ['Camera'],
        risk: 'Moderate',
    },
    {
        name: 'Campus Food',
        category: 'Campus Services',
        description:
            'Orders meals from campus food stalls for pickup or delivery.',
        permissions: ['Location', 'Notification'],
        risk: 'Moderate',
    },
    {
        name: 'Event Buddy',
        category: 'Social Activities',
        description:
            'Helps students discover events and arrange to attend together.',
        permissions: ['Location', 'Notification'],
        risk: 'Moderate',
    },
    {
        name: 'Club Mate',
        category: 'Social Activities',
        description:
            'Lists campus clubs, registers members for events, and sends alerts.',
        permissions: ['Notification'],
        risk: 'Moderate',
    },
    {
        name: 'UniSport',
        category: 'Social Activities',
        description:
            'Shows available sports and lets students book sports courts.',
        permissions: ['Location', 'Notification'],
        risk: 'Moderate',
    },
    {
        name: 'Community Forum / Confession',
        category: 'Social Activities',
        description:
            'Lets students share opinions and receive replies from others.',
        permissions: ['Notification'],
        risk: 'Low',
    },
];

export default function Apps() {
    // Read the signed-in user so the navigation can show the right action.
    const { auth } = usePage().props as any;

    // Store the values selected by the user.
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All categories');
    const [permission, setPermission] = useState('All permissions');
    const [reviewFilter, setReviewFilter] = useState('All statuses');
    const [sortBy, setSortBy] = useState('name');
    const [reviewedApps, setReviewedApps] = useState<string[]>([]);

    // Filter the apps based on the user's selections.
    let visibleScenarios = scenarios.filter((scenario) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            scenario.name.toLowerCase().includes(searchText) ||
            scenario.category.toLowerCase().includes(searchText) ||
            scenario.description.toLowerCase().includes(searchText) ||
            scenario.permissions.join(' ').toLowerCase().includes(searchText);

        const matchesCategory =
            category === 'All categories' || scenario.category === category;

        const matchesPermission =
            permission === 'All permissions' ||
            scenario.permissions.includes(permission);

        const isReviewed = reviewedApps.includes(scenario.name);

        const matchesReview =
            reviewFilter === 'All statuses' ||
            (reviewFilter === 'Reviewed' && isReviewed) ||
            (reviewFilter === 'Not reviewed' && !isReviewed);

        return (
            matchesSearch &&
            matchesCategory &&
            matchesPermission &&
            matchesReview
        );
    });

    // Sort filtered apps.
    if (sortBy === 'name') {
        visibleScenarios.sort((a, b) => a.name.localeCompare(b.name));
    } else {
        visibleScenarios.sort((a, b) => {
            const riskLevels = ['Low', 'Moderate', 'High'];
            return riskLevels.indexOf(b.risk) - riskLevels.indexOf(a.risk);
        });
    }

    // Mark an app as reviewed or not reviewed.
    function toggleReviewed(name: string) {
        if (reviewedApps.includes(name)) {
            setReviewedApps(reviewedApps.filter((app) => app !== name));
        } else {
            setReviewedApps([...reviewedApps, name]);
        }
    }

    // Reset all filters.
    function clearFilters() {
        setSearch('');
        setCategory('All categories');
        setPermission('All permissions');
        setReviewFilter('All statuses');
        setSortBy('name');
    }

    return (
        <>
            <Head title="Scenario Directory" />
            <div className="dppe-page">
                {/* TOP NAVBAR */}
                <header className="dppe-navbar">
                    <div className="dppe-nav-inner">
                        <Link href="/" className="dppe-brand">
                            <span className="dppe-brand-icon">◈</span>
                            <span>
                                DPPE
                                <small>Digital Privacy Explorer</small>
                            </span>
                        </Link>

                        <nav
                            className="dppe-nav-links"
                            aria-label="Main navigation"
                        >
                            <Link href="/">Home</Link>
                            <Link
                                href="/#featured-scenarios"
                                className="active"
                                aria-current="page"
                            >
                                Features
                            </Link>
                            <Link href="/#how-it-works">How It Works</Link>
                            <Link href="/about">About &amp; Help</Link>
                        </nav>

                        <div className="dppe-nav-actions">
                            <ThemeToggle />
                            {auth?.user ? (
                                <Link
                                    href={dashboard()}
                                    className="dppe-button"
                                >
                                    Dashboard <span>→</span>
                                </Link>
                            ) : (
                                <>
                                    <Link href={login()} className="dppe-login">
                                        Log in
                                    </Link>
                                    <Link
                                        href={register()}
                                        className="dppe-button"
                                    >
                                        Get Started <span>→</span>
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                <main className="directory-page">
                    <style>{`
                    /* Page layout and introductory banner */
                    .directory-page {
                        display: flex;
                        flex-direction: column;
                        gap: 24px;
                        padding: 24px;
                    }

                    .directory-header {
                        padding: 32px;
                        border-radius: 16px;
                        background-color: #800f35;
                        color: white;
                    }

                    .directory-brand {
                        color: #fce7f3;
                        font-size: 12px;
                        font-weight: bold;
                        letter-spacing: 2px;
                    }

                    .directory-title {
                        margin: 12px 0;
                        font-size: 32px;
                    }

                    .directory-intro {
                        max-width: 650px;
                        color: #fce7f3;
                        line-height: 1.5;
                    }

                    /* Filter controls */
                    .filter-panel {
                        padding: 24px;
                        border: 1px solid #e2e8f0;
                        border-radius: 16px;
                        background-color: white;
                        color: #0f172a;
                    }

                    :root[data-theme='dark'] .dppe-page .filter-panel {
                        border-color: #334155;
                        background-color: #1e293b;
                        color: #edf2ff;
                    }

                    :root[data-theme='dark'] .dppe-page .filter-panel .helper-text,
                    :root[data-theme='dark'] .dppe-page .filter-panel .result-count {
                        color: #94a3b8;
                    }

                    :root[data-theme='dark'] .dppe-page .filter-panel .result-row {
                        border-color: #334155;
                    }

                    .filter-panel-header,
                    .result-row {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 12px;
                    }

                    .filter-panel-header {
                        margin-bottom: 20px;
                        align-items: flex-end;
                    }

                    .section-title {
                        margin: 0;
                        font-size: 20px;
                    }

                    .helper-text,
                    .result-count {
                        color: #666666;
                    }

                    .helper-text {
                        margin: 6px 0 0;
                    }

                    .filter-controls {
                        display: flex;
                        flex-wrap: wrap;
                        gap: 16px;
                    }

                    .form-label,
                    .sort-label {
                        display: flex;
                        flex-direction: column;
                        gap: 8px;
                        font-weight: bold;
                    }

                    .form-label {
                        flex: 1 1 200px;
                    }

                    .form-control {
                        box-sizing: border-box;
                        width: 100%;
                        padding: 10px;
                        border: 1px solid #cbd5e1;
                        border-radius: 6px;
                        background-color: white;
                        color: #0f172a;
                        font: inherit;
                        font-weight: normal;
                    }

                    .form-control:focus {
                        outline: 2px solid #3b82f6;
                    }

                    :root[data-theme='dark'] .dppe-page .form-control {
                        border-color: #475569;
                        background-color: #111827;
                        color: #edf2ff;
                    }

                    :root[data-theme='dark'] .dppe-page .form-control::placeholder {
                        color: #94a3b8;
                    }

                    .result-row {
                        margin-top: 20px;
                        padding-top: 16px;
                        border-top: 1px solid #e2e8f0;
                    }

                    .result-count {
                        margin: 0;
                    }

                    .sort-label {
                        flex-direction: row;
                        align-items: center;
                    }

                    .button {
                        padding: 10px 14px;
                        border: 0;
                        border-radius: 6px;
                        cursor: pointer;
                        font: inherit;
                        font-weight: bold;
                    }

                    .button-secondary {
                        border: 1px solid #cbd5e1;
                        background-color: white;
                        color: #0f172a;
                    }

                    :root[data-theme='dark'] .dppe-page .button-secondary {
                        border-color: #475569;
                        background-color: #334155;
                        color: #edf2ff;
                    }

                    .button-primary {
                        background-color: #800f35;
                        color: white;
                    }

                    /* Review status and its card action use the welcome-card design. */
                    .app-review-reviewed {
                        color: #10b981;
                        background: rgba(16, 185, 129, 0.1);
                        border: 1px solid rgba(16, 185, 129, 0.2);
                    }

                    .app-review-unreviewed {
                        color: #f59e0b;
                        background: rgba(245, 158, 11, 0.1);
                        border: 1px solid rgba(245, 158, 11, 0.2);
                    }

                    .app-review-button {
                        padding: 0;
                        border: 0;
                        background: none;
                        cursor: pointer;
                        font: inherit;
                        text-align: left;
                    }

                    .app-review-button:focus-visible {
                        outline: 2px solid #3b82f6;
                        outline-offset: 3px;
                    }

                    .empty-state {
                        padding: 48px 24px;
                        border: 1px dashed #bbbbbb;
                        border-radius: 12px;
                        text-align: center;
                    }
                `}</style>

                    <header className="directory-header">
                        <p className="directory-brand">
                            DIGITAL PRIVACY PERMISSION EXPLORER
                        </p>
                        <h1 className="directory-title">Scenario Directory</h1>
                        <p className="directory-intro">
                            Explore fictional apps, compare the permissions they
                            request, and keep track of the scenarios you have
                            reviewed.
                        </p>
                    </header>

                    <section
                        aria-label="Search and filter scenarios"
                        className="filter-panel"
                    >
                        <div className="filter-panel-header">
                            <div>
                                <h2 className="section-title">
                                    Find a scenario
                                </h2>
                                <p className="helper-text">
                                    Combine search and filters to narrow the
                                    list.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={clearFilters}
                                className="button button-secondary"
                            >
                                Clear filters
                            </button>
                        </div>

                        <div className="filter-controls">
                            <label className="form-label">
                                Search apps
                                <input
                                    type="search"
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(event.target.value)
                                    }
                                    placeholder="Name, category, or permission"
                                    className="form-control"
                                />
                            </label>

                            <label className="form-label">
                                Category
                                <select
                                    value={category}
                                    onChange={(event) =>
                                        setCategory(event.target.value)
                                    }
                                    className="form-control"
                                >
                                    <option>All categories</option>
                                    <option>Learning</option>
                                    <option>Campus Services</option>
                                    <option>Social Activities</option>
                                </select>
                            </label>

                            <label className="form-label">
                                Permission
                                <select
                                    value={permission}
                                    onChange={(event) =>
                                        setPermission(event.target.value)
                                    }
                                    className="form-control"
                                >
                                    <option>All permissions</option>
                                    <option>Location</option>
                                    <option>Camera</option>
                                    <option>Microphone</option>
                                    <option>Notification</option>
                                </select>
                            </label>

                            <label className="form-label">
                                Review status
                                <select
                                    value={reviewFilter}
                                    onChange={(event) =>
                                        setReviewFilter(event.target.value)
                                    }
                                    className="form-control"
                                >
                                    <option>All statuses</option>
                                    <option>Reviewed</option>
                                    <option>Not reviewed</option>
                                </select>
                            </label>
                        </div>

                        <div className="result-row">
                            <p aria-live="polite" className="result-count">
                                Showing <span>{visibleScenarios.length}</span>{' '}
                                of {scenarios.length} apps
                            </p>

                            <label className="sort-label">
                                Sort by
                                <select
                                    value={sortBy}
                                    onChange={(event) =>
                                        setSortBy(event.target.value)
                                    }
                                    className="form-control"
                                >
                                    <option value="name">Name (A–Z)</option>
                                    <option value="risk">
                                        Risk (high to low)
                                    </option>
                                </select>
                            </label>
                        </div>
                    </section>

                    {visibleScenarios.length > 0 ? (
                        <section
                            aria-label="Scenario results"
                            className="dppe-scenario-grid-new"
                        >
                            {visibleScenarios.map((scenario) => {
                                const isReviewed = reviewedApps.includes(
                                    scenario.name,
                                );
                                const iconColor =
                                    scenario.category === 'Learning'
                                        ? '#3b82f6'
                                        : scenario.category ===
                                            'Campus Services'
                                          ? '#06b6d4'
                                          : '#a855f7';

                                return (
                                    <article
                                        key={scenario.name}
                                        className="dppe-scenario-card-new"
                                    >
                                        <div className="dppe-sc-top">
                                            <div className="dppe-sc-header">
                                                <div
                                                    className="dppe-sc-icon"
                                                    style={{
                                                        background: iconColor,
                                                    }}
                                                >
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        width="22"
                                                        height="22"
                                                        aria-hidden="true"
                                                    >
                                                        {scenario.category ===
                                                        'Learning' ? (
                                                            <>
                                                                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                                                                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                                                                <path d="M8 7h8M8 11h8" />
                                                            </>
                                                        ) : scenario.category ===
                                                          'Campus Services' ? (
                                                            <>
                                                                <path d="M3 21h18M5 21V7l7-4 7 4v14" />
                                                                <path d="M9 21v-6h6v6M9 10h.01M15 10h.01" />
                                                            </>
                                                        ) : (
                                                            <>
                                                                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                                                            </>
                                                        )}
                                                    </svg>
                                                </div>
                                                <div>
                                                    <h3>{scenario.name}</h3>
                                                    <span>
                                                        Fictional student app
                                                    </span>
                                                </div>
                                            </div>
                                            <span
                                                className={`dppe-sc-risk-badge risk-${scenario.risk.toLowerCase()}`}
                                            >
                                                {scenario.risk}
                                            </span>
                                        </div>

                                        <div className="dppe-sc-meta-row">
                                            <span className="dppe-sc-chip">
                                                {scenario.category}
                                            </span>
                                            {scenario.permissions.map(
                                                (item) => (
                                                    <span
                                                        className="dppe-sc-chip"
                                                        key={item}
                                                    >
                                                        {item}
                                                    </span>
                                                ),
                                            )}
                                            <span
                                                className={`dppe-sc-status-chip ${
                                                    isReviewed
                                                        ? 'app-review-reviewed'
                                                        : 'app-review-unreviewed'
                                                }`}
                                            >
                                                {isReviewed
                                                    ? 'Reviewed'
                                                    : 'Not reviewed'}
                                            </span>
                                        </div>

                                        <p className="dppe-sc-description">
                                            {scenario.description}
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                toggleReviewed(scenario.name)
                                            }
                                            aria-pressed={isReviewed}
                                            className="dppe-sc-link app-review-button"
                                        >
                                            {isReviewed
                                                ? 'Mark not reviewed'
                                                : 'Mark reviewed'}{' '}
                                            →
                                        </button>
                                    </article>
                                );
                            })}
                        </section>
                    ) : (
                        <section className="empty-state">
                            <h2>No apps match these filters</h2>
                            <p className="helper-text">
                                Try another search or clear the filters to see
                                all twelve scenarios.
                            </p>
                        </section>
                    )}
                </main>

                {/* FOOTER. */}
                <footer className="dppe-footer">
                    <div className="dppe-footer-inner">
                        <div className="dppe-footer-brand">
                            <Link href="/" className="dppe-brand">
                                <span className="dppe-brand-icon">◈</span>
                                <span>
                                    DPPE
                                    <small>Digital Privacy Explorer</small>
                                </span>
                            </Link>
                            <p>
                                A transparency platform that explains the
                                permission requests behind everyday mobile apps
                                — what each one allows, and how risky it really
                                is.
                            </p>
                        </div>

                        <div className="dppe-footer-links">
                            <strong>EXPLORE</strong>
                            <Link href="/">Home</Link>
                            <Link href="/apps">Scenario directory</Link>
                            <Link href="/dashboard">My reviews</Link>
                        </div>

                        <div className="dppe-footer-links">
                            <strong>LEARN</strong>
                            <Link href="/about">About the project</Link>
                            <Link href="/about#permission-guide">
                                Permission guide
                            </Link>
                            <Link href="/about#faq">
                                Frequently asked questions
                            </Link>
                        </div>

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

                    <div className="dppe-footer-bottom">
                        <span>
                            © {new Date().getFullYear()} DPPE · Digital Privacy
                            Explorer.
                        </span>
                        <span>
                            All applications shown are fictional and created for
                            demonstration purposes.
                        </span>
                    </div>
                </footer>
            </div>
        </>
    );
}

// Use this page without the shared app layout, which includes the sidebar.
Apps.layout = (page: React.ReactNode) => page;
