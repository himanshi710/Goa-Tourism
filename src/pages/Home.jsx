import {
    ArrowUpRight,
    MapPin,
    Sparkles,
    Waves,
    Compass,
    Crown,
} from "lucide-react";

import { Link } from "react-router-dom";

import "./Home.css";

const destinations = [
    {
        number: "01",
        name: "Baga Beach",
        location: "North Goa",
        mood: "ENERGETIC • COASTAL",
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfNqHTj-67DeTfe6UVcxs2is9qCOyCeiAFOR_NkyqIJXaLBPwOgN_vPdF9&s=10",
    },
    {
        number: "02",
        name: "Palolem",
        location: "South Goa",
        mood: "SLOW • SERENE",
        image:
            "https://static.india.com/wp-content/uploads/2024/11/1st-image-98.jpg?impolicy=Medium_Widthonly&w=400&h=800",
    },
    {
        number: "03",
        name: "Old Goa",
        location: "Central Goa",
        mood: "HERITAGE • SOULFUL",
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBrjAZ3P82cDGn1q19LDIozqY1nVyNV0uUe1MJ1NF3Wze_k2NKGrJJ__I&s=10",
    },
];

const Home = () => {
    return (
        <main className="home-page">

            {/* ================= HERO ================= */}

            <section className="home-hero">

                {/* Background */}
                <div className="home-hero-image"></div>

                {/* Overlay */}
                <div className="hero-overlay"></div>

                {/* Grain */}
                <div className="hero-grain"></div>


                {/* Decorative Circle */}
                <div className="hero-orbit hero-orbit-one"></div>
                <div className="hero-orbit hero-orbit-two"></div>


                {/* Main Content */}
                <div className="container hero-content">

                    {/* Eyebrow */}
                    <div className="hero-eyebrow">
                        <span></span>
                        GOA • INDIA • 15° N
                        <span></span>
                    </div>


                    <div className="hero-main">

                        {/* LEFT CONTENT */}
                        <div className="hero-copy">

                            {/* Badge */}
                            <div className="hero-badge">
                                <Sparkles size={14} />
                                <span>Curated Goa Experiences</span>
                            </div>


                            {/* Main Heading */}
                            <h1>
                                Escape
                                <br />
                                <em>beautifully.</em>
                            </h1>


                            {/* Description */}
                            <p>
                                Discover a slower, more beautiful side of Goa —
                                from hidden beaches and heritage streets to
                                unforgettable stays and golden evenings by the sea.
                            </p>


                            {/* Buttons */}
                            <div className="hero-actions">

                                <Link
                                    to="/destinations"
                                    className="hero-btn"
                                >
                                    <span>Discover Goa</span>

                                    <ArrowUpRight size={18} />
                                </Link>


                                <Link
                                    to="/packages"
                                    className="hero-outline"
                                >
                                    View curated journeys
                                </Link>

                            </div>

                        </div>


                        {/* RIGHT EDITORIAL CONTENT */}
                        <div className="hero-side">

                            <div className="hero-side-line"></div>

                            <span>
                                THE ART OF SLOW TRAVEL
                            </span>

                            <p>
                                Sunlit mornings.
                                <br />
                                Salt in the air.
                                <br />
                                Time with nowhere to go.
                            </p>

                        </div>

                    </div>

                </div>


                {/* Floating Location */}
                <div className="hero-floating-location">

                    <div className="hero-floating-icon">
                        <MapPin size={14} />
                    </div>

                    <div>
                        <span>CURRENTLY IN</span>
                        <strong>GOA, INDIA</strong>
                    </div>

                </div>


                {/* Hero Bottom */}
                <div className="hero-bottom">

                    <div className="hero-location">
                        <MapPin size={13} />
                        Goa, India
                    </div>


                    <div className="hero-scroll">

                        <span>
                            SCROLL TO EXPLORE
                        </span>

                        <div></div>

                    </div>


                    <div className="hero-year">
                        EST. 2026
                    </div>

                </div>


                {/* Editorial Number */}
                <div className="hero-number">
                    01
                </div>

            </section>


            {/* ================= INTRO ================= */}

            <section className="section intro-section">

                <div className="container intro-grid">

                    <div className="intro-image-wrap">

                        <div className="intro-image">

                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRESPnWbuEInIqZRHNAl-CmFuid97ota0CCB7Mtj8zpA4JqV4OLrRLya3cB&s=10"
                                alt="Beautiful Goa beach"
                            />

                        </div>

                        <div className="intro-floating-card">

                            <Crown size={19} />

                            <div>
                                <strong>THE GOA EDIT</strong>
                                <span>Curated with intention</span>
                            </div>

                        </div>

                        <span className="intro-image-number">
                            01
                        </span>

                    </div>


                    <div className="intro-content">

                        <div className="section-title">

                            <span>WELCOME TO GOA</span>

                            <h2>
                                Not just a place.
                                <br />
                                <em>A way of living.</em>
                            </h2>

                        </div>

                        <p className="intro-large">
                            Goa has a rhythm of its own. Mornings begin slowly,
                            afternoons disappear by the ocean and evenings arrive
                            painted in shades of gold.
                        </p>

                        <p>
                            We curate experiences that let you discover Goa beyond
                            the postcard — beautiful stays, soulful places, local
                            flavours and moments that don't need to be rushed.
                        </p>

                        <div className="feature-list">

                            <div className="feature">

                                <div className="feature-icon">
                                    <Waves size={19} />
                                </div>

                                <div>
                                    <h4>Coastal Escapes</h4>
                                    <p>Quiet beaches & unforgettable horizons.</p>
                                </div>

                            </div>

                            <div className="feature">

                                <div className="feature-icon">
                                    <Compass size={19} />
                                </div>

                                <div>
                                    <h4>Hidden Goa</h4>
                                    <p>Places beyond the usual tourist trail.</p>
                                </div>

                            </div>

                            <div className="feature">

                                <div className="feature-icon">
                                    <Sparkles size={19} />
                                </div>

                                <div>
                                    <h4>Curated Moments</h4>
                                    <p>Thoughtful experiences made memorable.</p>
                                </div>

                            </div>

                        </div>

                        <Link
                            to="/about"
                            className="text-link"
                        >
                            Discover our Goa
                            <ArrowUpRight size={16} />
                        </Link>

                    </div>

                </div>

            </section>


            {/* ================= DESTINATIONS ================= */}

            <section className="section destinations-section">

                <div className="container">

                    <div className="destination-heading">

                        <div>

                            <span>THE GOA COLLECTION</span>

                            <h2>
                                Choose your
                                <br />
                                <em>kind of paradise.</em>
                            </h2>

                        </div>

                        <p>
                            Three moods. One unforgettable destination.
                            Find the Goa that feels most like you.
                        </p>

                    </div>


                    <div className="destination-grid">

                        {destinations.map((item, index) => (

                            <Link
                                to="/destinations"
                                className={`destination-card destination-card-${index + 1}`}
                                key={item.name}
                            >

                                <img
                                    src={item.image}
                                    alt={item.name}
                                />

                                <div className="destination-shade"></div>

                                <div className="destination-number">
                                    {item.number}
                                </div>

                                <div className="destination-content">

                                    <span className="destination-mood">
                                        {item.mood}
                                    </span>

                                    <div className="destination-location">
                                        <MapPin size={13} />
                                        {item.location}
                                    </div>

                                    <h3>
                                        {item.name}
                                    </h3>

                                    <div className="destination-explore">

                                        <span>
                                            Explore
                                        </span>

                                        <div>
                                            <ArrowUpRight size={17} />
                                        </div>

                                    </div>

                                </div>

                            </Link>

                        ))}

                    </div>


                    <div className="destination-bottom">

                        <span>
                            03 DESTINATIONS • ENDLESS POSSIBILITIES
                        </span>

                        <Link
                            to="/destinations"
                            className="secondary-btn"
                        >
                            Explore all destinations
                            <ArrowUpRight size={17} />
                        </Link>

                    </div>

                </div>

            </section>


            {/* ================= LUXURY STATEMENT ================= */}

            <section className="home-statement">

                <div className="home-statement-overlay"></div>

                <div className="container">

                    <div className="home-statement-content">

                        <span>THE GOA STATE OF MIND</span>

                        <h2>
                            Come for the
                            <br />
                            <em>sunset.</em>
                            <br />
                            Stay for the feeling.
                        </h2>

                        <p>
                            Because the best journeys aren't measured by how much
                            you see, but by how deeply you experience a place.
                        </p>

                    </div>

                </div>

            </section>


            {/* ================= CTA ================= */}

            
            {/* ================= GOA MAP ================= */}

            <section className="goa-map-section">

                <div className="goa-map-bg-circle goa-map-circle-one"></div>
                <div className="goa-map-bg-circle goa-map-circle-two"></div>

                <div className="container">

                    <div className="goa-map-header">

                        <div className="goa-map-label">
                            <span></span>
                            EXPLORE THE COAST
                            <span></span>
                        </div>

                        <h2>
                            Goa,
                            <br />
                            <em>mapped beautifully.</em>
                        </h2>

                        <p>
                            From the lively shores of North Goa to the peaceful
                            beaches of the South — discover the places that make
                            Goa unforgettable.
                        </p>

                    </div>


                    <div className="goa-map-layout">

                        {/* LEFT INFO */}

                        <div className="goa-map-info">

                            <div className="goa-map-index">
                                <span>01</span>
                                <div></div>
                                <span>03</span>
                            </div>

                            <div className="goa-map-info-content">

                                <span className="map-mini-label">
                                    YOUR GOA JOURNEY
                                </span>

                                <h3>
                                    One coast.
                                    <br />
                                    <em>Many moods.</em>
                                </h3>

                                <p>
                                    Follow the coastline and discover Goa through
                                    its beaches, heritage, food and slow moments.
                                </p>

                                <Link
                                    to="/destinations"
                                    className="map-explore-btn"
                                >
                                    <span>Explore destinations</span>
                                    <ArrowUpRight size={17} />
                                </Link>

                            </div>

                        </div>


                        {/* MAP */}

                        <div className="goa-map-visual">

                            <div className="map-top-label">
                                <MapPin size={12} />
                                GOA • INDIA
                            </div>


                            {/* Decorative grid */}

                            <div className="map-grid-lines"></div>


                            {/* Goa Map SVG */}

                            <svg
                                className="goa-map-svg"
                                viewBox="0 0 500 650"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-label="Stylized map of Goa"
                            >

                                {/* Goa coastline */}

                                <path
                                    className="goa-map-shape"
                                    d="
              M245 35
              C220 58 206 80 211 110
              C214 135 196 154 202 180
              C208 205 190 224 195 250
              C199 277 182 298 190 325
              C197 349 181 374 188 399
              C194 425 181 449 191 475
              C199 499 190 525 203 548
              C214 570 207 594 228 617
              C246 635 274 626 286 607
              C301 584 293 558 310 537
              C326 516 320 488 334 466
              C350 441 340 413 355 389
              C370 365 359 337 373 311
              C386 287 376 260 387 235
              C398 210 385 182 393 158
              C401 133 385 111 382 87
              C378 63 360 44 338 34
              C315 24 292 24 270 29
              Z
            "
                                />

                                {/* Route line */}

                                <path
                                    className="goa-route"
                                    d="
              M285 75
              C310 130 278 165 302 220
              C325 275 277 315 303 365
              C325 410 278 450 292 505
              C300 540 270 575 254 600
            "
                                />

                                {/* NORTH GOA */}

                                <circle
                                    className="map-point"
                                    cx="300"
                                    cy="125"
                                    r="7"
                                />

                                <circle
                                    className="map-point-glow"
                                    cx="300"
                                    cy="125"
                                    r="15"
                                />


                                {/* CENTRAL GOA */}

                                <circle
                                    className="map-point"
                                    cx="302"
                                    cy="320"
                                    r="7"
                                />

                                <circle
                                    className="map-point-glow"
                                    cx="302"
                                    cy="320"
                                    r="15"
                                />


                                {/* SOUTH GOA */}

                                <circle
                                    className="map-point"
                                    cx="270"
                                    cy="520"
                                    r="7"
                                />

                                <circle
                                    className="map-point-glow"
                                    cx="270"
                                    cy="520"
                                    r="15"
                                />

                            </svg>


                            {/* MAP LABELS */}

                            <div className="map-location map-location-north">
                                <span>01</span>
                                <div>
                                    <strong>NORTH GOA</strong>
                                    <small>Baga • Anjuna</small>
                                </div>
                            </div>


                            <div className="map-location map-location-central">
                                <span>02</span>
                                <div>
                                    <strong>CENTRAL GOA</strong>
                                    <small>Old Goa • Panjim</small>
                                </div>
                            </div>


                            <div className="map-location map-location-south">
                                <span>03</span>
                                <div>
                                    <strong>SOUTH GOA</strong>
                                    <small>Palolem • Agonda</small>
                                </div>
                            </div>


                            <div className="map-compass">
                                <span>N</span>
                                <div className="compass-arrow">↑</div>
                                <span>S</span>
                            </div>


                            <div className="map-coordinates">
                                15° 29′ N
                                <br />
                                73° 49′ E
                            </div>

                        </div>

                    </div>

                </div>

            </section>

        </main>
    );
};

export default Home;