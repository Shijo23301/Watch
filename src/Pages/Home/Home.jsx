import Footer from "../../Components/Footer/Footer.jsx";
import Navbar from "../../Components/Navbar/Navbar.jsx";
import "./Home.css";

const categories = [
  {
    name: "Men's Watches",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Women's Watches",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Luxury Watches",
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Sports Watches",
    image:
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80",
  },
];

const watches = [
  {
    id: 1,
    brand: "TIMEZONE",
    name: "Classic Black",
    price: "₹12,999",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    brand: "TIMEZONE",
    name: "Royal Silver",
    price: "₹18,999",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    brand: "TIMEZONE",
    name: "Premium Gold",
    price: "₹24,999",
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    brand: "TIMEZONE",
    name: "Sport Edition",
    price: "₹15,999",
    image:
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="home-page">


        <section className="hero-section">
          <div className="hero-content">
            <p className="hero-label">TIMEZONE LUXURY COLLECTION</p>

            <h1>
              TIMELESS
              <br />
              <span>ELEGANCE.</span>
            </h1>

            <p className="hero-description">
              Discover watches that define your style.
              Experience elegance, precision, and luxury
              in every second.
            </p>

            <div className="hero-buttons">
              <a href="/products" className="btn-gold">
                Shop Now ↗
              </a>

              <a href="#categories" className="btn-outline">
                Explore Collection
              </a>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85"
              alt="Luxury wristwatch"
            />
          </div>
        </section>

        {/* CATEGORIES */}

        <section className="categories-section" id="categories">
          <div className="section-heading">
            <p>DISCOVER YOUR STYLE</p>
            <h2>Shop By Category</h2>
            <span></span>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <div className="category-card" key={category.name}>
                <img src={category.image} alt={category.name} />

                <div className="category-overlay">
                  <h3>{category.name}</h3>

                  <a href="/products">Explore Now ↗</a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURED PRODUCTS */}

        <section className="featured-section" id="featured">
          <div className="section-heading">
            <p>HANDPICKED FOR YOU</p>
            <h2>Featured Watches</h2>
            <span></span>
          </div>

          <div className="watch-grid">
            {watches.map((watch) => (
              <article className="watch-card" key={watch.id}>
                <div className="watch-image">
                  <img src={watch.image} alt={watch.name} />

                  <span className="watch-badge">Premium</span>
                </div>

                <div className="watch-info">
                  <p className="watch-brand">{watch.brand}</p>

                  <h3>{watch.name}</h3>

                  <div className="watch-rating">
                    <span>★★★★★</span>
                    <small>4.8</small>
                  </div>

                  <p className="watch-price">{watch.price}</p>

                  <a
                    href={`/details/${watch.id}`}
                    className="watch-button"
                  >
                    View Details ↗
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="view-all">
            
            <a href="/product" className="btn-outline">
              View All Watches →
            </a>
          </div>
        </section>

      

        <section className="offer-section">
          <div className="offer-content">
            <p>EXCLUSIVE COLLECTION</p>

            <h2>
              Make Every
              <br />
              Second Count.
            </h2>

            <p className="offer-description">
              Find the perfect timepiece for your next moment.
            </p>

            <a href="/products" className="btn-gold">
              Discover More ↗
            </a>
          </div>
        </section>

        {/* WHY CHOOSE US */}

        <section className="benefits-section">
          <div className="section-heading">
            <p>THE TIMEZONE PROMISE</p>
            <h2>Why Choose Us?</h2>
            <span></span>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">✦</div>
              <h3>Premium Quality</h3>
              <p>Carefully selected timepieces.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">♧</div>
              <h3>Secure Payments</h3>
              <p>Shop with confidence.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">➤</div>
              <h3>Fast Delivery</h3>
              <p>Your favourite watches delivered.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">♡</div>
              <h3>Customer Support</h3>
              <p>We're here to help you.</p>
            </div>
          </div>
        </section>
        </main>
       <hr className="luxury-line" />
      <Footer/>
    </>
  );
}