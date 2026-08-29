import {
    ArrowRight,
    ArrowUpRight,
    Heart,
    Compass,
    Sun,
    Users,
    Waves,
    MapPin,
    Utensils,
    Music,
    Camera,
    Landmark,
    Leaf,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./About.css";

const highlights = [
    {
        icon: Waves,
        title: "Beautiful Coastline",
        text: "Golden beaches, hidden coves and peaceful shores stretching along the Arabian Sea.",
    },
    {
        icon: Landmark,
        title: "Rich Heritage",
        text: "Portuguese-era architecture, historic churches, colourful homes and timeless old streets.",
    },
    {
        icon: Utensils,
        title: "Goan Flavours",
        text: "Fresh seafood, local spices, traditional recipes and unforgettable coastal flavours.",
    },
    {
        icon: Music,
        title: "Vibrant Culture",
        text: "Music, festivals, art, markets and a relaxed lifestyle that makes Goa unique.",
    },
    {
        icon: Sun,
        title: "Golden Sunsets",
        text: "Watch the sky turn into beautiful shades of orange and gold as the sun disappears beyond the Arabian Sea.",
    },
    {
        icon: Compass,
        title: "Hidden Escapes",
        text: "Discover peaceful villages, secret viewpoints, quiet beaches and lesser-known places away from the crowds.",
    },
    {
        icon: Heart,
        title: "Romantic Getaways",
        text: "Enjoy sunset walks, candlelight dinners, beachside stays and beautiful moments with someone special.",
    },
    {
        icon: Users,
        title: "Family Adventures",
        text: "Create memorable family holidays with beaches, sightseeing, nature experiences and fun activities for everyone.",
    },
    {
        icon: Camera,
        title: "Picture Perfect",
        text: "From colourful streets to palm-lined beaches, Goa offers endless scenes worth capturing.",
    },
    {
        icon: Leaf,
        title: "Tropical Nature",
        text: "Explore lush greenery, coconut palms, waterfalls, wildlife and peaceful natural landscapes.",
    },
    {
        icon: MapPin,
        title: "Local Experiences",
        text: "Meet local communities, explore traditional markets and experience Goa beyond the usual tourist trail.",
    },
    {
        icon: Waves,
        title: "Adventure & Fun",
        text: "Try water sports, boat rides, kayaking, parasailing and exciting coastal adventures across Goa.",
    },
];

const reasons = [
    {
        icon: Sun,
        number: "01",
        title: "Chase the Sun",
        text: "Start your morning beside the sea and finish the day watching the sky turn gold.",
    },
    {
        icon: Compass,
        number: "02",
        title: "Find Your Own Goa",
        text: "Move beyond crowded spots and discover quiet villages, hidden beaches and local gems.",
    },
    {
        icon: Heart,
        number: "03",
        title: "Feel the Freedom",
        text: "Slow down, explore without a rush and enjoy the easy-going rhythm of island life.",
    },
];

const About = () => {
    return (
        <div className="about-page">

            {/* HERO */}

            <section className="about-hero">

                <div className="about-hero-bg"></div>
                <div className="about-hero-overlay"></div>

                <div className="container about-hero-content">

                    <div className="about-eyebrow">
                        <span></span>
                        THE GOA STORY
                    </div>

                    <h1>
                        More than a
                        <br />
                        <em>destination.</em>
                    </h1>

                    <p>
                        Goa is a feeling — salty air, golden sunsets,
                        colourful streets and the freedom to simply slow down.
                    </p>

                    <Link to="/destinations" className="about-hero-btn">
                        Discover Goa
                        <ArrowRight size={17} />
                    </Link>

                </div>

                <div className="hero-bottom-label">
                    <span>01</span>
                    <span>Scroll to explore</span>
                </div>

            </section>


            {/* INTRO / STATS */}

            <section className="about-introduction section">

                <div className="container">

                    <div className="about-intro-top">

                        <div className="section-title">
                            <span>A Place With A Soul</span>

                            <h2>
                                Where every road
                                <br />
                                leads to a story.
                            </h2>
                        </div>

                        <div className="intro-description">
                            <p>
                                Goa is where tropical beauty meets a rich cultural
                                heritage. It is a place of golden beaches, old
                                neighbourhoods, peaceful villages, lively markets
                                and unforgettable evenings.
                            </p>

                            <p>
                                But what makes Goa truly special isn't only what you
                                see. It's the feeling you get while you're here —
                                relaxed, curious, free and completely present.
                            </p>
                        </div>

                    </div>


                    <div className="about-stats">

                        <div className="stat-box">
                            <strong>100+</strong>
                            <span>Beaches & hidden shores</span>
                        </div>

                        <div className="stat-box">
                            <strong>450+</strong>
                            <span>Years of rich heritage</span>
                        </div>

                        <div className="stat-box">
                            <strong>365</strong>
                            <span>Days of tropical charm</span>
                        </div>

                        <div className="stat-box">
                            <strong>∞</strong>
                            <span>Ways to experience Goa</span>
                        </div>

                    </div>

                </div>

            </section>


            {/* BIG STORY */}

            <section className="goa-story">

                <div className="story-image">
                    <img
                        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=90"
                        alt="Goa beach"
                    />

                    <div className="story-floating-card">
                        <span>THE GOA MOOD</span>
                        <strong>
                            Salt in the air.
                            <br />
                            Sun on your skin.
                        </strong>
                    </div>
                </div>


                <div className="story-content">

                    <span className="story-number">01 / 03</span>

                    <div className="story-icon">
                        <Waves size={23} />
                    </div>

                    <h2>
                        Come for
                        <br />
                        the beaches.
                        <br />
                        Stay for
                        <em> everything else.</em>
                    </h2>

                    <p>
                        Goa's beaches might be the first thing that brings
                        travellers here, but they are only the beginning.
                    </p>

                    <p>
                        Take a slow walk through colourful lanes, discover an
                        old Portuguese house, stop at a tiny café, taste a local
                        dish or simply find a quiet place to watch the sunset.
                    </p>

                    <Link to="/experiences" className="story-link">
                        Explore Experiences
                        <ArrowUpRight size={17} />
                    </Link>

                </div>

            </section>


            {/* HIGHLIGHTS */}

            <section className="section about-highlights">

                <div className="container">

                    <div className="section-title center-title">

                        <span>What Makes Goa Special</span>

                        <h2>
                            Four sides of
                            <br />
                            one beautiful place.
                        </h2>

                        <p>
                            From its coastline to its culture, Goa has a character
                            that stays with you long after you leave.
                        </p>

                    </div>


                    <div className="highlight-grid">

                        {highlights.map((item, index) => {

                            const Icon = item.icon;

                            return (
                                <article
                                    className="highlight-card"
                                    key={item.title}
                                >

                                    <div className="highlight-top">

                                        <div className="highlight-icon">
                                            <Icon size={23} />
                                        </div>

                                        <span>
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                    </div>

                                    <h3>{item.title}</h3>

                                    <p>{item.text}</p>

                                    <div className="highlight-line"></div>

                                </article>
                            );

                        })}

                    </div>

                </div>

            </section>


            {/* CULTURE IMAGE SECTION */}

            <section className="culture-section">

                <div className="container culture-grid">

                    <div className="culture-content">

                        <span className="culture-label">
                            GOA BEYOND THE BEACH
                        </span>

                        <h2>
                            Discover the
                            <br />
                            <em>real Goa.</em>
                        </h2>

                        <p>
                            There is another side of Goa waiting beyond the
                            coastline. Explore heritage neighbourhoods, local
                            markets, lush landscapes, traditional food and the
                            everyday life of Goan communities.
                        </p>

                        <div className="culture-points">

                            <div>
                                <Camera size={18} />
                                <span>Colourful streets & architecture</span>
                            </div>

                            <div>
                                <Leaf size={18} />
                                <span>Nature & tropical landscapes</span>
                            </div>

                            <div>
                                <Utensils size={18} />
                                <span>Authentic local cuisine</span>
                            </div>

                        </div>

                        <Link to="/gallery" className="secondary-btn">
                            See Goa Gallery
                            <ArrowRight size={17} />
                        </Link>

                    </div>


                    <div className="culture-images">

                        <div className="culture-main-image">
                            <img
                                src="https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1000&q=90"
                                alt="Goa architecture"
                            />
                        </div>

                        <div className="culture-small-image">
                            <img
                                src="https://images.unsplash.com/photo-1544550285-f813152fb2fd?auto=format&fit=crop&w=700&q=85"
                                alt="Goa tropical view"
                            />
                        </div>

                        <div className="culture-location">
                            <MapPin size={14} />
                            Goa, India
                        </div>

                    </div>

                </div>

            </section>


            {/* REASONS */}

            <section className="section reasons-section">

                <div className="container">

                    <div className="reasons-heading">

                        <div className="section-title">
                            <span>The Goa Feeling</span>

                            <h2>
                                Three reasons
                                <br />
                                to fall in love.
                            </h2>
                        </div>

                        <p>
                            Goa doesn't ask you to hurry. It simply invites you
                            to be present and enjoy the moment.
                        </p>

                    </div>


                    <div className="reasons-list">

                        {reasons.map((item) => {

                            const Icon = item.icon;

                            return (
                                <div className="reason-row" key={item.number}>

                                    <span className="reason-number">
                                        {item.number}
                                    </span>

                                    <div className="reason-icon">
                                        <Icon size={21} />
                                    </div>

                                    <div className="reason-text">
                                        <h3>{item.title}</h3>
                                        <p>{item.text}</p>
                                    </div>

                                    <ArrowUpRight
                                        className="reason-arrow"
                                        size={22}
                                    />

                                </div>
                            );

                        })}

                    </div>

                </div>

            </section>


            {/* FINAL CTA */}

            <section className="about-final-cta">

                <div className="about-final-overlay"></div>

                <div className="container final-content">

                    <span>YOUR GOA STORY AWAITS</span>

                    <h2>
                        Don't just visit Goa.
                        <br />
                        <em>Feel it.</em>
                    </h2>

                    <p>
                        Find your beach, your adventure and your perfect
                        Goa moment.
                    </p>

                    <Link to="/contact" className="final-btn">
                        Plan My Goa Trip
                        <ArrowRight size={18} />
                    </Link>

                </div>

            </section>

        </div>
    );
};

export default About;