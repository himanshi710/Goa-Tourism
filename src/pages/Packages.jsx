import {
    Check,
    ArrowUpRight,
    Sparkles,
    Clock3,
    Users,
    MapPin,
} from "lucide-react";

import { Link } from "react-router-dom";

import "./Packages.css";


const packages = [
  {
    number: "01",
    days: "3 DAYS / 2 NIGHTS",
    name: "Goa Quick Escape",
    subtitle: "A little Goa. A lot of memories.",
    price: "₹14,999",
    location: "North Goa",
    guests: "2 Guests",
    popular: false,

    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=90",

    features: [
      "Airport / railway station transfer",
      "2 nights premium stay",
      "North Goa sightseeing",
      "Daily breakfast",
      "Private local transfers",
    ],
  },

  {
    number: "02",
    days: "4 DAYS / 3 NIGHTS",
    name: "Goa Explorer",
    subtitle: "The perfect first taste of Goa.",
    price: "₹21,999",
    location: "North + South Goa",
    guests: "2 Guests",
    popular: true,

    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=90",

    features: [
      "Airport / railway station transfer",
      "3 nights premium stay",
      "North & South Goa tour",
      "Sunset cruise experience",
      "Daily breakfast",
    ],
  },

  {
    number: "03",
    days: "5 DAYS / 4 NIGHTS",
    name: "Goa Luxury Escape",
    subtitle: "Slow days. Beautiful places. Pure Goa.",
    price: "₹39,999",
    location: "Premium Goa",
    guests: "2 Guests",
    popular: false,

    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1400&q=90",

    features: [
      "Luxury resort accommodation",
      "Private airport transfers",
      "Premium sightseeing",
      "Private sunset cruise",
      "Daily breakfast",
    ],
  },

  {
    number: "04",
    days: "6 DAYS / 5 NIGHTS",
    name: "Goa Grand Journey",
    subtitle: "The complete Goa experience.",
    price: "₹54,999",
    location: "All Goa",
    guests: "2 Guests",
    popular: false,

    image:
      "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1400&q=90",

    features: [
      "5 nights luxury stay",
      "North & South Goa exploration",
      "Water sport experience",
      "Private sunset cruise",
      "Curated food experiences",
    ],
  },


  // =====================================
  // 05 — ROMANTIC
  // =====================================

  {
    number: "05",
    days: "4 DAYS / 3 NIGHTS",
    name: "Goa Romance",
    subtitle: "Sunsets, slow mornings and just the two of you.",
    price: "₹28,999",
    location: "South Goa",
    guests: "2 Guests",
    popular: false,

    image:
      "https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&w=1400&q=90",

    features: [
      "Boutique beach resort",
      "Private couple transfers",
      "Candlelight dinner",
      "Sunset beach experience",
      "Daily breakfast",
    ],
  },


  // =====================================
  // 06 — FAMILY
  // =====================================

  {
    number: "06",
    days: "5 DAYS / 4 NIGHTS",
    name: "Goa Family Days",
    subtitle: "Easy days made for everyone.",
    price: "₹34,999",
    location: "North + South Goa",
    guests: "4 Guests",
    popular: false,

    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=90",

    features: [
      "Family-friendly resort stay",
      "Private family transfers",
      "North & South Goa sightseeing",
      "Beach & leisure activities",
      "Daily breakfast",
    ],
  },


  // =====================================
  // 07 — ADVENTURE
  // =====================================

  {
    number: "07",
    days: "5 DAYS / 4 NIGHTS",
    name: "Goa Wild & Free",
    subtitle: "Chase waves, waterfalls and wild adventures.",
    price: "₹31,999",
    location: "North Goa",
    guests: "2 Guests",
    popular: false,

    image:
      "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=1400&q=90",

    features: [
      "Adventure-friendly stay",
      "Water sport experience",
      "Dudhsagar waterfall visit",
      "Kayaking / river adventure",
      "Daily breakfast",
    ],
  },


  // =====================================
  // 08 — PREMIUM
  // =====================================

  {
    number: "08",
    days: "7 DAYS / 6 NIGHTS",
    name: "The Goa Grand Escape",
    subtitle: "Seven days of slow luxury and endless discovery.",
    price: "₹69,999",
    location: "All Goa",
    guests: "2 Guests",
    popular: true,

    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1400&q=90",

    features: [
      "Luxury 5-star accommodation",
      "Private airport transfers",
      "Complete Goa sightseeing",
      "Private yacht / sunset cruise",
      "Curated dining experiences",
    ],
  },
];


const Packages = () => {
    return (
        <div className="packages-page">


            {/* =====================================
          HERO
      ===================================== */}

            <section className="inner-hero packages-hero">

                <div className="packages-hero-overlay"></div>

                <div className="container packages-hero-content">

                    <div className="packages-eyebrow">
                        <span></span>
                        CURATED FOR THE CURIOUS
                        <span></span>
                    </div>

                    <h1>
                        Go beyond
                        <br />
                        <em>the ordinary.</em>
                    </h1>

                    <p>
                        From slow mornings beside the sea to golden evenings,
                        hidden cafés and unforgettable adventures — discover
                        thoughtfully crafted Goa journeys made for the way
                        you love to travel.
                    </p>

                    <div className="package-hero-meta">

                        <div>
                            <strong>04</strong>
                            <span>Signature journeys</span>
                        </div>

                        <div>
                            <strong>03–06</strong>
                            <span>Days of discovery</span>
                        </div>

                        <div>
                            <strong>∞</strong>
                            <span>Ways to remember Goa</span>
                        </div>

                    </div>

                </div>

                <div className="packages-scroll">
                    <span>DISCOVER YOUR JOURNEY</span>
                    <div></div>
                </div>

            </section>


            {/* =====================================
          INTRO
      ===================================== */}

            <section className="section packages-intro">

                <div className="container">

                    <div className="packages-intro-grid">

                        <div className="section-title">

                            <span>THE ART OF TRAVELLING WELL</span>

                            <h2>
                                Don't just
                                <br />
                                visit Goa.
                                <br />
                                <em>Feel it.</em>
                            </h2>

                        </div>


                        <div className="packages-intro-copy">

                            <p className="intro-large">
                                Some journeys are measured in days. The best ones are
                                remembered in moments — a quiet morning by the ocean,
                                a hidden table for lunch, a golden sunset and nowhere
                                else you need to be.
                            </p>

                            <p>
                                Our Goa journeys are thoughtfully designed around those
                                moments. Choose your pace, follow your mood and leave
                                the planning to us while you enjoy the island your way.
                            </p>


                            <div className="package-travel-points">

                                <div>
                                    <Sparkles size={17} />
                                    <span>Handpicked stays</span>
                                </div>

                                <div>
                                    <Clock3 size={17} />
                                    <span>Your own pace</span>
                                </div>

                                <div>
                                    <Users size={17} />
                                    <span>Personal experiences</span>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =====================================
          PACKAGES
      ===================================== */}

            <section className="section packages-section">

                <div className="container">

                    <div className="packages-heading">

                        <div>

                            <span>YOUR TIME IN GOA</span>

                            <h2>
                                Stay longer.
                                <br />
                                <em>Feel deeper.</em>
                            </h2>

                        </div>

                        <p>
                            From spontaneous coastal getaways to slow, indulgent escapes,
                            discover journeys thoughtfully shaped around your time,
                            your interests and the kind of Goa you want to remember.
                        </p>

                    </div>


                      <div className="package-grid">

                        {packages.map((item) => (

                            <article
                                className={`package-card ${item.popular ? "popular-package" : ""
                                    }`}
                                key={item.name}
                            >

                                {/* IMAGE */}

                                <div className="package-image">

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                    />

                                    <div className="package-image-overlay"></div>


                                    <div className="package-top">

                                        <span className="package-number">
                                            {item.number}
                                        </span>

                                        {item.popular && (
                                            <span className="popular-tag">
                                                MOST POPULAR
                                            </span>
                                        )}

                                    </div>


                                    <div className="package-image-title">

                                        <span>{item.days}</span>

                                        <strong>
                                            {item.name}
                                        </strong>

                                    </div>

                                </div>


                                {/* BODY */}

                                <div className="package-body">

                                    <div className="package-location">

                                        <MapPin size={13} />

                                        {item.location}

                                        <span>•</span>

                                        {item.guests}

                                    </div>


                                    <h3>
                                        {item.name}
                                    </h3>


                                    <p className="package-subtitle">
                                        {item.subtitle}
                                    </p>


                                    {/* PRICE */}

                                    <div className="package-price">

                                        <div>
                                            <small>
                                                STARTING FROM
                                            </small>

                                            <strong>
                                                {item.price}
                                            </strong>
                                        </div>

                                        <span>
                                            / couple
                                        </span>

                                    </div>


                                    {/* FEATURES */}

                                    <div className="package-features">

                                        {item.features.map((feature) => (

                                            <div key={feature}>

                                                <span className="feature-check">
                                                    <Check size={12} />
                                                </span>

                                                <span>
                                                    {feature}
                                                </span>

                                            </div>

                                        ))}

                                    </div>


                                    {/* BUTTON */}

                                    <Link
                                        to="/contact"
                                        className="package-btn"
                                    >

                                        <span>
                                            View Journey
                                        </span>

                                        <span className="package-btn-arrow">
                                            <ArrowUpRight size={17} />
                                        </span>

                                    </Link>

                                </div>

                            </article>

                        ))}

                    </div>

                </div>

            </section>


            {/* =====================================
          CUSTOM PACKAGE
      ===================================== */}

            <section className="custom-package">

                <div className="custom-package-overlay"></div>

                <div className="container custom-package-content">

                    <span>
                        WANT SOMETHING DIFFERENT?
                    </span>

                    <h2>
                        Your Goa.
                        <br />
                        <em>Your itinerary.</em>
                    </h2>

                    <p>
                        Tell us how you want to experience Goa and we'll create
                        a journey around your interests, travel style and pace.
                    </p>

                    <Link
                        to="/contact"
                        className="custom-package-btn"
                    >
                        Create My Trip
                        <ArrowUpRight size={17} />
                    </Link>

                </div>

            </section>


        </div>
    );
};


export default Packages;