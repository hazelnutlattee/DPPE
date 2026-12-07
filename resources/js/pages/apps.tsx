import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import ThemeToggle from '@/components/ui/theme-toggle';

export type RequestedPermission = {
    permission: string;
    purpose: string;
    recommended: boolean;
    rationale: string;
};
export type Feature = {
    label: string;
    requires: string[];
};

export type AppScenario = {
    id: number;
    name: string;
    category: string;
    description: string;
    requested: RequestedPermission[];
    risk: string;
    features: Feature[];
};

export const scenarios: AppScenario[] = [
    {
        id: 1,
        name: 'QuizPro',
        category: 'Learning',
        description: 'Practices course topics with quizzes and study reminders.',
        requested: [
            { permission: 'Location', purpose: 'Records where you study to suggest quiet places.', recommended: false, rationale: 'Quizzes work anywhere, so your location is not needed.' },
            { permission: 'Camera', purpose: 'Requests camera access to scan paper answer sheets.', recommended: false, rationale: 'Quizzes are answered on screen, so scanning is unnecessary.' },
            { permission: 'Microphone', purpose: 'Requests microphone access to record spoken answers.', recommended: false, rationale: 'Quiz answers are tapped or typed, so denying keeps your voice private.' },
            { permission: 'Notifications', purpose: 'Sends daily reminders to complete your practice quiz.', recommended: true, rationale: 'Study Reminders depend on notifications to prompt you.' },
        ],
        risk: 'Low',
        features: [
            { label: 'Take Practice Quiz', requires: [] },
            { label: 'Study Reminders', requires: ['Notifications'] },
],
    },
    {
        id: 2,
        name: 'Note Master',
        category: 'Learning',
        description: 'Scans handwritten notes and records spoken study notes.',
        requested: [
            { permission: 'Location', purpose: 'Tags each note with the place where you wrote it.', recommended: false, rationale: 'Notes do not need a place, so your location is not needed.' },
            { permission: 'Camera', purpose: 'Requests camera access to scan handwritten notes.', recommended: true, rationale: 'Scanning notes needs the camera to take a photo of the page.' },
            { permission: 'Microphone', purpose: 'Requests microphone access to record spoken study notes.', recommended: true, rationale: 'Voice notes cannot be recorded without the microphone.' },
            { permission: 'Notifications', purpose: 'Sends reminders to review your saved notes.', recommended: false, rationale: 'Notes can be opened any time, so reminders are optional.' },
        ],
        risk: 'High',
        features: [
            { label: 'Scan Handwritten Notes', requires: ['Camera'] },
            { label: 'Record Voice Notes', requires: ['Microphone'] },
            { label: 'Review Saved Notes', requires: [] },
],
    },
    {
        id: 3,
        name: 'Study Space',
        category: 'Learning',
        description: 'Helps students find study partners nearby and plan meetups.',
        requested: [
            { permission: 'Location', purpose: 'Finds students who are studying near you.', recommended: true, rationale: 'Finding nearby partners depends on your location.' },
            { permission: 'Camera', purpose: 'Requests camera access to take a profile photo.', recommended: false, rationale: 'A profile photo is optional, so camera access is not needed.' },
            { permission: 'Microphone', purpose: 'Requests microphone access to record voice chats.', recommended: false, rationale: 'Meetups can be planned by text, so denying keeps your voice private.' },
            { permission: 'Notifications', purpose: 'Alerts you when a study partner sends a meetup request.', recommended: true, rationale: 'Meetup plans need alerts so you do not miss a request.' },
        ],
        risk: 'Moderate',
        features: [
            { label: 'Plan Meetups', requires: [] },
            { label: 'Find Nearby Study Partners', requires: ['Location'] },
            { label: 'Meetup Request Alerts', requires: ['Notifications'] },
],
    },
    {
        id: 4,
        name: 'Learn Hub',
        category: 'Learning',
        description: 'Provides online learning materials and course updates.',
        requested: [
            { permission: 'Location', purpose: 'Records your location to suggest local classes.', recommended: false, rationale: 'Online materials work anywhere, so your location is not needed.' },
            { permission: 'Camera', purpose: 'Requests camera access to scan QR codes on handouts.', recommended: false, rationale: 'Materials open from the course list, so scanning is unnecessary.' },
            { permission: 'Microphone', purpose: 'Requests microphone access for voice search.', recommended: false, rationale: 'You can type to search, so denying keeps your voice private.' },
            { permission: 'Notifications', purpose: 'Sends alerts when new materials or course updates are posted.', recommended: true, rationale: 'Course updates depend on notifications to reach you.' },
        ],
        risk: 'Low',
        features: [
            { label: 'Browse Learning Materials', requires: [] },
            { label: 'Course Update Alerts', requires: ['Notifications'] },
],
    },
    {
        id: 5,
        name: 'Campus Connect',
        category: 'Campus Services',
        description: 'Shares university news, announcements, and event details.',
        requested: [
            { permission: 'Location', purpose: 'Tracks where you are on campus to show nearby news.', recommended: false, rationale: 'News is the same everywhere, so your location is not needed.' },
            { permission: 'Camera', purpose: 'Requests camera access to attach photos to news posts.', recommended: false, rationale: 'Reading news does not need the camera.' },
            { permission: 'Microphone', purpose: 'Requests microphone access to record voice comments.', recommended: false, rationale: 'Announcements are read, so the microphone is not needed.' },
            { permission: 'Notifications', purpose: 'Sends university news and event announcements.', recommended: true, rationale: 'Announcements depend on notifications to reach you quickly.' },
        ],
        risk: 'Moderate',
        features: [
            { label: 'Read University News', requires: [] },
            { label: 'View Event Details', requires: [] },
            { label: 'Announcement Alerts', requires: ['Notifications'] },
],
    },
    {
        id: 6,
        name: 'Bus Tracker',
        category: 'Campus Services',
        description: 'Shows campus bus schedules and nearby bus stops.',
        requested: [
            { permission: 'Location', purpose: 'Shows the bus stops that are near you.', recommended: true, rationale: 'Finding the nearest stop depends on your location.' },
            { permission: 'Camera', purpose: 'Requests camera access to scan bus stop signs.', recommended: false, rationale: 'Stops are listed in the app, so scanning is unnecessary.' },
            { permission: 'Microphone', purpose: 'Requests microphone access for voice commands.', recommended: false, rationale: 'Schedules can be tapped, so denying keeps your voice private.' },
            { permission: 'Notifications', purpose: 'Alerts you when your bus is about to arrive.', recommended: true, rationale: 'Arrival alerts depend on notifications.' },
        ],
        risk: 'Moderate',
        features: [
            { label: 'View Bus Schedules', requires: [] },
            { label: 'Find Nearby Bus Stops', requires: ['Location'] },
            { label: 'Bus Arrival Alerts', requires: ['Notifications'] },
],
    },
    {
        id: 7,
        name: 'QR Check-In',
        category: 'Campus Services',
        description: 'Scans QR codes to record class and event attendance.',
        requested: [
            { permission: 'Location', purpose: 'Records where you checked in.', recommended: false, rationale: 'Scanning the code is enough to record attendance, so location is not needed.' },
            { permission: 'Camera', purpose: 'Requests camera access to scan QR codes.', recommended: true, rationale: 'Scanning a QR code needs the camera.' },
            { permission: 'Microphone', purpose: 'Requests microphone access to record the room audio.', recommended: false, rationale: 'Attendance only needs the code, so denying keeps your voice private.' },
            { permission: 'Notifications', purpose: 'Sends reminders before class starts.', recommended: false, rationale: 'Attendance can be recorded without reminders, so notifications are optional.' },
        ],
        risk: 'Moderate',
        features: [
            { label: 'Scan QR Code for Attendance', requires: ['Camera'] },
            { label: 'View Attendance History', requires: [] },
],

    },
    {
        id: 8,
        name: 'Campus Food',
        category: 'Campus Services',
        description: 'Orders meals from campus food stalls for pickup or delivery.',
        requested: [
            { permission: 'Location', purpose: 'Uses your location to set the delivery point.', recommended: true, rationale: 'Delivery needs to know where to bring your meal.' },
            { permission: 'Camera', purpose: 'Requests camera access to scan food stall QR codes.', recommended: false, rationale: 'Menus open from the app, so scanning is unnecessary.' },
            { permission: 'Microphone', purpose: 'Requests microphone access to take voice orders.', recommended: false, rationale: 'Orders are tapped, so denying keeps your voice private.' },
            { permission: 'Notifications', purpose: 'Alerts you when your order is ready.', recommended: true, rationale: 'Order updates depend on notifications.' },
        ],
        risk: 'Moderate',
        features: [
            { label: 'Browse Stall Menus', requires: [] },
            { label: 'Order for Pickup', requires: [] },
            { label: 'Order for Delivery', requires: ['Location'] },
            { label: 'Order Ready Alerts', requires: ['Notifications'] },
],
    },
    {
        id: 9,
        name: 'Event Buddy',
        category: 'Social Activities',
        description: 'Helps students discover events and arrange to attend together.',
        requested: [
            { permission: 'Location', purpose: 'Shows events that are near you.', recommended: true, rationale: 'Discovering nearby events depends on your location.' },
            { permission: 'Camera', purpose: 'Requests camera access to take event photos in the app.', recommended: false, rationale: 'Finding events does not need the camera.' },
            { permission: 'Microphone', purpose: 'Requests microphone access for group voice calls.', recommended: false, rationale: 'Plans can be made by text, so denying keeps your voice private.' },
            { permission: 'Notifications', purpose: 'Alerts you about event changes and when friends join.', recommended: true, rationale: 'Arranging to attend together depends on alerts.' },
        ],
        risk: 'Moderate',
        features: [
            { label: 'Browse Events', requires: [] },
            { label: 'Find Nearby Events', requires: ['Location'] },
            { label: 'Event Update Alerts', requires: ['Notifications'] },
],
    },
    {
        id: 10,
        name: 'Club Mate',
        category: 'Social Activities',
        description: 'Lists campus clubs, registers members for events, and sends alerts.',
        requested: [
            { permission: 'Location', purpose: 'Tracks your location to recommend clubs.', recommended: false, rationale: 'Clubs are listed in the app, so your location is not needed.' },
            { permission: 'Camera', purpose: 'Requests camera access to scan membership cards.', recommended: false, rationale: 'You register by tapping, so scanning is unnecessary.' },
            { permission: 'Microphone', purpose: 'Requests microphone access for voice announcements.', recommended: false, rationale: 'Club news is read as text, so denying keeps your voice private.' },
            { permission: 'Notifications', purpose: 'Sends alerts about club events and registration.', recommended: true, rationale: 'Event alerts depend on notifications.' },
        ],
        risk: 'Moderate',
        features: [
            { label: 'Browse Club List', requires: [] },
            { label: 'Register for Events', requires: [] },
            { label: 'Club Event Alerts', requires: ['Notifications'] },
],
    },
    {
        id: 11,
        name: 'UniSport',
        category: 'Social Activities',
        description: 'Shows available sports and lets students book sports courts.',
        requested: [
            { permission: 'Location', purpose: 'Shows the sports courts that are near you.', recommended: true, rationale: 'Finding courts nearby depends on your location.' },
            { permission: 'Camera', purpose: 'Requests camera access to scan court QR codes.', recommended: false, rationale: 'Courts are booked in the app, so scanning is unnecessary.' },
            { permission: 'Microphone', purpose: 'Requests microphone access for voice booking.', recommended: false, rationale: 'Booking is done by tapping, so denying keeps your voice private.' },
            { permission: 'Notifications', purpose: 'Reminds you about your court booking time.', recommended: true, rationale: 'Booking reminders depend on notifications.' },
        ],
        risk: 'Moderate',
        features: [
            { label: 'View Available Sports', requires: [] },
            { label: 'Book a Court', requires: [] },
            { label: 'Find Nearby Courts', requires: ['Location'] },
            { label: 'Booking Reminders', requires: ['Notifications'] },
],
    },
    {
        id: 12,
        name: 'Community Forum / Confession',
        category: 'Social Activities',
        description: 'Lets students share opinions and receive replies from others.',
        requested: [
            { permission: 'Location', purpose: 'Shows your location on your posts.', recommended: false, rationale: 'Sharing opinions does not need your location, and sharing it is a privacy risk.' },
            { permission: 'Camera', purpose: 'Requests camera access to attach photos to posts.', recommended: false, rationale: 'Posts can be text only, so the camera is not needed.' },
            { permission: 'Microphone', purpose: 'Requests microphone access to post voice messages.', recommended: false, rationale: 'Posts are written, so denying keeps your voice private.' },
            { permission: 'Notifications', purpose: 'Alerts you when someone replies to your post.', recommended: true, rationale: 'Replies depend on notifications to reach you.' },
        ],
        risk: 'Low',
        features: [
            { label: 'Post Opinions', requires: [] },
            { label: 'Read Replies', requires: [] },
            { label: 'Reply Alerts', requires: ['Notifications'] },
],
    },
];
    // CSS (internal CSS)
    const css = `
    body { background-color: #f0f0f0; font-family: 'Segoe UI', sans-serif; }
    h1 { text-align: center; color: var(--dppe-navy); }
    .filters { width: 80%; margin: 20px auto; text-align: center; }
    .filters input, .filters select { margin: 5px; padding: 8px; background-color: var(--dppe-surface); color: var(--dppe-navy); border: 1px solid var(--dppe-border); }
    .card-list { width: 95%; margin: 20px auto; text-align: center; }
    .card { display: inline-block; vertical-align: top; text-align: left; width: 300px; min-height: 300px; margin: 10px; padding: 15px; background-color: var(--dppe-surface); color: var(--dppe-navy); border: 1px solid var(--dppe-border); border-radius: 5px; box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1); }
    .badge { padding: 3px 10px; background-color: gray; color: white; border-radius: 3px; }
    .btn { display: inline-block; padding: 10px 20px; background-color: green; color: white; text-decoration: none; border: none; border-radius: 3px; cursor: pointer; }
    .btn:hover { background-color: darkgreen; }
    
    `;

    // Nk ambik required permission yang recommended dalam untuk app tu, return array of names
    function getNeeded(app: AppScenario) {
        let names: string[] = [];

        for (let i = 0; i < app.requested.length; i++) {
            if (app.requested[i].recommended) {
                names.push(app.requested[i].permission);
            }
        }

        return names;
    }
export default function Apps() {

    // Store the values selected by the user.
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All categories');
    const [permission, setPermission] = useState('All permissions');
    const [reviewFilter, setReviewFilter] = useState('All statuses');
    // sorting
    const [sortBy, setSortBy] = useState('name');

    //FILTER APPS
    // reset filter
        function clearFilters() {
            setSearch('');
            setCategory('All categories');
            setPermission('All permissions');
            setReviewFilter('All statuses');
            setSortBy('name');
            
        }


    // Filter the apps
    let results: AppScenario[] = [];

    for (let i = 0; i < scenarios.length; i++) {
        let app = scenarios[i];
        let ok = true;

        // Search name, category and permissions
        let text = app.name + ' ' + app.category + ' ' + getNeeded(app).join(' ');
        if (search !== '' && !text.toLowerCase().includes(search.toLowerCase())) {
            ok = false;
        }
        
        if (category !== 'All categories' && app.category !== category) {
            ok = false;
        }

        if (permission !== 'All permissions' && !getNeeded(app).includes(permission)) {
            ok = false;
        }

        if (reviewFilter !== 'All statuses' && getStatus(app.id) !== reviewFilter) {
            ok = false;
        }

        if (ok) {
            results.push(app);
        }
    }

    // Sort the apps
    // tuka risk jadi nombor untuk senang compare
    function getRiskNumber(risk: string) {
        if (risk === 'Low') {
            return 1;
        } else if (risk === 'Moderate') {
            return 2;
        } else {
            return 3;
        }
    }
    
    // Read the reviewed apps from localStorage
    function getReviewedApps() {
        let list: string[] = [];

        for (let i = 0; i < scenarios.length; i++) {
            let saved = localStorage.getItem('reviewed' + scenarios[i].id);

            if (saved === 'yes') {
                list.push(String(scenarios[i].id));
            }
        }

        return list;
    }
    
        // Apps that are reviewed (loaded from localStorage)
        const [reviewedApps] = useState<string[]>(getReviewedApps());

        // Get the status of a specific app.
        function getStatus(id: number) {
            let status = 'Not Reviewed';

            for (let i = 0; i < reviewedApps.length; i++) {
                if (reviewedApps[i] === String(id)) {
                    status = 'Reviewed';
                }
            }

            return status;
        }
        // sorting function
        // Sort the apps (swap risk order kalau order salah {low to high or high to low})
        for (let i = 0; i < results.length; i++) {
            for (let j = i + 1; j < results.length; j++) {
                let swap = false;

                if (sortBy === 'name' && results[j].name < results[i].name) {
                    swap = true;
                }

                if (sortBy === 'riskLow' && getRiskNumber(results[j].risk) < getRiskNumber(results[i].risk)) {
                    swap = true;
                }

                if (sortBy === 'riskHigh' && getRiskNumber(results[j].risk) > getRiskNumber(results[i].risk)) {
                    swap = true;
                }

                if (swap) {
                    let temp = results[i];
                    results[i] = results[j];
                    results[j] = temp;
                }
            }
        }



        // setiap loop buat satu card untuk satu app 
        let cards = [];

        for (let i = 0; i < results.length; i++) {
            let app = results[i];

            let permissionNames = '';

            // Nk ambik data dalam permission array, join guna coma
            for (let j = 0; j < app.requested.length; j++) {
                permissionNames = permissionNames + app.requested[j].permission;

                // add a comma if it is not the last one
                if (j < app.requested.length - 1) {
                    permissionNames = permissionNames + ', ';
                }
            }
            
            
            cards.push(
                
                <div className="card" key={app.id}>
                    <h4>{app.name}</h4>
                    <p>{app.description}</p>
                    <p>Category: {app.category}</p>
                    {/* Show the required permissions that are recommended */}
                    <p>Needs: {getNeeded(app).join(', ')}</p>
                    <p>Risk: {app.risk}</p>
                    <p>
                        Status: <span className="badge">{getStatus(app.id)}</span>
                    </p>
                    {/* Pretend page called details */}
                    <a href={'/scenario-details/' + app.id} className="btn">See More</a>
                </div>
                
            );
        }
        
        return (
            <main className="dppe-page">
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
                <Head title="Apps" />
                <style>{css}</style>
                <h1>Apps</h1>

                {/* Filters */}
                <div className="filters">
                <input
                    type="text"
                    placeholder="Name, category, or permission"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option>All categories</option>
                    <option>Learning</option>
                    <option>Campus Services</option>
                    <option>Social Activities</option>
                </select>

                <select value={permission} onChange={(e) => setPermission(e.target.value)}>
                    <option>All permissions</option>
                    <option>Camera</option>
                    <option>Microphone</option>
                    <option>Location</option>
                    <option>Notifications</option>
                </select>

                {/* sort */}
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="name">Sort: A to Z</option>
                    <option value="riskLow">Sort: Risk (Low to High)</option>
                    <option value="riskHigh">Sort: Risk (High to Low)</option>
                </select>

                <button className="btn" onClick={clearFilters}>Clear filters</button>
            </div>

            {results.length === 0 && <p>No apps found.</p>}
                {/*display card */}
                <div className="card-list">{cards}</div>
            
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
            </main>
        );
    }