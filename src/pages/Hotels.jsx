import {
    Star,
    MapPin,
    ArrowUpRight,
    Sparkles,
    Waves,
    Utensils,
    BedDouble,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./Hotels.css";

const hotels = [
    {
        number: "01",
        name: "Beachside Paradise",
        category: "BOUTIQUE BEACH RESORT",
        location: "Candolim • North Goa",
        rating: "4.8",
        reviews: "326 reviews",
        price: "₹6,500",
        image:
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=90",
        description:
            "Wake up to tropical mornings, golden beaches and the easy rhythm of North Goa.",
        features: ["Beach Access", "Pool", "Breakfast"],
    },

    {
        number: "02",
        name: "Palm Grove Resort",
        category: "TROPICAL RETREAT",
        location: "Palolem • South Goa",
        rating: "4.7",
        reviews: "241 reviews",
        price: "₹8,200",
        image:
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=90",
        description:
            "A peaceful tropical hideaway surrounded by palms, soft sands and the slower side of Goa.",
        features: ["Garden Villa", "Spa", "Restaurant"],
    },

    {
        number: "03",
        name: "The Coastal Villa",
        category: "PRIVATE LUXURY VILLA",
        location: "Anjuna • North Goa",
        rating: "4.9",
        reviews: "189 reviews",
        price: "₹12,500",
        image:
            "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=1400&q=90",
        description:
            "Private spaces, refined interiors and a beautifully intimate way to experience Goa.",
        features: ["Private Pool", "Villa Stay", "Chef Service"],
    },

    {
        number: "04",
        name: "Casa Solana",
        category: "HERITAGE BOUTIQUE STAY",
        location: "Fontainhas • Panjim",
        rating: "4.8",
        reviews: "174 reviews",
        price: "₹7,800",
        image:
            "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1400&q=90",
        description:
            "Stay among colourful Portuguese streets and discover the artistic soul of old Goa.",
        features: ["Heritage Rooms", "Café", "City Walks"],
    },

    {
        number: "05",
        name: "Azure Sands Retreat",
        category: "LUXURY COASTAL RESORT",
        location: "Morjim • North Goa",
        rating: "4.9",
        reviews: "298 reviews",
        price: "₹10,900",
        image:
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=90",
        description:
            "An elegant coastal escape for long mornings, quiet afternoons and unforgettable sunsets.",
        features: ["Ocean View", "Infinity Pool", "Spa"],
    },

    {
        number: "06",
        name: "Serene Sands",
        category: "SLOW LUXURY ESCAPE",
        location: "Agonda • South Goa",
        rating: "4.8",
        reviews: "215 reviews",
        price: "₹9,600",
        image:
            "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=90",
        description:
            "A calm retreat designed for barefoot mornings, ocean air and doing absolutely nothing.",
        features: ["Beachfront", "Yoga", "Organic Dining"],
    },
];

const Hotels = () => {
    return (
        <div className="hotels-page">

            {/* ================= HERO ================= */}

            <section className="inner-hero hotels-hero">

                <div className="hotels-hero-overlay"></div>

                <div className="container hotels-hero-content">

                    <div className="hotels-eyebrow">
                        <span></span>
                        STAY BEAUTIFULLY
                        <span></span>
                    </div>

                    <h1>
                        Wake up
                        <br />
                        <em>somewhere beautiful.</em>
                    </h1>

                    <p>
                        Discover oceanfront resorts, hidden tropical retreats and
                        character-filled stays where every morning feels a little
                        slower, every sunset feels a little warmer and Goa becomes
                        part of the stay itself.
                    </p>

                    <div className="hotel-hero-meta">

                        <div>
                            <strong>06</strong>
                            <span>Curated stays</span>
                        </div>

                        <div>
                            <strong>4.8</strong>
                            <span>Guest rating</span>
                        </div>

                        <div>
                            <strong>∞</strong>
                            <span>Ways to unwind</span>
                        </div>

                    </div>

                </div>

                <div className="hotels-scroll">
                    <span>SCROLL TO DISCOVER</span>
                    <div></div>
                </div>

            </section>




            {/* ================= INTRO ================= */}

            <section className="section hotels-intro">

                <div className="container">

                    <div className="hotels-intro-grid">

                        <div className="section-title">

                            <span>WHERE YOU STAY MATTERS</span>

                            <h2>
                                More than
                                <br />
                                a room.
                                <br />
                                <em>It's your Goa.</em>
                            </h2>

                        </div>

                        <div className="hotels-intro-copy">

                            <p className="hotels-large-text">
                                The right stay can change the entire rhythm of your
                                holiday. Wake up beside the sea, disappear into a
                                tropical garden or spend your evenings surrounded by
                                the energy of North Goa.
                            </p>

                            <p>
                                We've selected stays that bring something special to
                                the journey — beautiful design, thoughtful hospitality,
                                memorable locations and spaces you'll actually want
                                to spend time in.
                            </p>

                            <div className="hotel-highlights">

                                <div>
                                    <Waves size={18} />
                                    <span>Beachfront stays</span>
                                </div>

                                <div>
                                    <Sparkles size={18} />
                                    <span>Curated luxury</span>
                                </div>

                                <div>
                                    <BedDouble size={18} />
                                    <span>Beautiful rooms</span>
                                </div>

                                <div>
                                    <Utensils size={18} />
                                    <span>Goan flavours</span>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= STAYS ================= */}

            <section className="section hotels-list">

                <div className="container">

                    <div className="hotels-heading">

                        <div>

                            <span>THE STAY COLLECTION</span>

                            <h2>
                                Check in to
                                <br />
                                <em>something special.</em>
                            </h2>

                        </div>

                        <p>
                            Whether you want beach energy, tropical calm or private
                            luxury, find a stay that fits the way you want to experience Goa.
                        </p>

                    </div>


                    <div className="hotel-grid">

                        {hotels.map((hotel) => (

                            <article
                                className="hotel-card"
                                key={hotel.name}
                            >

                                {/* IMAGE */}

                                <div className="hotel-image">

                                    <img
                                        src={hotel.image}
                                        alt={hotel.name}
                                    />

                                    <div className="hotel-image-overlay"></div>

                                    <div className="hotel-top">

                                        <span className="hotel-number">
                                            {hotel.number}
                                        </span>

                                        <span className="hotel-rating">
                                            <Star size={12} fill="currentColor" />
                                            {hotel.rating}
                                        </span>

                                    </div>

                                    <div className="hotel-image-content">

                                        <span>
                                            {hotel.category}
                                        </span>

                                        <h3>
                                            {hotel.name}
                                        </h3>

                                    </div>

                                </div>


                                {/* BODY */}

                                <div className="hotel-body">

                                    <div className="hotel-location">

                                        <MapPin size={14} />

                                        {hotel.location}

                                    </div>

                                    <div className="hotel-review">
                                        ★ {hotel.rating}
                                        <span>{hotel.reviews}</span>
                                    </div>


                                    <p className="hotel-description">
                                        {hotel.description}
                                    </p>


                                    <div className="hotel-features">

                                        {hotel.features.map((feature) => (

                                            <span key={feature}>
                                                {feature}
                                            </span>

                                        ))}

                                    </div>


                                    <div className="hotel-bottom">

                                        <div className="hotel-price">

                                            <small>
                                                STARTING FROM
                                            </small>

                                            <strong>
                                                {hotel.price}
                                            </strong>

                                            <span>
                                                / night
                                            </span>

                                        </div>


                                        <Link
                                            to="/contact"
                                            className="hotel-btn"
                                        >

                                            <span>
                                                View Stay
                                            </span>

                                            <span className="hotel-btn-icon">
                                                <ArrowUpRight size={17} />
                                            </span>

                                        </Link>

                                    </div>

                                </div>

                            </article>

                        ))}

                    </div>

                </div>

            </section>


            {/* ================= STATEMENT ================= */}

            <section className="hotel-statement">

                <div className="hotel-statement-overlay"></div>

                <div className="hotel-statement-glow"></div>

                <div className="container">

                    <div className="hotel-statement-content">

                        <div className="statement-eyebrow">
                            <span></span>
                            THE ART OF STAYING
                            <span></span>
                        </div>

                        <h2>
                            Don't just
                            <br />
                            <em>stay in Goa.</em>
                            <br />
                            Feel it.
                        </h2>

                        <p>
                            The best stays become part of the journey — slow mornings
                            with the sound of waves, afternoon naps beneath swaying palms,
                            and evenings that make you forget what time it is.
                        </p>

                        <div className="statement-signature">
                            <span></span>
                            SLOW DOWN • STAY BEAUTIFULLY • LIVE THE GOA MOMENT
                            <span></span>
                        </div>

                    </div>

                </div>

            </section>

            {/* ================= CTA ================= */}

            <section className="hotels-cta">

                <div className="hotels-cta-glow"></div>

                <div className="container">

                    <div className="hotels-cta-inner">

                        <div className="hotels-cta-copy">

                            <div className="hotels-cta-eyebrow">
                                <span></span>
                                YOUR NEXT GOA STAY
                                <span></span>
                            </div>

                            <h2>
                                Stay somewhere
                                <br />
                                <em>worth waking up for.</em>
                            </h2>

                            <p>
                                From oceanfront mornings to private tropical hideaways,
                                choose a stay that becomes part of your Goa story —
                                not just a place to sleep.
                            </p>

                            <div className="hotels-cta-features">

                                <span>✦ Handpicked stays</span>
                                <span>✦ Beautiful locations</span>
                                <span>✦ Slow luxury</span>

                            </div>

                        </div>

                        <div className="hotels-cta-action">

                            <div className="cta-small-text">
                                <span>READY TO CHECK IN?</span>
                                <strong>Make Goa your escape.</strong>
                            </div>

                            <Link
                                to="/packages"
                                className="hotels-cta-button"
                            >
                                <span>Explore Goa Packages</span>

                                <span className="hotels-cta-arrow">
                                    <ArrowUpRight size={18} />
                                </span>
                            </Link>

                        </div>

                    </div>

                </div>

            </section>

        </div>
    );
};

export default Hotels;