import { PaymentMethods } from "./PaymentMethods";
import { useState } from "react";
import { homepageFaqs } from "./content/homepageFaqs";
import { ArrowUpRight, Check, ChevronRight, Menu, X } from "lucide-react";
import { paddlePrimaryVisible } from "./paddleCheckout";
import PaddleCheckoutButton from "./PaddleCheckoutButton";
import "./paddle-checkout.css";

type Product = {
  name: string;
  seoLinkLabel: string;
  price: string;
  eyebrow: string;
  description: string;
  detail: string;
  platform: string;
  fit: string;
  limit: string;
  docsUrl: string;
  url: string;
  image: string;
  icon?: string;
  accent: string;
  points: string[];
};

const products: Product[] = [
  {
    name: "Foldora AI",
    seoLinkLabel: "Foldora AI file organizer",
    price: "$14.99",
    eyebrow: "Files, finally in order",
    description: "Organize mixed files and suggest clearer filenames on Windows and macOS.",
    detail: "Foldora uses filenames and available supported file content locally to suggest folders and clearer names. Review the plan before changes. Mac buyers should confirm package delivery and license compatibility with Foldora support before paying.",
    platform: "Windows 10/11 and macOS",
    fit: "Mixed documents, Downloads, and work files",
    limit: "Content analysis varies by format. Confirm Mac delivery and license compatibility before purchase.",
    docsUrl: "https://foldoraai.com/docs/install/",
    url: "https://foldoraai.com",
    image: "/assets/foldora-demo.png",
    icon: "/assets/foldora-icon.ico",
    accent: "blue",
    points: ["Local file analysis", "Preview before applying", "Organize and rename files"],
  },
  {
    name: "Cleanora AI",
    seoLinkLabel: "Cleanora Downloads folder organizer",
    price: "$9.99",
    eyebrow: "Clarity for cluttered folders",
    description: "Review predictable folder cleanup for Windows files and Downloads.",
    detail: "Cleanora uses filenames, extensions, dates, and metadata to plan file moves. Preview destinations and conflicts before approving changes.",
    platform: "Windows 10/11",
    fit: "Downloads, Desktop, and other crowded folders",
    limit: "Review metadata-based destinations and conflicts before approving moves.",
    docsUrl: "https://cleanoraai.com/docs/install/",
    url: "https://cleanoraai.com",
    image: "/assets/cleanora-hero.png",
    icon: "/assets/cleanora-icon.png",
    accent: "teal",
    points: ["Exact destination previews", "Exclude anything you want", "Audit trail and undo"],
  },
  {
    name: "Galoria AI",
    seoLinkLabel: "Galoria AI photo organizer",
    price: "$14.99",
    eyebrow: "A calmer photo library",
    description: "Sort local photo and image folders on Windows after reviewing the plan.",
    detail: "Galoria combines supported image analysis and heuristics to propose physical folder moves. Review destinations and conflicts before applying them.",
    platform: "Windows 10/11",
    fit: "Screenshots, camera photos, and other image folders",
    limit: "Choose which images move into ordinary Windows folders.",
    docsUrl: "https://galoriaai.com/docs/install/",
    url: "https://galoriaai.com",
    image: "/assets/galoria-hero.png",
    icon: "/assets/galoria-icon.png",
    accent: "violet",
    points: ["Built for image folders", "Plan before moving", "Local workflow and undo"],
  },
];

const bundle = {
  price: "$34.99",
  referencePrice: "$39.97",
  savings: "$4.98",
  checkoutUrl: "https://computora.gumroad.com/l/computoraai",
  paypalUrl: "https://www.paypal.com/ncp/payment/2Z26KQBUTMAC4",
};

const businessEmailBody = [
  "Hello Computora AI team,",
  "",
  "Product(s): Foldora AI / Galoria AI / Cleanora AI (select as needed)",
  "Company or team:",
  "Approximate computers/users:",
  "Platforms needed (Windows, macOS, or mixed):",
  "Organization workflow:",
  "Reply email:",
  "",
  "Please do not attach files or confidential documents.",
].join("\n");
const businessContactUrl = "mailto:support@computoraai.com?subject=" + encodeURIComponent("Computora AI — Business Inquiry") + "&body=" + encodeURIComponent(businessEmailBody);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(0);
  const product = products[activeProduct];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Main navigation">
          <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Computora AI home">
            <img className="brand-icon" src="/assets/computora-icon.png" alt="" />
            <span>Computora <em>AI</em></span>
          </a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#products" onClick={closeMenu}>Products</a>
            <a href="#bundle" onClick={closeMenu}>Bundle</a>
            <a href="#about" onClick={closeMenu}>Company</a>
            <a href="/ai-desktop-software/" onClick={closeMenu}>AI desktop software</a>
            <a href="#support" onClick={closeMenu}>Support</a>
            <PaddleCheckoutButton location="header" className="nav-cta purchase-direct">Buy Bundle — $34.99</PaddleCheckoutButton>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="container hero-inner">
            <div className="hero-copy reveal">
              <p className="kicker"><span className="kicker-dot" /> COMPUTORA AI / DESKTOP SOFTWARE</p>
              <h1>Desktop software for <span>files, folders, and photos.</span></h1>
              <p className="hero-lede">Computora AI publishes Foldora AI, Cleanora AI, and Galoria AI. Each desktop app helps with a different local organization task and lets you review proposed changes.</p>
              <div className="hero-actions">
                <a className="button button-light" href="#products">Explore our products <ArrowUpRight size={17} /></a>
                <PaddleCheckoutButton location="hero" className="text-link purchase-direct">Buy Bundle — $34.99</PaddleCheckoutButton>
              </div>
            </div>
            <div className="ecosystem-orbit reveal delay-1" aria-label="The Computora AI product family">
              <div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" />
              <div className="orbit-core"><span>COMPUTORA</span><strong>AI</strong></div>
              {products.map((item, index) => (
                <a
                  key={item.name}
                  className={`orbit-product orbit-${index + 1} orbit-${item.accent} ${activeProduct === index ? "is-active" : ""}`}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Explore ${item.name}`}
                >
                  <span className="orbit-icon-shell">
                    {item.icon ? <img src={item.icon} alt="" /> : <span className="mini-mark">F</span>}
                  </span>
                  <span className="orbit-product-name">{item.name.replace(" AI", "")}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="hero-foot container"><span>Built for real work</span><span>Focused desktop tools</span><span>Designed to last</span></div>
        </section>

        <section className="intro section" id="about">
          <div className="container intro-grid">
            <p className="section-label">01 / THE COMPANY</p>
            <div className="intro-copy"><h2>Software should remove friction, not add another layer.</h2><p>We build practical tools for the parts of digital life that should simply work. Each product has one clear job, a considered interface, and enough intelligence to make the next step obvious.</p><p>Our apps analyze selected files locally. Purchase, download, license activation and periodic license validation require internet access; each product site explains its supported formats and review controls.</p></div>
          </div>
        </section>

        <section className="products section" id="products">
          <div className="container">
            <div className="section-heading"><div><p className="section-label">02 / THE PRODUCT FAMILY</p><h2>Focused tools.<br /><i>One clear purpose.</i></h2></div><p className="heading-aside">Different digital spaces need different kinds of attention. Our products meet each one with calm, capable software.</p></div>
            <div className="product-tabs" role="group" aria-label="Choose a product to preview">
              {products.map((item, index) => <button key={item.name} type="button" aria-pressed={activeProduct === index} className={activeProduct === index ? "selected" : ""} onClick={() => setActiveProduct(index)}><span>0{index + 1}</span>{item.name}</button>)}
            </div>
            <div className={`product-showcase accent-${product.accent}`}>
              <div className="showcase-copy"><p className="product-eyebrow">{product.eyebrow}</p><h3>{product.name}</h3><p className="showcase-description">{product.description}</p><p className="showcase-detail">{product.detail}</p><ul>{product.points.map((point) => <li key={point}><Check size={15} /> {point}</li>)}</ul><a className="button button-dark" href={product.url} target="_blank" rel="noreferrer">Explore {product.name.replace(" AI", "")} <ArrowUpRight size={17} /></a></div>
              <div className="showcase-visual">{activeProduct === 0 ? <figure className="product-demo"><img src={product.image} alt="Foldora AI on Windows showing current and proposed folder structures side by side" width="1902" height="918" loading="lazy" /><figcaption>Actual Foldora preview: review the current and proposed folder structures before applying changes.</figcaption></figure> : <><div className="visual-glow" /><div className="window-chrome"><span /><span /><span /></div><div className="default-app-visual" aria-label={`${product.name} application preview`}><div className="default-app-top"><div className="default-app-brand">{product.icon ? <img src={product.icon} alt="" /> : <span className="mini-mark">F</span>}<strong>{product.name}</strong></div><span className="default-app-status">LOCAL WORKSPACE</span></div><div className="default-app-body"><div className="default-app-sidebar"><span className="active" /><span /><span /><span /></div><div className="default-app-content"><p className="default-app-title">{product.name.replace(" AI", "")} workspace</p><div className="default-app-lines"><i /><i /><i /></div><div className="default-app-panels"><span /><span /><span /></div><div className="default-app-footer"><b /> <small>Preview ready</small><em>Review changes</em></div></div></div></div></>}</div>
            </div>
            <div className="product-overview" aria-label="Compare Computora AI products">{products.map((item) => <article key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.fit}</p>
              <dl><dt>Platform</dt><dd>{item.platform}</dd><dt>Individual price</dt><dd>{item.price}</dd></dl>
              <p className="product-limit">{item.limit}</p>
              <div className="product-overview-links"><a href={item.url}>Official {item.name} website <ArrowUpRight size={14} /></a><a href={item.docsUrl}>Installation guide <ArrowUpRight size={14} /></a></div>
            </article>)}<article>
              <h3><img src="/assets/migratora-icon.png" alt="" width="32" height="32" style={{ verticalAlign: "middle", marginRight: 8 }} />Migratora</h3>
              <p>Move selected app settings, bookmarks and personal files to your next PC.</p>
              <dl><dt>Platform</dt><dd>Windows x64</dd><dt>Individual price</dt><dd>$29.99</dd></dl>
              <p className="product-limit">Encrypted personal-file backups and reviewed restores. Sold separately from the Computora AI bundle.</p>
              <div className="product-overview-links"><a href="https://migratora.computoraai.com/">Official Migratora website <ArrowUpRight size={14} /></a><a href="https://migratora.computoraai.com/docs/install/">Installation guide <ArrowUpRight size={14} /></a></div>
            </article></div>
          </div>
        </section>

        <section className="bundle section" id="bundle">
          <div className="container bundle-grid">
            <div className="bundle-copy">
              <p className="section-label">03 / COMPLETE BUNDLE</p>
              <h2>Three focused tools.<br /><i>One lifetime purchase.</i></h2>
              <p className="bundle-lede">Get Foldora, Cleanora, and Galoria together for one early bundle price - no subscription and no recurring fees.</p>
              <div className="bundle-products" aria-label="Products included in the bundle">
                {products.map((item) => (
                  <div key={item.name}>
                    <span>{item.icon ? <img src={item.icon} alt="" /> : <span className="mini-mark">F</span>}{item.name}</span>
                    <strong>{item.price}</strong>
                  </div>
                ))}
              </div>
              <div className="purchase-info"><h3>After you buy</h3><ol><li>Open your license email and copy your keys.</li><li>Download and install each app using your purchase instructions.</li><li>Open each app, paste its key and choose Activate.</li></ol><p><a href="https://foldoraai.com/docs/install/">Foldora guide</a> · <a href="https://cleanoraai.com/docs/install/">Cleanora guide</a> · <a href="https://galoriaai.com/docs/install/">Galoria guide</a></p></div>
            </div>
            <aside className="bundle-card purchase-panel" aria-label="Computora AI Complete Bundle pricing">
              <p className="bundle-eyebrow">Computora AI Complete Bundle</p><p className="bundle-delivery-note">One-time purchase. Lifetime licenses. No subscription.</p>
              <div className="bundle-price"><strong>{bundle.price}</strong><del>{bundle.referencePrice}</del></div>
              <p className="bundle-saving">Save {bundle.savings} versus buying separately</p>
              <ul>
                <li><Check size={16} /> Foldora AI lifetime license</li>
                <li><Check size={16} /> Cleanora AI lifetime license</li>
                <li><Check size={16} /> Galoria AI lifetime license</li>
              </ul>
              <p className="bundle-delivery-note">License keys emailed instantly after successful payment.</p>
              <p className="purchase-tax">Prices in USD. Any applicable tax is shown before you pay.</p>
              <div className="bundle-actions purchase-options">
                <PaddleCheckoutButton />
                {paddlePrimaryVisible && <PaymentMethods />}
                {!paddlePrimaryVisible && <a className="button button-light" href={bundle.checkoutUrl} target="_blank" rel="noreferrer">Buy bundle with card <ArrowUpRight size={17} /></a>}
                <a className="button button-paypal" href={bundle.paypalUrl} target="_blank" rel="noreferrer">Pay with PayPal <ArrowUpRight size={17} /></a>
                {paddlePrimaryVisible && <a className="button paddle-gumroad-alternative" href={bundle.checkoutUrl} target="_blank" rel="noreferrer"><span className="gumroad-brand" aria-hidden="true"><img src="/gumroad-mark.svg" alt="" width="16" height="16" /></span>Buy via Gumroad</a>}
                {paddlePrimaryVisible && <p className="paddle-checkout-assurance">Secure payment through Paddle.</p>}
              </div>

            </aside>
          </div>
        </section>

        <section className="section" id="faq" aria-labelledby="homepage-faq-title">
          <div className="container">
            <h2 id="homepage-faq-title">Frequently asked questions</h2>
            <div className="product-overview">
              {homepageFaqs.map(({ q, a }) => (
                <article key={q}><h3>{q}</h3><p>{a}</p></article>
              ))}
            </div>
            <p><a href="/software-product-family/">Compare the products and supported platforms</a></p>
          </div>
        </section>

        <section className="principles section" id="support">
          <div className="container principles-grid"><div><p className="section-label">04 / OUR APPROACH</p><h2>Useful AI, made quiet.</h2><p className="principles-lede">The best software earns its place by making the everyday feel lighter.</p></div><div className="principle-list"><article><span>01</span><div><h3>Built for real work</h3><p>Clear outcomes over feature lists. Every workflow starts with a problem worth solving.</p></div></article><article><span>02</span><div><h3>Simple by design</h3><p>Intelligence should make software easier to use, not give you another system to learn.</p></div></article><article><span>03</span><div><h3>Desktop-first</h3><p>Focused tools with the access and responsiveness that everyday files and photos deserve.</p></div></article><article><span>04</span><div><h3>Careful with your data</h3><p>Our products are designed around local workflows where the work can stay on your machine.</p></div></article></div></div>
        </section>

        <section className="statement section"><div className="container statement-inner"><p className="section-label">05 / THE LONG VIEW</p><blockquote>"We build focused software for the parts of digital life that should simply work."</blockquote><p className="statement-copy">Foldora, Cleanora, and Galoria are the beginning of a broader family of intelligent desktop tools - each small enough to feel personal, and considered enough to last.</p><a className="text-link dark-link" href="/software-product-family/">Meet the product family <ChevronRight size={16} /></a></div></section>

        <section className="business-section section" id="business" aria-labelledby="business-heading">
          <div className="container business-inner">
            <div className="business-copy">
              <p className="section-label">For organizations and professional teams</p>
              <h2 id="business-heading">Software for individuals. <i>Solutions for business.</i></h2>
              <p>Computora AI publishes Foldora AI, Cleanora AI, and Galoria AI for file, folder, and image organization. Business licensing is available on request. For company licensing, multi-computer requirements, or team use, contact us to discuss your needs directly.</p>
            </div>
            <a className="button button-dark business-button" href={businessContactUrl}>Contact Computora AI for Business <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </section>

        <section className="final-cta"><div className="container final-inner"><p className="section-label">06 / START HERE</p><h2>Find the right tool<br /><i>for your digital workspace.</i></h2><a className="button button-light" href="#products">Explore our software <ArrowUpRight size={17} /></a><div className="final-products">{products.map((item) => <a href={item.url} target="_blank" rel="noreferrer" key={item.name}>{item.icon ? <img src={item.icon} alt="" /> : <span className="mini-mark">F</span>}<span>{item.name}</span><ArrowUpRight size={15} /></a>)}</div></div></section>
      </main>

      <footer className="footer"><div className="container footer-top"><a className="wordmark" href="#top"><img className="brand-icon" src="/assets/computora-icon.png" alt="" /><span>Computora <em>AI</em></span></a><p>Desktop software for files,<br />folders, and photos.</p><div className="footer-nav"><div><p>Products</p>{products.map((item) => <a href={item.url} key={item.name}>{item.seoLinkLabel}</a>)}</div><div><p>Resources</p><a href="/ai-desktop-software/">AI desktop software</a><a href="/software-product-family/">Product family</a><a href="/about/">About Computora AI</a><a href="/legal/licensing/">Licensing</a><a href="/legal/terms/">Terms of Service</a><a href="/legal/privacy/">Privacy Policy</a><a href="/legal/refunds/">Refund Policy</a></div><div><p>Support</p><a href="mailto:support@computoraai.com">Email Computora AI</a>{products.map((item) => <a href={item.docsUrl} key={item.name}>{item.name} installation</a>)}</div></div></div><div className="container footer-bottom"><span>Copyright 2026 Computora AI</span><span>Focused tools. Less digital clutter.</span></div></footer>
    </div>
  );
}

export default App;
