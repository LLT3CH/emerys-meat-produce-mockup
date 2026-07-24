const products = [
  { name: "Grass-fed beef", note: "Local cuts, hand-selected", className: "beef" },
  { name: "Free-range chicken", note: "Fresh from trusted farms", className: "chicken" },
  { name: "Produce-fed pork", note: "Full-flavored Maine pork", className: "pork" },
  { name: "Fresh seafood", note: "Caught by Maine fishermen", className: "seafood" },
  { name: "Farmstand goods", note: "Eggs, milk, honey & produce", className: "produce" },
];

const hours = [
  ["Sunday", "10am–4pm"],
  ["Monday", "Closed"],
  ["Tuesday", "10am–5pm"],
  ["Wednesday", "10am–5pm"],
  ["Thursday", "10am–5pm"],
  ["Friday", "10am–5pm"],
  ["Saturday", "10am–4pm"],
];

export default function Home() {
  return (
    <main>
      <div className="topbar">
        <p>Local food. Maine families. Better flavor.</p>
        <a href="tel:+12076216328">Call 207.621.6328 <span>(MEAT)</span></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Emery's Meat and Produce home">
          <img src="/emerys-logo.png" alt="Emery's Meat and Produce" />
        </a>
        <nav aria-label="Main navigation">
          <a href="#products">What we carry</a>
          <a href="#story">Our story</a>
          <a href="#visit">Visit</a>
        </nav>
        <a className="header-call" href="tel:+12076216328">Call the shop</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-image" role="img" aria-label="Fresh steaks in Emery's butcher case" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow"><span /> Gardiner, Maine</div>
          <h1>This isn’t<br />grocery store meat.</h1>
          <p>
            Locally sourced meat, seafood, produce, and farm goods—
            selected with care by a family that knows quality.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="tel:+12076216328">Call the shop <b>↗</b></a>
            <a className="button button-ghost" href="https://maps.google.com/?q=35+Bridge+St+Gardiner+ME+04345">Get directions <b>→</b></a>
          </div>
        </div>
        <div className="hero-proof">
          <span>Family owned</span>
          <span>Maine sourced</span>
          <span>Fresh & local</span>
        </div>
      </section>

      <section className="intro" id="products">
        <div>
          <p className="section-label">In the case</p>
          <h2>Good food starts<br />close to home.</h2>
        </div>
        <p className="intro-copy">
          We partner with local farmers and fishermen to bring central Maine
          the kind of food you feel good serving—fresh, flavorful, and connected
          to the people who raised it.
        </p>
      </section>

      <section className="product-strip" aria-label="What we carry">
        {products.map((product, index) => (
          <article className={`product-card ${product.className}`} key={product.name}>
            <span className="card-number">0{index + 1}</span>
            <div>
              <h3>{product.name}</h3>
              <p>{product.note}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="story" id="story">
        <div className="story-copy">
          <p className="section-label light">Why Emery’s</p>
          <h2>Know where your<br />dinner comes from.</h2>
          <p>
            Emery’s is a local, family-owned market built around a simple idea:
            the best food doesn’t need to travel far. Every visit supports Maine
            farmers, fishermen, and the local economy.
          </p>
          <div className="story-values">
            <div><strong>Local</strong><span>Relationships over supply chains</span></div>
            <div><strong>Fresh</strong><span>Quality you can see and taste</span></div>
            <div><strong>Personal</strong><span>Real help from people who care</span></div>
          </div>
        </div>
        <div className="story-visual">
          <img src="/meat-counter.jpg" alt="Fresh steaks displayed in Emery's meat counter" />
          <div className="stamp">
            <span>MAINE</span>
            <strong>LOCAL</strong>
            <span>FAMILY OWNED</span>
          </div>
        </div>
      </section>

      <section className="visit" id="visit">
        <div className="visit-heading">
          <p className="section-label">Come see us</p>
          <h2>Your neighborhood<br />butcher is waiting.</h2>
          <p>Questions about a cut or looking for something special? Call ahead and we’ll be happy to help.</p>
          <a className="text-link" href="tel:+12076216328">207.621.6328 (MEAT) <b>↗</b></a>
        </div>

        <div className="visit-card">
          <div className="address">
            <span>Emery’s Meat & Produce</span>
            <strong>35 Bridge Street<br />Gardiner, ME 04345</strong>
            <a href="https://maps.google.com/?q=35+Bridge+St+Gardiner+ME+04345">Open in Maps →</a>
          </div>
          <div className="hours">
            <span>Shop hours</span>
            {hours.map(([day, time]) => (
              <div key={day}><p>{day}</p><p>{time}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="social-cta">
        <div>
          <p className="section-label light">What’s fresh today?</p>
          <h2>Follow the daily specials.</h2>
        </div>
        <a className="button button-light" href="https://www.facebook.com/emerysmeat/">Find us on Facebook <b>↗</b></a>
      </section>

      <footer>
        <img src="/emerys-logo.png" alt="Emery's Meat and Produce" />
        <p>Fresh from Maine. Proudly served in Gardiner.</p>
        <p>© {new Date().getFullYear()} Emery’s Meat & Produce</p>
      </footer>

      <div className="mobile-actions">
        <a href="tel:+12076216328">Call the shop</a>
        <a href="https://maps.google.com/?q=35+Bridge+St+Gardiner+ME+04345">Directions</a>
      </div>
    </main>
  );
}
