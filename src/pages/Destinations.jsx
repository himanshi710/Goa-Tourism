import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import "./Destinations.css";

const places = [
    {
        name: "North Goa",
        text: "Beaches, nightlife, cafés & adventure.",
        image:
            "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=90",
    },
    {
        name: "South Goa",
        text: "Peaceful beaches and slow escapes.",
        image:
            "https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&w=1200&q=90",
    },
    {
        name: "Panjim",
        text: "Colourful streets and riverside charm.",
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAoGKhRmfUmGWEUc8wE8vudEWWfNnXSqOofC8EBxyLXw&s=10",
    },
    {
        name: "Old Goa",
        text: "History, heritage and timeless architecture.",
        image:
            "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=90",
    },
    {
        name: "Vagator",
        text: "Clifftop views and unforgettable sunsets.",
        image:
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90",
    },
    {
        name: "Palolem",
        text: "A tropical escape in South Goa.",
        image:
            "https://images.unsplash.com/photo-1493552152660-f915ab47ae9d?auto=format&fit=crop&w=1200&q=90",
    },
    {
        name: "Anjuna",
        text: "Bohemian vibes, flea markets and beach cafés.",
        image:
            "https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&w=1200&q=90",
    },
    {
        name: "Baga",
        text: "Water sports, food, music and beach life.",
        image:
            "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=90",
    },
    {
        name: "Calangute",
        text: "A lively beach filled with energy and experiences.",
        image:
            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=90",
    },
    {
        name: "Agonda",
        text: "Slow mornings, soft sands and peaceful sunsets.",
        image:
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90",
    }, {
        name: "Morjim",
        text: "Quiet coastline and beautiful natural surroundings.",
        image:
            "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=90",
    },
    {
        name: "Chapora",
        text: "Fort views, dramatic cliffs and magical sunsets.",
        image:
            "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1200&q=90",
    },
    {
        name: "Candolim",
        text: "Elegant beach escapes, seaside cafés and relaxing coastal walks.",
        image:
            "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=90",
    },
    {
        name: "Betalbatim",
        text: "A quiet coastal retreat with golden sands, greenery and peaceful sunsets.",
        image:
            "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=90",
    },


];

const Destinations = () => {
    return (
        <main className="destinations-page">

            {/* HERO */}
            <section className="destination-hero">

                <div className="destination-hero-image"></div>

                <div className="destination-hero-overlay"></div>

                <div className="container destination-hero-content">

                    <div className="destination-label">
                        <span></span>
                        BEYOND THE BEACHES
                    </div>

                    <h1>
                        Find Your
                        <br />
                        <em>Goa.</em>
                    </h1>

                    <p className="hero-main-text">
                        Wake up to golden shores, wander through colourful
                        Portuguese streets, taste the flavours of the Konkan,
                        and end the day beneath a sky painted by the Arabian Sea.
                    </p>

                    <p className="hero-small-text">
                        From lively North Goa to the peaceful shores of the south —
                        discover a side of Goa that feels completely yours.
                    </p>

                    <div className="hero-stats">

                        <div>
                            <strong>25+</strong>
                            <span>Places to Explore</span>
                        </div>

                        <div>
                            <strong>105 km</strong>
                            <span>Beautiful Coastline</span>
                        </div>

                        <div>
                            <strong>∞</strong>
                            <span>Ways to Experience</span>
                        </div>

                    </div>

                    <div className="hero-highlights">

                        <div>
                            <span className="highlight-dot"></span>
                            Beaches
                        </div>

                        <div>
                            <span className="highlight-dot"></span>
                            Heritage
                        </div>

                        <div>
                            <span className="highlight-dot"></span>
                            Food
                        </div>

                        <div>
                            <span className="highlight-dot"></span>
                            Adventure
                        </div>

                    </div>

                </div>

                <div className="hero-scroll">
                    <span>SCROLL TO EXPLORE</span>
                    <div></div>
                </div>

            </section>

            {/* INTRO */}

            <section className="destination-intro section">
                <div className="container">

                    <div className="intro-grid">

                        <div className="section-title">

                            <span>DISCOVER THE MANY SIDES OF GOA</span>

                            <h2>
                                One coastline.
                                <br />
                                Endless ways to feel Goa.
                            </h2>

                        </div>

                        <div className="intro-content">

                            <p>
                                Goa is more than sun-soaked beaches and lazy afternoons.
                                From the lively shores of North Goa to the quiet charm of
                                the south, every corner has a different mood, rhythm and
                                story to tell.
                            </p>

                            <p>
                                Wander through colourful Portuguese streets, discover
                                hidden beaches, taste authentic Goan flavours, chase
                                unforgettable sunsets or simply slow down beneath a palm
                                tree. Whether you come for adventure, culture, nightlife
                                or peace, Goa lets you experience it your way.
                            </p>

                            <div className="intro-highlight">
                                <span>01</span>
                                <strong>Find your Goa</strong>
                                <small>
                                    Beaches · Heritage · Food · Nature · Nightlife
                                </small>
                            </div>

                        </div>

                    </div>

                </div>
                ```

            </section>



            {/* DESTINATIONS */}

            <section className="places-section">

                <div className="container">

                    <div className="places-heading">

                        <div>
                            <span>GOA COLLECTION</span>
                            <h2>Places worth discovering.</h2>
                        </div>

                        <p>
                            From buzzing North Goa to peaceful southern
                            shores, your perfect escape is here.
                        </p>

                    </div>


                    <div className="places-grid">

                        {places.map((place, index) => (

                            <Link
                                to="/contact"
                                className={`place-card ${index === 0 ? "place-card-large" : ""
                                    }`}
                                key={place.name}
                            >

                                <img
                                    src={place.image}
                                    alt={place.name}
                                />

                                <div className="place-dark"></div>

                                <div className="place-number">
                                    {String(index + 1).padStart(2, "0")}
                                </div>

                                <div className="place-content">

                                    <div>

                                        <div className="place-location">
                                            <MapPin size={13} />
                                            Goa, India
                                        </div>

                                        <h3>{place.name}</h3>

                                        <p>{place.text}</p>

                                    </div>

                                    <div className="place-bottom">

                                        <span>EXPLORE PLACE</span>

                                        <div className="place-arrow">
                                            <ArrowUpRight size={18} />
                                        </div>

                                    </div>

                                </div>

                            </Link>

                        ))}

                    </div>

                </div>

            </section>

            {/* CTA */}
            <section className="destination-cta">

                <div className="cta-overlay"></div>

                <div className="container cta-content">

                    <span>THE NEXT CHAPTER IS YOURS</span>

                    <h2>
                        Your Goa.
                        <br />
                        Your <em>kind of escape.</em>
                    </h2>

                    <p>
                        From hidden beaches and golden sunsets to vibrant nights and
                        slow mornings by the sea — discover a side of Goa that feels
                        made just for you.
                    </p>

                    <Link to="/packages" className="cta-button">
                        Start Your Goa Journey
                        <ArrowUpRight size={17} />
                    </Link>

                </div>
                ```

            </section>


        </main>
    );
};

export default Destinations;