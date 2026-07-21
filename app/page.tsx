"use client";

import { FormEvent, useState } from "react";

const products = [
  { name: "Lumi Petal Drops", price: "$128", image: "/flower-earrings.jpg", note: "Hand-formed resin petals" },
  { name: "Wildflower Signet", price: "$86", image: "/pressed-ring.jpg", note: "Pressed florals in clear resin" },
  { name: "Pond Glass Ring", price: "$74", image: "/glass-rings.jpg", note: "Frosted glass — made to order" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState("");

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setMessage("Welcome to the garden — your note is on its way.");
    form.reset();
  }

  return (
    <main>
      <div className="announcement">Complimentary shipping on orders over $150</div>
      <header className="site-header">
        <button className="menu-button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /> <span />
        </button>
        <a className="wordmark" href="#top" aria-label="Mora Botanica home">MORA<br/><i>botanica</i></a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Main navigation">
          <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#journal" onClick={() => setMenuOpen(false)}>Journal</a>
        </nav>
        <div className="header-actions">
          <button aria-label="Search">⌕</button>
          <button aria-label="Shopping bag">Bag <span>0</span></button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Jewels grown slowly</p>
          <h1>Wear a little<br/><em>wildness.</em></h1>
          <p className="intro">Botanical jewelry shaped by hand, where translucent petals, found flowers and imperfect forms become keepsakes.</p>
          <a className="button" href="#shop">Explore the collection <span>↗</span></a>
          <p className="small-note">Made by hand · Small batch · One of a kind</p>
        </div>
        <div className="hero-image-wrap">
          <img src="/hero-necklace.jpg" alt="White flower pendant with green beads worn at the neck" />
          <span className="image-tag">No. 01 / Flor de Luz</span>
          <div className="sun-seal" aria-hidden="true">✦<br/><small>born of earth</small></div>
        </div>
      </section>

      <section className="marquee" aria-label="Brand values">
        <span>BOTANICAL FORMS</span><i>✿</i><span>MADE BY HAND</span><i>✿</i><span>NATURALLY UNIQUE</span><i>✿</i><span>BOTANICAL FORMS</span>
      </section>

      <section className="collection" id="shop">
        <div className="section-heading">
          <p className="eyebrow">The latest harvest</p>
          <h2>Objects from<br/>the garden</h2>
          <a href="#all">View all pieces <span>→</span></a>
        </div>
        <div className="product-grid">
          {products.map((product, index) => (
            <article className={`product-card product-${index + 1}`} key={product.name}>
              <a href="#product" className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="quick-add">Quick add +</span>
                {index === 0 && <span className="new-badge">New</span>}
              </a>
              <div className="product-info">
                <div><h3>{product.name}</h3><p>{product.note}</p></div>
                <span>{product.price}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="story" id="story">
        <div className="story-image">
          <img src="/botanical-collection.jpg" alt="A collection of colorful pressed flower earrings" />
          <span>Each flower keeps its own memory.</span>
        </div>
        <div className="story-copy">
          <p className="eyebrow">Our philosophy</p>
          <h2>Nothing in nature<br/>is ever identical.</h2>
          <p>We preserve real botanicals and shape every detail by hand. Tiny variations in color, form and texture are not flaws — they are the quiet signature of the piece made just for you.</p>
          <a className="text-link" href="#learn">Step inside our studio <span>↗</span></a>
          <div className="signature">mora</div>
        </div>
      </section>

      <section className="journal" id="journal">
        <p className="eyebrow">Field notes · 02</p>
        <blockquote>“A flower doesn’t think of competing with the flower next to it. It just blooms.”</blockquote>
        <p className="credit">— Zen Shin</p>
      </section>

      <section className="newsletter">
        <div>
          <p className="eyebrow">Letters from the garden</p>
          <h2>Stay close to<br/>what’s blooming.</h2>
        </div>
        <form onSubmit={subscribe}>
          <label htmlFor="email">Email address</label>
          <div><input id="email" type="email" placeholder="you@example.com" required/><button aria-label="Subscribe">→</button></div>
          <p className="form-message" role="status">{message}</p>
        </form>
      </section>

      <footer>
        <div className="footer-mark">MORA <i>botanica</i></div>
        <div className="footer-links">
          <div><p>Explore</p><a href="#shop">Shop all</a><a href="#story">Our story</a><a href="#journal">Journal</a></div>
          <div><p>Help</p><a href="#shipping">Shipping</a><a href="#care">Care guide</a><a href="#contact">Contact</a></div>
          <div><p>Follow</p><a href="#instagram">Instagram</a><a href="#pinterest">Pinterest</a><a href="#tiktok">TikTok</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Mora Botanica</span><span>Born slowly, worn dearly.</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
