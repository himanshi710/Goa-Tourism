import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Waves,
  Sun,
  Utensils,
  Camera,
  Music,
  Heart,
  MapPin,
  Bike,
  Coffee,
  Sparkles,
  X,
  ArrowRight,
} from "lucide-react";

import "./Beaches.css";


/* =========================
   BEACH DATA
========================= */

const beaches = [
  {
    name: "Baga Beach",
    number: "01",
    type: "Lively Escape",
    location: "North Goa",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJEiGR4ix9Oxtxr5BfufSr-dT92RO5toVZYbISj9qotZeLJQ7jhx12Q-U&s=10",
    description:
      "The energetic heart of Goa, where golden sands meet beach shacks, music, water sports and unforgettable evenings.",
    detail: "Best for • Nightlife • Water Sports • Food",
  },

  {
    name: "Anjuna Beach",
    number: "02",
    type: "Bohemian Soul",
    location: "North Goa",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4LftSnWn085RWTDow7Pkji31tCpFrxod6pCLKPAQO_btSOoGKVwkrN4M&s=10",
    description:
      "A free-spirited coastline filled with colourful sunsets, creative energy, flea markets and Goa's unmistakable bohemian charm.",
    detail: "Best for • Cafés • Markets • Sunset",
  },

  {
    name: "Vagator Beach",
    number: "03",
    type: "Sunset Haven",
    location: "North Goa",
  image:
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuLFajdv1WmE1v-XPao8RY6xe5ZT-fsesTXZh2BNii7A&s=10",
    description:
      "Dramatic red cliffs, sweeping sea views and magical sunsets make Vagator one of Goa's most atmospheric shores.",
    detail: "Best for • Sunsets • Photography • Music",
  },

  {
    name: "Palolem Beach",
    number: "04",
    type: "Quiet Paradise",
    location: "South Goa",
   image:
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv35cpPOCV4MqrANaFmgGJzBbkz_u71mWG7HNMsQz9HYlu8Y9DAnmAdtZf&s=10",
    description:
      "A peaceful crescent of soft sand and swaying palms, perfect for slowing down and enjoying Goa at its gentlest.",
    detail: "Best for • Relaxing • Couples • Kayaking",
  },

  {
    name: "Calangute Beach",
    number: "05",
    type: "Queen of Beaches",
    location: "North Goa",
    image:
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvhKzIBp-qORYJSzU9bwMhac5o-MdbYzi72Yh_BkUr5xTG0VTv46P1e-Ot&s=10",
    description:
      "One of Goa's most iconic beaches, offering a lively mix of golden sand, beach cafés, shopping and ocean adventures.",
    detail: "Best for • Families • Shopping • Water Sports",
  },

  {
    name: "Candolim Beach",
    number: "06",
    type: "Easygoing Coast",
    location: "North Goa",
image:
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgWMNoEaE_52U6QYrf_Km3CqP-KpxgiYXr7TPKQ8Wu9w&s=10",
    description:
      "A relaxed stretch of coastline where long beach walks, peaceful cafés and beautiful Arabian Sea views come together.",
    detail: "Best for • Walks • Couples • Relaxing",
  },

  {
    name: "Morjim Beach",
    number: "07",
    type: "Nature Escape",
    location: "North Goa",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGWl0x8nQDQa7YE980aeY3oJqed1efzQ2FQgxq9ceNm_qumBZhu_Dm8og&s=10",
    description:
      "A quieter coastal retreat known for wide sandy shores, peaceful surroundings and a laid-back atmosphere.",
    detail: "Best for • Nature • Peace • Long Walks",
  },

  {
    name: "Ashwem Beach",
    number: "08",
    type: "Minimal & Calm",
    location: "North Goa",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJilbhuqE6DWWsKEYRQnl2MbMynN-EI929LZ-8cEYIKA&s=10",
    description:
      "Soft sands, gentle waves and an uncluttered coastline make Ashwem perfect for travellers seeking a slower side of Goa.",
    detail: "Best for • Wellness • Quiet Time • Cafés",
  },

  {
    name: "Arambol Beach",
    number: "09",
    type: "Free Spirit",
    location: "North Goa",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5tTwov2nYaLEHRDV5uGxVDmoCWVmNs7IQZpDKIWy8WTNdArQYWvtOUJs&s=10",
    description:
      "A colourful and creative beach with an alternative spirit, lively evenings, music and a strong backpacker culture.",
    detail: "Best for • Music • Backpackers • Sunset",
  },

  {
    name: "Colva Beach",
    number: "10",
    type: "South Coast Classic",
    location: "South Goa",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBNmPTn0lbFkEjEGgI2_RFXbebFpvdHp7g0r-azjo-k6gK1P5Tllcmo4uT&s=10",
    description:
      "A beautiful South Goa favourite with a broad sandy shoreline, local food and a relaxed coastal atmosphere.",
    detail: "Best for • Families • Food • Evening Walks",
  },

  {
    name: "Benaulim Beach",
    number: "11",
    type: "Slow Living",
    location: "South Goa",
    image:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1400&q=90",
    description:
      "Away from the busiest tourist spots, Benaulim offers peaceful mornings, soft sands and an authentic Goan rhythm.",
    detail: "Best for • Relaxing • Local Life • Couples",
  },

  {
    name: "Agonda Beach",
    number: "12",
    type: "Serene Hideaway",
    location: "South Goa",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIkICmS08TtbvjREJUNAhD2CePXLvW8hhG8PTggtZ-3qSG6-IXmxFwLd4&s=10",
    description:
      "A tranquil stretch of coastline surrounded by palms, perfect for disconnecting from busy routines and reconnecting with nature.",
    detail: "Best for • Serenity • Yoga • Couples",
  },

  {
    name: "Butterfly Beach",
    number: "13",
    type: "Secret Cove",
    location: "South Goa",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEMnMQl330U_ZLG9nayCV9UtKXUeGjo-04HPDw4rt27PqW0XV6AcpGqtE&s=10",
    description:
      "A secluded little cove surrounded by natural beauty, offering an intimate escape away from Goa's more popular beaches.",
    detail: "Best for • Hidden Spots • Photography • Nature",
  },

  {
    name: "Cola Beach",
    number: "14",
    type: "Lagoon Paradise",
    location: "South Goa",
    image:
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf8TB8Bwkh1rADEC1OGI4ZL1kwmUR-fgm_-cYmT0EPjg&s=10",
    description:
      "A stunning and peaceful beach where a natural lagoon meets the sea, creating one of Goa's most memorable landscapes.",
    detail: "Best for • Nature • Couples • Photography",
  },

  {
    name: "Cabo de Rama Beach",
    number: "15",
    type: "Wild & Untouched",
    location: "South Goa",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ156XUChM1zg6UBeg5woCgJ7gXyFt6KVxFyg6YP1szpeNbhQquYPL-e01s&s=10",
    description:
      "A dramatic and less-developed coastline surrounded by greenery and cliffs, ideal for travellers looking for an offbeat escape.",
    detail: "Best for • Adventure • Cliffs • Hidden Beaches",
  },
];

/* =========================
   EXPERIENCE DATA
========================= */

const experiences = [
  {
    id: "water",
    title: "Water Sports",
    subtitle: "Adventure on the Arabian Sea",
    icon: <Waves />,
    image:
      "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1200&q=90",
    description:
      "Turn your beach day into an adventure with Goa's exciting water experiences. From parasailing high above the sea to kayaking through calm waters, there is something for every level of thrill.",
    activities: [
      "Parasailing",
      "Jet Skiing",
      "Kayaking",
      "Banana Boat",
      "Scuba Diving",
    ],
    locations: "Baga • Calangute • Candolim",
  },

  {
    id: "sunset",
    title: "Sunsets",
    subtitle: "Golden hours by the sea",
    icon: <Sun />,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90",
    description:
      "When the sun begins to disappear into the Arabian Sea, Goa slows down. Find a quiet spot on the sand and watch the sky transform into shades of gold and orange.",
    activities: [
      "Sunset Walks",
      "Beach Photography",
      "Cliff Views",
      "Sunset Cafés",
      "Evening Cruises",
    ],
    locations: "Vagator • Anjuna • Palolem",
  },

  {
    id: "shacks",
    title: "Beach Shacks",
    subtitle: "Eat, relax & enjoy the coast",
    icon: <Utensils />,
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=90",
    description:
      "Pull up a chair beside the sea and enjoy the flavours of Goa. Fresh seafood, local recipes, chilled drinks and relaxed music make beach shacks part of the Goan experience.",
    activities: [
      "Fresh Seafood",
      "Goan Cuisine",
      "Beach Dining",
      "Live Music",
      "Evening Vibes",
    ],
    locations: "Baga • Anjuna • Morjim",
  },

  {
    id: "hidden",
    title: "Hidden Coves",
    subtitle: "Quiet corners of Goa",
    icon: <MapPin />,
    image:
      "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1200&q=90",
    description:
      "Leave the busy beaches behind and discover peaceful stretches of coastline where the only sounds are waves, wind and swaying palms.",
    activities: [
      "Quiet Beaches",
      "Nature Walks",
      "Photography",
      "Picnics",
      "Peaceful Escapes",
    ],
    locations: "South Goa • Cola • Agonda",
  },
];


/* =========================
   10 BEACH EXPERIENCES
========================= */

const beachExperiences = [
  {
    icon: <Waves />,
    number: "01",
    title: "Chase the waves",
    text:
      "Surf, kayak, parasail or simply let the Arabian Sea set the pace for your day.",
  },

  {
    icon: <Sun />,
    number: "02",
    title: "Stay for sunset",
    text:
      "Watch the coastline turn golden as the sun slowly disappears beyond the Arabian Sea.",
  },

  {
    icon: <Sparkles />,
    number: "03",
    title: "Beachside evenings",
    text:
      "Sink your feet into the sand, enjoy chilled drinks and let the evening unfold without a plan.",
  },

  {
    icon: <Utensils />,
    number: "04",
    title: "Taste Goa",
    text:
      "Discover fresh seafood, spicy curries, local flavours and unforgettable meals by the coast.",
  },

  {
    icon: <Camera />,
    number: "05",
    title: "Capture the moment",
    text:
      "From dramatic cliffs to colourful skies, every corner of Goa gives you a frame worth keeping.",
  },

  {
    icon: <Music />,
    number: "06",
    title: "Feel the rhythm",
    text:
      "Experience beach clubs, live music and vibrant nights that keep Goa awake after dark.",
  },

  {
    icon: <Heart />,
    number: "07",
    title: "Slow down together",
    text:
      "Find a quiet stretch of sand, share a sunset and create simple moments with someone special.",
  },

  {
    icon: <MapPin />,
    number: "08",
    title: "Find hidden shores",
    text:
      "Step away from the crowded spots and discover peaceful coastal corners waiting to be explored.",
  },

  {
    icon: <Bike />,
    number: "09",
    title: "Ride the coastline",
    text:
      "Take the scenic route, feel the sea breeze and explore Goa's beaches at your own rhythm.",
  },

  {
    icon: <Coffee />,
    number: "10",
    title: "Slow mornings",
    text:
      "Wake up late, sip your coffee by the sea and let a peaceful Goan morning take its time.",
  },
];


/* =========================
   COMPONENT
========================= */

const Beaches = () => {
  const [activeExperience, setActiveExperience] = useState(null);

  return (
    <div className="beaches-page">


      {/* =================================
          HERO
      ================================= */}

      <section className="inner-hero beaches-hero">

        <div className="inner-hero-overlay"></div>

        <div className="container inner-hero-content">

          <div className="hero-mini-label">
            <span></span>
            GOA • ARABIAN SEA • COASTAL ESCAPES
            <span></span>
          </div>

          <h1>
            Find your
            <br />
            <em>perfect shore.</em>
          </h1>

          <p className="hero-description">
            From the energetic beaches of North Goa to the peaceful
            shores of the south, discover coastal escapes made for
            sunsets, adventure, slow mornings and unforgettable moments.
          </p>


          {/* HERO STATS */}

          <div className="hero-details">

            <div className="hero-detail-item">
              <strong>40+</strong>
              <span>Beaches to explore</span>
            </div>

            <div className="hero-detail-item">
              <strong>105 KM</strong>
              <span>Beautiful coastline</span>
            </div>

            <div className="hero-detail-item">
              <strong>365</strong>
              <span>Days of coastal charm</span>
            </div>

          </div>


          {/* CLICKABLE EXPERIENCE BUTTONS */}

          <div className="hero-tags">

            {experiences.map((experience) => (

              <button
                key={experience.id}
                className="hero-tag"
                onClick={() => setActiveExperience(experience)}
              >

                {experience.icon}

                <span>
                  {experience.title}
                </span>

                <ArrowRight size={14} />

              </button>

            ))}

          </div>

        </div>


        {/* SCROLL */}

        <div className="hero-scroll">

          <span>DISCOVER THE COAST</span>

          <div></div>

        </div>

      </section>


      {/* =================================
          EXPERIENCE MODAL
      ================================= */}

      {activeExperience && (

        <div
          className="experience-modal"
          onClick={() => setActiveExperience(null)}
        >

          <div
            className="experience-modal-card"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setActiveExperience(null)}
              aria-label="Close"
            >
              <X size={20} />
            </button>


            <div className="modal-image">

              <img
                src={activeExperience.image}
                alt={activeExperience.title}
              />

            </div>


            <div className="modal-content">

              <span className="modal-label">
                GOA EXPERIENCE
              </span>

              <h2>
                {activeExperience.title}
              </h2>

              <h4>
                {activeExperience.subtitle}
              </h4>

              <p>
                {activeExperience.description}
              </p>


              <div className="modal-location">

                <MapPin size={15} />

                {activeExperience.locations}

              </div>


              <div className="modal-activities">

                {activeExperience.activities.map(
                  (activity) => (
                    <span key={activity}>
                      {activity}
                    </span>
                  )
                )}

              </div>


              <Link
                to="/packages"
                className="modal-button"
                onClick={() => setActiveExperience(null)}
              >
                Explore Goa Experiences
                <ArrowRight size={16} />
              </Link>

            </div>

          </div>

        </div>

      )}


      {/* =================================
          INTRO
      ================================= */}

      <section className="beach-intro section">

        <div className="container">

          <div className="intro-layout">

            <div className="section-title">

              <span>
                THE GOAN COASTLINE
              </span>

              <h2>
                Not every
                <br />
                beach feels
                <br />
                <em>the same.</em>
              </h2>

            </div>


            <div className="intro-copy">

              <p className="large-text">
                Goa's coastline changes character with every turn.
                Some shores wake up with music and adventure, while
                others invite you to slow down beneath the palms.
              </p>

              <p>
                Whether you're looking for vibrant beach life,
                hidden corners, unforgettable sunsets or a quiet
                escape, there's a stretch of sand waiting for your
                kind of Goa.
              </p>


              <div className="intro-meta">

                <div>
                  <strong>40+</strong>
                  <span>Beaches to explore</span>
                </div>

                <div>
                  <strong>105 KM</strong>
                  <span>Coastline</span>
                </div>

                <div>
                  <strong>365</strong>
                  <span>Days of sunshine</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =================================
          BEACHES
      ================================= */}

     <section className="section beaches-list">

  <div className="container">

    {/* SECTION HEADER */}

    <div className="section-heading-row">

      <div className="section-title">

        <span>EXPLORE THE SHORELINE</span>

        <h2>
          Four beaches.
          <br />
          <em>Four different moods.</em>
        </h2>

      </div>

      <div className="beaches-heading-copy">

        <p>
          Goa's beaches each have their own personality. Find a
          lively stretch for adventure, a creative corner for sunset,
          or a peaceful shore where time seems to slow down.
        </p>

        <span className="beach-count">
          04 / FEATURED SHORES
        </span>

      </div>

    </div>


    {/* BEACH CARDS */}

    <div className="beach-grid">

      {beaches.map((beach) => (

        <article
          className="beach-card"
          key={beach.name}
        >

          {/* IMAGE */}

          <div className="beach-image">

            <img
              src={beach.image}
              alt={`${beach.name} Goa`}
            />

            <div className="image-shade"></div>

            <span className="beach-number">
              {beach.number}
            </span>

            <span className="beach-type">
              {beach.type}
            </span>

          </div>


          {/* CONTENT */}

          <div className="beach-content">

            <div className="beach-location">

              <MapPin size={14} />

              <span>{beach.location}</span>

            </div>


            <div className="beach-title-row">

              <h3>
                {beach.name}
              </h3>

              <span className="beach-small-number">
                {beach.number}
              </span>

            </div>


            <p className="beach-description">
              {beach.description}
            </p>


            {/* DETAILS */}

            <div className="beach-detail">

              <Sparkles size={15} />

              <span>
                {beach.detail}
              </span>

            </div>


            {/* FOOTER */}

            <div className="beach-card-footer">

              <Link
                to="/contact"
                className="beach-link"
              >
                Discover beach

                <ArrowRight size={17} />

              </Link>

              <span className="beach-arrow">
                ↗
              </span>

            </div>

          </div>

        </article>

      ))}

    </div>


    {/* BOTTOM NOTE */}

    <div className="beaches-bottom-note">

      <div className="bottom-line"></div>

      <p>
        North for energy.
        South for serenity.
        <strong> Goa has a shore for every story.</strong>
      </p>

      <div className="bottom-line"></div>

    </div>

  </div>

</section>


      {/* =================================
          10 EXPERIENCES
      ================================= */}

      <section className="beach-experience">

        <div className="container">


          <div className="experience-heading">

            <span>
              MORE THAN JUST A BEACH
            </span>

            <h2>
              Make your Goa days
              <br />
              <em>worth remembering.</em>
            </h2>

          </div>


          <div className="experience-grid">

            {beachExperiences.map((experience) => (

              <div
                className="experience-item"
                key={experience.number}
              >

                <div className="experience-icon">
                  {experience.icon}
                </div>


                <div>

                  <span>
                    {experience.number} / EXPERIENCE
                  </span>

                  <h3>
                    {experience.title}
                  </h3>

                  <p>
                    {experience.text}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =================================
          CTA
      ================================= */}

     <section className="beaches-cta">

  <div className="beaches-cta-overlay"></div>

  <div className="container beaches-cta-content">

    <div className="cta-mini-label">
      <span></span>
      YOUR GOA STORY STARTS HERE
      <span></span>
    </div>

    <h2>
      Leave the plans.
      <br />
      <em>Follow the sea.</em>
    </h2>

    <p>
      Chase the waves in the morning, disappear into a quiet cove
      by afternoon and watch the sky turn gold at sunset.
      Your perfect Goan escape is waiting.
    </p>


    <div className="cta-highlights">

      <div>
        <strong>01</strong>
        <span>Choose your beach</span>
      </div>

      <div>
        <strong>02</strong>
        <span>Plan your escape</span>
      </div>

      <div>
        <strong>03</strong>
        <span>Make the moment yours</span>
      </div>

    </div>


    <Link
      to="/packages"
      className="cta-button"
    >
      Discover Your Goa
      <ArrowRight size={17} />
    </Link>

  </div>

</section>

    </div>
  );
};

export default Beaches;