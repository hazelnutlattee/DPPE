import { Head, Link} from '@inertiajs/react'
import { scenarios, type AppScenario } from './apps';
import { BookOpen, Building2, PartyPopper, MapPin, Camera, Mic, Bell, type LucideIcon } from 'lucide-react';
import { dashboard, login, register } from '@/routes';
import ThemeToggle from '@/components/ui/theme-toggle';

const categoryIcons: Record<string, LucideIcon> = {
    'Learning': BookOpen,
    'Campus Services': Building2,
    'Social Activities': PartyPopper,
};

const permissionIcons: Record<string, LucideIcon> = {
    Location: MapPin,
    Camera: Camera,
    Microphone: Mic,
    Notifications: Bell,
};

export default function ScenarioDetail({id}: {id:number})
{
    let app: AppScenario | null = null;
    
        for (let i=0; i < scenarios.length; i++)
            {
                if(scenarios[i].id == id)
                {
                    app = scenarios[i];
                }
            }
            if(app==null)
            {
                return (
                    <main className="dppe-page">
                        <h1>Unknown scenario ID</h1>
                        <Link className="dppe-button" href="/apple">Back to directory</Link>
                        <Link className="dppe-secondary-button" href="/my-reviews">My review</Link>
                    </main>
                );
            }
            const shownId = 'A' + String(app.id).padStart(3, '0');
            const CategoryIcon = categoryIcons[app.category];

            return(
                <>
                <div className="dppe-page">
                    <head title={app.name + ' - Scenario Details'}></head>
                    {/* letok navbar pahni*/}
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
        
                                    <Link href="/apps">
                                        Scenario Directory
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
                                </div>
                            </div>
                        </header>
                    <main className="dppe-section-inner dsd-main">
                    {/* lepah navbar ado breadcrumb hok app/scenario/blablabla */}
                    <nav>
                        <Link href="/">Home</Link> / <Link href="/apps">Apps</Link> / <span aria-current="page">{shownId}</span>
                    </nav>
                    {/* ni tempat detail app */}
                    <section className="dsd-header">
                        <div className="dsd-image" role="img" aria-label={app.name + ' app icon'}>
                            <CategoryIcon size={72} strokeWidth={1.5} aria-hidden="true" />
                        </div>

                        <div className="dsd-info">
                            <div className="dppe-sc-meta-row">
                                <span className="dppe-sc-chip">{shownId}</span>
                                <span className="dppe-sc-chip">{app.category}</span>
                                <span className="dppe-sc-chip">Not review</span>
                            </div>
                            <h1>{app.name}</h1>
                            <p>Task: {app.description}</p>
                            <div className="dppe-hero-buttons">
                                <Link className="dppe-button" href={'/permission-workbench?id' + app.id}>Open Permission Workbench for {app?.name}</Link>
                                <Link className="dppe-secondary-button" href="/my-reviews">My review</Link>
                            </div>
                        </div>
                    </section>

                    <section aria-labelledby="requests-heading">
                        <h2 id="request-heading">Permission requests ({app.requested.length})</h2>
                        <div className="dsd-grid">
                            {app.requested.map((request)=>(
                                <article className="dppe-info-box" key={request.permission}>
                                    
                                        <h3> {request.permission}</h3>
                                        <p>Purpose: {request.purpose}</p>
                                    
                                </article>
                            ))}
                        </div>
                    </section>
                    
                    <section aria-labelledby="features-heading">
                        <h2 id="features-heading">Features and what they need</h2>
                        {app.features.map((feature) => (
                            <div className="dsd-feature" key={feature.label}>
                                <span>{feature.label}</span>
                                <span className="dppe-sc-chip">
                                    {feature.requires.length === 0 ? (
                                        'Needs: nothing'
                                    ) : (
                                        <>
                                            Needs:{' '}
                                            {feature.requires.map((name) => {
                                                const Icon = permissionIcons[name];
                                                return (
                                                    <span key={name} className="dsd-need">
                                                        <Icon size={14} aria-hidden="true" /> {name}
                                                    </span>
                                                );
                                            })}
                                        </>
                                    )}
                                </span>
                            </div>
                        ))}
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

                                <Link href="/apps">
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
    