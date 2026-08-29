import "./Gallery.css";

const images = [
  {
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=90",
    title: "Golden Coast",
    category: "Beach Life",
  },
  {
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90",
    title: "Ocean Blue",
    category: "Coastline",
  },
  {
    image:
      "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1200&q=90",
    title: "Palm Paradise",
    category: "South Goa",
  },
  {
    image:
      "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1200&q=90",
    title: "Tropical Escape",
    category: "Nature",
  },
  {
    image:
      "https://images.unsplash.com/photo-1544550285-f813152fb2fd?auto=format&fit=crop&w=1200&q=90",
    title: "Bohemian Goa",
    category: "Anjuna",
  },
  {
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=90",
    title: "Stay in Style",
    category: "Luxury Stay",
  },
  {
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=90",
    title: "Slow Mornings",
    category: "Escape",
  },
  {
    image:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=90",
    title: "Island Dreams",
    category: "Adventure",
  },
  {
    image:
      "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1200&q=90",
    title: "Road to Goa",
    category: "Road Trip",
  },
  {
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=90",
    title: "Golden Hour",
    category: "Sunset",
  },
  {
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=90",
    title: "Heritage Trails",
    category: "Culture",
  },
  {
    image:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=90",
    title: "Hidden Paradise",
    category: "Hidden Goa",
  },
];

const Gallery = () => {
  return (
    <div className="gallery-page">

      {/* =========================================
          HERO
      ========================================= */}

     <section className="inner-hero gallery-hero">

  <div className="inner-hero-overlay"></div>

  <div className="container inner-hero-content">

    <div className="gallery-eyebrow">
      <span></span>
      A VISUAL JOURNEY THROUGH GOA
      <span></span>
    </div>

    <h1>
      See the Goa
      <br />
      <em>we fell in love with.</em>
    </h1>

    <p>
      Golden shores, hidden lanes, tropical mornings and slow
      evenings by the sea. Step inside a collection of moments
      that capture the colour, character and soul of Goa.
    </p>

    <div className="gallery-hero-meta">

      <div>
        <strong>12+</strong>
        <span>Curated moments</span>
      </div>

      <div>
        <strong>∞</strong>
        <span>Stories to discover</span>
      </div>

      <div>
        <strong>GOA</strong>
        <span>India's coastal soul</span>
      </div>

    </div>

  </div>

  <div className="gallery-scroll">
    <span>SCROLL TO EXPLORE</span>
    <div></div>
  </div>

</section>


      {/* =========================================
          INTRO
      ========================================= */}

     <section className="section gallery-intro">

  <div className="container">

    <div className="gallery-intro-grid">

      {/* LEFT */}

      <div className="section-title">

        <span>BEYOND THE POSTCARD</span>

        <h2>
          Goa,
          <br />
          one moment
          <br />
          <em>at a time.</em>
        </h2>

      </div>


      {/* RIGHT */}

      <div className="gallery-intro-copy">

        <p className="gallery-large-text">
          There is a different side of Goa hiding in every frame —
          the first light over a quiet beach, colourful homes tucked
          behind palm trees, the sound of waves at dusk and long
          evenings that never seem to end.
        </p>

        <p>
          Our gallery brings those little details together —
          from sun-soaked coastlines and boutique stays to local
          flavours, tropical landscapes and spontaneous moments
          along the road. Consider it your first glimpse of the
          Goa waiting for you.
        </p>


        <div className="gallery-stats">

          <div>
            <strong>12+</strong>
            <span>Curated stories</span>
          </div>

          <div>
            <strong>105 KM</strong>
            <span>Coastline to discover</span>
          </div>

          <div>
            <strong>365</strong>
            <span>Days to wander</span>
          </div>

        </div>


       

      </div>

    </div>

  </div>

</section>


      {/* =========================================
          GALLERY
      ========================================= */}

      <section className="section gallery-section">

        <div className="container">

          <div className="gallery-heading">

            <div className="section-title">

              <span>THE GOA COLLECTION</span>

              <h2>
                Postcard moments.
                <br />
                <em>Real memories.</em>
              </h2>

            </div>

            <p>
              A curated collection of coastal escapes, tropical
              landscapes, beautiful stays and unforgettable Goa moments.
            </p>

          </div>


          <div className="gallery-grid">

            {images.map((item, index) => (

              <article
                className={`gallery-item gallery-item-${index + 1}`}
                key={item.title}
              >

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="gallery-overlay"></div>

                <span className="gallery-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="gallery-content">

                  <span>
                    {item.category}
                  </span>

                  <h3>
                    {item.title}
                  </h3>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =========================================
          STATEMENT
      ========================================= */}

    <section className="gallery-statement">

  <div className="gallery-statement-overlay"></div>

  <div className="container">

    <div className="gallery-statement-inner">

      <div className="statement-label">
        <span></span>
        THE GOA FEELING
        <span></span>
      </div>

      <h2>
        Don't just
        <br />
        <em>see Goa.</em>
        <br />
        Feel it.
      </h2>

      <p>
        Feel the warmth of the evening sun, the sound of waves
        beyond the palms and the freedom of a road with nowhere
        to rush. Some Goa moments don't need a photograph —
        they simply stay with you.
      </p>

      <div className="statement-bottom">

        <span>COAST • CULTURE • SUNSETS • STORIES</span>

        <div className="statement-line"></div>

        <span>GOA, INDIA</span>

      </div>

    </div>

  </div>

</section>
    </div>
  );
};

export default Gallery;