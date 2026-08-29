import {
    CalendarDays,
    Plane,
    TrainFront,
    Wallet,
    Utensils,
    Map,
    Sun,
    Waves,
    Smartphone,
    ShieldCheck,
    Clock3,
    Compass,
    ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";

import "./TravelGuide.css";

const tips = [
    {
        number: "01",
        icon: CalendarDays,
        title: "Best Time to Visit",
        category: "WHEN TO GO",
        text:
            "October to May brings Goa's most comfortable travel season, with sunny days, pleasant evenings and ideal conditions for beaches, sightseeing and outdoor adventures.",
        detail: "Peak Season • Oct – May",
    },

    {
        number: "02",
        icon: Plane,
        title: "Arriving by Air",
        category: "GETTING HERE",
        text:
            "Goa is served by Manohar International Airport in North Goa and Dabolim Airport in South Goa, making the state easily accessible from major Indian cities.",
        detail: "North Goa • South Goa",
    },

    {
        number: "03",
        icon: TrainFront,
        title: "Arriving by Train",
        category: "GETTING HERE",
        text:
            "Madgaon and Thivim are the two most useful railway stations for travellers. Choose your station based on whether you're staying in South or North Goa.",
        detail: "Thivim • Madgaon",
    },

    {
        number: "04",
        icon: Wallet,
        title: "Plan Your Budget",
        category: "TRAVEL SMART",
        text:
            "Goa works beautifully for every kind of traveller. Choose comfortable homestays and local cafés for value or upgrade to boutique resorts, private transfers and curated experiences.",
        detail: "Budget • Comfort • Luxury",
    },

    {
        number: "05",
        icon: Utensils,
        title: "Taste Local Goa",
        category: "FOOD & FLAVOURS",
        text:
            "Don't leave without exploring Goan cuisine. Try seafood, fish curry rice, local bakery treats, traditional curries and Portuguese-influenced dishes.",
        detail: "Seafood • Cafés • Local Cuisine",
    },

    {
        number: "06",
        icon: Map,
        title: "Getting Around",
        category: "MOVE AROUND",
        text:
            "A scooter is perfect for exploring Goa at your own pace. For families and groups, private cabs offer more comfort and convenience throughout the journey.",
        detail: "Scooter • Cab • Private Transfer",
    },

    {
        number: "07",
        icon: Sun,
        title: "Chase the Sun",
        category: "GOA MOMENTS",
        text:
            "Start early for peaceful beaches and save the evening for a beautiful sunset. The changing light across Goa's coastline creates some of its most memorable moments.",
        detail: "Sunrise • Golden Hour • Sunset",
    },

    {
        number: "08",
        icon: Waves,
        title: "Beach Days",
        category: "COAST & SEA",
        text:
            "From energetic North Goa beaches to quieter southern shores, choose your coastline according to your mood. Keep a little time free for an unexpected beach stop.",
        detail: "North • South • Hidden Shores",
    },

    {
        number: "09",
        icon: Smartphone,
        title: "Stay Connected",
        category: "TRAVEL ESSENTIALS",
        text:
            "Keep mobile data, maps and digital payments ready. Download important directions before heading towards quieter areas where connectivity can occasionally be limited.",
        detail: "Maps • Data • Digital Payments",
    },

    {
        number: "10",
        icon: ShieldCheck,
        title: "Travel Comfortably",
        category: "GOOD TO KNOW",
        text:
            "Carry sunscreen, sunglasses, comfortable footwear and light clothing. Keep valuables secure and follow local beach and road safety guidelines.",
        detail: "Sunscreen • Safety • Comfort",
    },

    {
        number: "11",
        icon: Clock3,
        title: "Slow Down",
        category: "THE GOA WAY",
        text:
            "Goa isn't a destination to rush through. Leave breathing room between plans for long lunches, roadside discoveries, spontaneous swims and sunset conversations.",
        detail: "Less Rush • More Moments",
    },

    {
        number: "12",
        icon: Compass,
        title: "Explore Beyond",
        category: "DISCOVER MORE",
        text:
            "Look beyond the famous beaches. Discover heritage neighbourhoods, local markets, waterfalls, churches, spice plantations and quieter corners of the countryside.",
        detail: "Culture • Nature • Discovery",
    },
];

const TravelGuide = () => {
    return (
        <div className="travel-guide-page">

            {/* =====================================
          HERO
      ===================================== */}

            <section className="inner-hero guide-hero">

                <div className="guide-hero-overlay"></div>

                <div className="container guide-hero-content">

                    <div className="guide-eyebrow">
                        <span></span>
                        YOUR GOA COMPASS
                        <span></span>
                    </div>

                    <h1>
                        Travel Goa,
                        <br />
                        <em>the right way.</em>
                    </h1>

                    <p>
                        Know when to visit, where to stay, how to get around,
                        what to eat and which experiences are worth your time.
                        Everything you need to turn a Goa trip into a beautifully
                        effortless escape.
                    </p>

                    <div className="guide-hero-meta">

                        <div>
                            <strong>12+</strong>
                            <span>Essential travel tips</span>
                        </div>

                        <div>
                            <strong>4</strong>
                            <span>Unique Goa regions</span>
                        </div>

                        <div>
                            <strong>105 KM</strong>
                            <span>Coastline to discover</span>
                        </div>

                    </div>

                </div>

                <div className="guide-scroll">
                    <span>SCROLL TO DISCOVER</span>
                    <div></div>
                </div>

            </section>


            {/* =====================================
          INTRO
      ===================================== */}

            <section className="section guide-intro">

                <div className="container">

                    <div className="guide-intro-grid">

                        <div className="section-title">

                            <span>BEFORE YOU GO</span>

                            <h2>
                                Travel less
                                <br />
                                like a tourist.
                                <br />
                                <em>Feel more like a local.</em>
                            </h2>

                        </div>

                        <div className="guide-intro-copy">

                            <p className="guide-large-text">
                                The best Goa trips aren't built around a packed
                                checklist. They're built around knowing when to
                                explore, when to slow down and where to leave room
                                for something unexpected.
                            </p>

                            <p>
                                Use this guide to understand the essentials before
                                your journey — from the best season and transport
                                options to food, beaches, budgets and those small
                                details that make travelling easier.
                            </p>

                            <div className="guide-points">

                                <div>
                                    <span>01</span>
                                    <strong>Plan the essentials</strong>
                                </div>

                                <div>
                                    <span>02</span>
                                    <strong>Leave room for discovery</strong>
                                </div>

                                <div>
                                    <span>03</span>
                                    <strong>Travel at your own pace</strong>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =====================================
          GUIDE CARDS
      ===================================== */}

            <section className="section guide-section">

                <div className="container">

                    <div className="guide-heading">

                        <div>

                            <span>YOUR GOA PLAYBOOK</span>

                            <h2>
                                Know before
                                <br />
                                <em>you go.</em>
                            </h2>

                        </div>

                        <p>
                            Everything from arrival and transport to food,
                            beaches and everyday travel tips — thoughtfully
                            put together for a smoother Goa escape.
                        </p>

                    </div>


                    <div className="guide-grid">

                        {tips.map((item) => {

                            const Icon = item.icon;

                            return (

                                <article
                                    className="guide-card"
                                    key={item.number}
                                >

                                    <div className="guide-card-top">

                                        <span className="guide-number">
                                            {item.number}
                                        </span>

                                        <div className="guide-icon">
                                            <Icon size={21} />
                                        </div>

                                    </div>

                                    <span className="guide-category">
                                        {item.category}
                                    </span>

                                    <h3>
                                        {item.title}
                                    </h3>

                                    <p>
                                        {item.text}
                                    </p>

                                    <div className="guide-detail">
                                        <span></span>
                                        {item.detail}
                                    </div>

                                    <div className="guide-card-line"></div>

                                </article>

                            );

                        })}

                    </div>

                </div>

            </section>


            {/* =====================================
          GOLDEN RULE
      ===================================== */}

            <section className="guide-note">

                <div className="guide-note-overlay"></div>

                <div className="container">

                    <div className="guide-note-content">

                        <span>THE GOA TRAVEL PHILOSOPHY</span>

                        <h2>
                            Leave room
                            <br />
                            for <em>the unexpected.</em>
                        </h2>

                        <p>
                            The best Goa moments rarely appear on an itinerary.
                            They happen when you take the longer road, stop at a
                            quiet beach, follow the smell of something delicious
                            or stay a little longer to watch the sky change colour.
                        </p>

                        <div className="guide-note-signature">
                            <span></span>
                            TRAVEL SLOW • DISCOVER MORE • FEEL GOA
                            <span></span>
                        </div>

                    </div>

                </div>

            </section>

            {/* =====================================
          CTA
      ===================================== */}

          <section className="guide-cta">

  <div className="container">

    <div className="guide-cta-inner">

      <div>

        <span>
          YOUR GOA ESCAPE AWAITS
        </span>

        <h2>
          Less planning.
          <br />
          More <em>Goa.</em>
        </h2>

        <p>
          Choose your dates, pick your pace and let us take care
          of the details. Your only job is to enjoy the journey.
        </p>

      </div>

      <Link
        to="/packages"
        className="guide-cta-button"
      >
        Discover Your Goa
        <ArrowUpRight size={18} />
      </Link>

    </div>

  </div>

</section>

        </div>
    );
};

export default TravelGuide;