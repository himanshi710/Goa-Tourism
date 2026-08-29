import {
    Waves,
    Utensils,
    Music,
    Ship,
    Mountain,
    Camera,
    Heart,
    Compass,
    Sparkles,
    ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";

import "./Experiences.css";


const experiences = [
    {
        number: "01",
        icon: Waves,
        category: "ADVENTURE",
        title: "Water Adventures",
        short: "Feel the Arabian Sea beneath you.",
        text:
            "Turn your beach day into an adventure with parasailing, kayaking, jet skiing, banana boat rides and unforgettable moments on Goa's coastline.",
        tags: ["Parasailing", "Kayaking", "Jet Ski"],
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcQuitpANPo7hWBIQWMpVA1QlIApIskEM3woHvDGrBajlKQWDJLiwdopoU&s=10",
    },

    {
        number: "02",
        icon: Music,
        category: "NIGHTLIFE",
        title: "Goa After Dark",
        short: "When the sun goes down, Goa wakes up.",
        text:
            "Discover beach parties, live music, atmospheric cafés and energetic nights that make Goa one of India's most exciting destinations after sunset.",
        tags: ["Live Music", "Beach Clubs", "Parties"],
        image:
            "https://www.easemytrip.com/travel/img/nightlife-places-goa.jpg",
    },

    {
        number: "03",
        icon: Utensils,
        category: "FOOD",
        title: "Goan Flavours",
        short: "Taste the soul of the coast.",
        text:
            "Explore the flavours of Goa through fresh seafood, traditional recipes, local spices, Portuguese influences and charming neighbourhood cafés.",
        tags: ["Seafood", "Local Cuisine", "Cafés"],
        image:
            "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=90",
    },

    {
        number: "04",
        icon: Ship,
        category: "CRUISE",
        title: "Sunset Cruises",
        short: "Let the river carry you into golden hour.",
        text:
            "Sail across the Mandovi as the city lights begin to glow and the sky slowly changes colour. A beautiful way to end a Goan day.",
        tags: ["Mandovi", "Sunset", "Cruise"],
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXCYZoIZ0WumPI9yxD8mYQvUtmn_vDlsmh_YqcGT8io_TxxiWjnGVK8WM&s=10",
    },

    {
        number: "05",
        icon: Mountain,
        category: "NATURE",
        title: "Wild Goa",
        short: "Go beyond the beaches.",
        text:
            "Explore waterfalls, forests, scenic trails and peaceful countryside landscapes that reveal a completely different side of Goa.",
        tags: ["Waterfalls", "Hiking", "Forests"],
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTW_eBvBvC8TyIX6GXVNbmnyf1Q6Qg6cv0hu8BtYO8iS9haPz3oNYSkepEA&s=10",
    },

    {
        number: "06",
        icon: Camera,
        category: "CREATIVE",
        title: "Photo Stories",
        short: "Every corner deserves a frame.",
        text:
            "Capture colourful Portuguese streets, old architecture, tropical landscapes, beach sunsets and the little details that make Goa unforgettable.",
        tags: ["Photography", "Architecture", "Sunsets"],
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyw69rSWCa4-fxdfOcNX_QvyKs2K_lupA7bXazuV7KDeREu_jjcMFXhxg&s=10",
    },

    {
        number: "07",
        icon: Heart,
        category: "SLOW TRAVEL",
        title: "Slow Escapes",
        short: "Sometimes doing less is the plan.",
        text:
            "Spend the day between palm trees, quiet beaches, wellness spaces and peaceful cafés. Slow down and experience Goa without a schedule.",
        tags: ["Wellness", "Quiet Beaches", "Yoga"],
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROyAdDvmiKYuenET5b8jPPkmwb3C-9h1ry1lEAG834eugtUOZ4S8O0UHi2&s=10",
    },

    {
        number: "08",
        icon: Compass,
        category: "EXPLORATION",
        title: "Hidden Goa",
        short: "Take the road less travelled.",
        text:
            "Leave the familiar route behind and discover hidden villages, secret viewpoints, quiet coves and local experiences away from the crowds.",
        tags: ["Villages", "Hidden Spots", "Road Trips"],
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmxSp-9tv3w5h5SOfOEKXyytIITzaVEfBtzfvQE_kq34DqEPhN7aPKTVs&s=10",
    },
];


const Experiences = () => {
    return (
        <div className="experiences-page">


            {/* =====================================
          HERO
      ===================================== */}

            <section className="inner-hero experiences-hero">

                <div className="inner-hero-overlay"></div>

                <div className="container experiences-hero-content">

                    <div className="experience-eyebrow">
                        <span></span>
                        DO MORE IN GOA
                        <span></span>
                    </div>

                    <h1>
                        Don't just
                        <br />
                        <em>visit Goa.</em>
                        <br />
                        Live it.
                    </h1>

                    <p>
                        From ocean adventures and golden sunsets to hidden
                        villages and unforgettable flavours, discover the
                        experiences that turn a Goa trip into a story.
                    </p>

                    <div className="hero-experience-stats">

                        <div>
                            <strong>08</strong>
                            <span>Ways to explore</span>
                        </div>

                        <div>
                            <strong>∞</strong>
                            <span>Moments to remember</span>
                        </div>

                        <div>
                            <strong>01</strong>
                            <span>Unforgettable Goa</span>
                        </div>

                    </div>

                </div>


                <div className="experiences-scroll">
                    <span>SCROLL TO DISCOVER</span>
                    <div></div>
                </div>

            </section>


            {/* =====================================
          INTRO
      ===================================== */}

            <section className="section experiences-intro">

                <div className="container">

                    <div className="experiences-intro-grid">

                        <div className="section-title">

                            <span>GOA YOUR WAY</span>

                            <h2>
                                Your trip
                                <br />
                                should feel
                                <br />
                                <em>like you.</em>
                            </h2>

                        </div>


                        <div className="experiences-intro-content">

                            <p className="intro-big">
                                Goa is more than beaches. It is a collection of
                                little moments — a boat ride at sunset, a plate of
                                freshly cooked seafood, music drifting through the
                                night and a road leading somewhere unexpected.
                            </p>

                            <p>
                                Choose your pace. Chase adventure, follow flavour,
                                disappear into nature or simply slow down. There is
                                no single way to experience Goa.
                            </p>


                            <div className="intro-quote">
                                <Sparkles size={18} />
                                <span>
                                    One destination.
                                    <strong> Endless ways to feel it.</strong>
                                </span>
                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =====================================
          EXPERIENCE CARDS
      ===================================== */}

            <section className="section experience-list">

                <div className="container">

                    <div className="experience-list-heading">

                        <div>

                            <span>THE GOA EDIT</span>

                            <h2>
                                Pick your
                                <br />
                                <em>kind of adventure.</em>
                            </h2>

                        </div>

                        <p>
                            Eight ways to experience Goa beyond the ordinary.
                            Pick one, combine a few, or let the journey surprise you.
                        </p>

                    </div>


                    <div className="experience-cards luxury-experience-cards">

                        {experiences.map((item) => {

                            const Icon = item.icon;

                            return (

                                <article
                                    className="experience-card luxury-experience-card"
                                    key={item.number}
                                >

                                    {/* IMAGE */}

                                    <div className="experience-card-image luxury-card-image">

                                        <img
                                            src={item.image}
                                            alt={item.title}
                                        />

                                        <div className="experience-image-overlay"></div>

                                        <div className="luxury-card-top">

                                            <span className="experience-card-number">
                                                {item.number}
                                            </span>

                                            <span className="experience-category">
                                                {item.category}
                                            </span>

                                        </div>

                                        <div className="luxury-image-caption">
                                            <span>GOA EXPERIENCE</span>
                                            <strong>{item.title}</strong>
                                        </div>

                                    </div>


                                    {/* CONTENT */}

                                    <div className="experience-card-content luxury-card-content">

                                        <div className="luxury-content-top">

                                            <div className="experience-card-icon">
                                                <Icon size={20} strokeWidth={1.5} />
                                            </div>

                                            <span className="luxury-experience-number">
                                                {item.number} / 08
                                            </span>

                                        </div>


                                        <h3>
                                            {item.title}
                                        </h3>

                                        <h4>
                                            {item.short}
                                        </h4>

                                        <p>
                                            {item.text}
                                        </p>


                                        <div className="experience-tags">

                                            {item.tags.map((tag) => (

                                                <span key={tag}>
                                                    {tag}
                                                </span>

                                            ))}

                                        </div>


                                        <div className="luxury-card-footer">

                                            <Link
                                                to="/packages"
                                                className="experience-explore"
                                            >
                                                <span>Discover Experience</span>

                                                <span className="luxury-arrow">
                                                    <ArrowUpRight size={17} />
                                                </span>

                                            </Link>

                                        </div>

                                    </div>

                                </article>

                            );

                        })}

                    </div>

                </div>

            </section>


            {/* =====================================
          EXPERIENCE QUOTE
      ===================================== */}

            <section className="experience-statement">

                <div className="statement-bg"></div>

                <div className="statement-overlay"></div>

                <div className="container">

                    <div className="statement-inner">

                        <div className="statement-label">
                            <span></span>
                            THE GOAN STATE OF MIND
                            <span></span>
                        </div>


                        <div className="statement-number">
                            08
                        </div>


                        <h2>
                            Come for
                            <br />
                            the places.
                            <br />
                            <em>Stay for the feeling.</em>
                        </h2>


                        <div className="statement-divider"></div>


                        <p>
                            The best Goa memories are rarely planned.
                            They appear between a barefoot walk by the sea,
                            a sunset that lasts a little longer than expected,
                            a spontaneous road trip and conversations that
                            somehow continue until midnight.
                        </p>


                        <div className="statement-bottom">

                            <div>
                                <strong>01</strong>
                                <span>Slow mornings</span>
                            </div>

                            <div>
                                <strong>02</strong>
                                <span>Golden evenings</span>
                            </div>

                            <div>
                                <strong>03</strong>
                                <span>Unplanned moments</span>
                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =====================================
          CTA
      ===================================== */}

            <section className="experiences-cta">

                <div className="experiences-cta-bg"></div>

                <div className="experiences-cta-overlay"></div>

                <div className="container experiences-cta-content">

                    <div className="cta-eyebrow">
                        <span></span>
                        YOUR GOA STORY STARTS HERE
                        <span></span>
                    </div>


                    <h2>
                        Make your next
                        <br />
                        <em>moment unforgettable.</em>
                    </h2>


                    <p>
                        Choose an experience, follow your curiosity and create
                        an escape filled with sea breeze, golden sunsets,
                        local flavours and moments worth remembering.
                    </p>


                    <div className="cta-details">

                        <div>
                            <strong>01</strong>
                            <span>Choose an experience</span>
                        </div>

                        <div>
                            <strong>02</strong>
                            <span>Build your escape</span>
                        </div>

                        <div>
                            <strong>03</strong>
                            <span>Live your Goa story</span>
                        </div>

                    </div>


                    <Link
                        to="/packages"
                        className="experiences-cta-button"
                    >
                        <span>Start Exploring</span>

                        <span className="cta-arrow">
                            <ArrowUpRight size={18} />
                        </span>
                    </Link>

                </div>

            </section>
        </div>
    );
};

export default Experiences;