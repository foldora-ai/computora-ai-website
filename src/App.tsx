import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, FolderOpen, LifeBuoy, Menu, Monitor, ShieldCheck, X } from "lucide-react";
import { homepageFaqs } from "./content/homepageFaqs";
import { bundledProducts, products } from "./content/products";
import { PaymentMethods } from "./PaymentMethods";
import { paddlePrimaryVisible } from "./paddleCheckout";
import PaddleCheckoutButton from "./PaddleCheckoutButton";
import "./paddle-checkout.css";

const businessContactUrl = "mailto:support@computoraai.com?subject=" + encodeURIComponent("Computora AI — Business Inquiry") + "&body=" + encodeURIComponent("Hello Computora AI team,\n\nProduct(s):\nCompany or team:\nApproximate computers/users:\nPlatforms needed:\nWorkflow:\nReply email:\n\nPlease do not attach files or confidential documents.");

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setMenuOpen(false);
  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) { setMenuOpen(false); menuButton.current?.focus(); }
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [menuOpen]);

  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="nav-wrap">
      <nav className="container nav" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="Computora AI home" onClick={closeMenu}><img src="/favicon.png" alt="" width="36" height="36" /><span>Computora <span className="brand-ai">AI</span></span></a>
        <button className="menu-toggle" ref={menuButton} type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="main-navigation">{menuOpen ? <X /> : <Menu />}</button>
        <div id="main-navigation" className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <a href="#products" onClick={closeMenu}>Products</a><a href="#bundle" onClick={closeMenu}>The bundle</a><a href="#about" onClick={closeMenu}>Company</a><a href="#support" onClick={closeMenu}>Support</a>
          <a className="button button-small button-dark" href="#products" onClick={closeMenu}>Find your software</a>
        </div>
      </nav>
    </header>
    <main id="main">
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">THE COMPUTORA AI SOFTWARE FAMILY</p>
            <h1 id="hero-title">Less digital friction.<br /><span>More room to focus.</span></h1>
            <p className="hero-lede">Thoughtful desktop software for the work around your work. Organize your files, move to a new PC, or take a closer look at the things that need attention.</p>
            <div className="hero-actions"><a className="button button-primary" href="#products">Explore all products</a><a className="button button-ghost" href="#bundle">Discover the $34.99 bundle</a></div>
            <p className="hero-note"><Monitor size={17} aria-hidden="true" /> Focused desktop tools. Clear choices. Your workspace.</p>
          </div>
          <div className="family-panel" aria-label="Six products in the Computora AI family">
            <div className="family-panel-heading"><span className="panel-mark"><img src="/favicon.png" width="28" height="28" alt="" /> Your digital toolkit</span><span className="panel-caption">COMPUTORA AI</span></div>
            <div className="family-tiles">{products.map(product => <a className={`family-tile tone-${product.color}`} href={`#${product.id}`} key={product.id}><span className="tile-logo"><img src={product.icon} alt="" width="44" height="44" /></span><strong>{product.name}</strong><span>{product.category}</span></a>)}</div>
            <div className="family-panel-footer"><span>Different tasks. One considered approach.</span><span className="family-count">6 focused tools</span></div>
          </div>
        </div>
        <div className="container hero-bottom"><span>A little more order. A little less effort.</span><a href="#products">Meet the product family <ChevronDown size={16} aria-hidden="true" /></a></div>
      </section>
      <section className="trust-strip" aria-label="Our approach"><div className="container trust-grid">
        <div><Monitor aria-hidden="true" /><span><strong>Built for your desktop</strong><small>Tools with a specific job to do</small></span></div>
        <div><ShieldCheck aria-hidden="true" /><span><strong>Local workflows</strong><small>Understand each product’s data handling</small></span></div>
        <div><LifeBuoy aria-hidden="true" /><span><strong>Support from the publisher</strong><small>Product guides and a direct contact</small></span></div>
      </div></section>
      <section className="section products" id="products" aria-labelledby="products-heading">
        <div className="container">
          <div className="section-heading"><div><p className="eyebrow">PURPOSEFUL SOFTWARE</p><h2 id="products-heading">Find the right tool<br />for your next task.</h2></div><p>One family. Six focused products. Start with the problem you want to solve, then explore the details at each product’s home.</p></div>
          <div className="portfolio-grid">{products.map(product => <article className={`product-card tone-${product.color}`} id={product.id} key={product.id} data-product={product.id}>
            <div className="product-visual"><span className="product-category">{product.category}</span><img src={product.icon} alt={`${product.name} logo`} width="80" height="80" loading="lazy" /><span className="product-visual-label">{product.bundled ? "Included in the organization bundle" : "A standalone Computora AI product"}</span></div>
            <div className="product-body"><p className="platform"><Monitor size={14} aria-hidden="true" /> {product.platform}</p><h3>{product.name}</h3><p className="product-description">{product.description}</p><p className="product-detail">{product.detail}</p><div className="product-pricing"><span><strong>${product.price}</strong><span className="currency"> USD</span></span><span>{product.priceNote}</span></div><div className="product-actions"><a className="button button-dark" href={product.url}>Explore {product.name}</a><a className="purchase-link" href={product.purchaseUrl}>{product.purchaseLabel}</a></div><p className="product-note">{product.note}</p></div>
          </article>)}</div>
          <p className="portfolio-footnote">Prices in USD. Applicable taxes are shown at checkout. Product availability, system requirements and licensing are explained on each product’s website. <a href="/software-product-family/">Read the product comparison</a>.</p>
          <div className="preview-section"><div><p className="eyebrow">A CLOSER LOOK AT FOLDORA</p><h3>See the plan.<br />Then make the decision.</h3><p>Foldora shows current and proposed folder structures side by side. Review the changes before you apply them.</p><a className="inline-link" href="https://foldoraai.com/">Explore Foldora AI</a></div><figure><img src="/assets/foldora-demo.png" alt="Actual Foldora AI Windows preview showing current and proposed folder structures side by side" width="1902" height="918" loading="lazy" /><figcaption>Actual Foldora preview. Review controls and recovery limits vary by product.</figcaption></figure></div>
        </div>
      </section>
      <section className="bundle section" id="bundle" aria-labelledby="bundle-heading"><div className="container bundle-grid">
        <div className="bundle-copy"><p className="eyebrow">BETTER TOGETHER</p><h2 id="bundle-heading">An organized workspace.<br /><span>Three tools to get there.</span></h2><p className="bundle-lede">The Computora AI Complete Bundle brings Foldora, Cleanora and Galoria together. One purchase for your files, folders and photos.</p><div className="bundle-products">{bundledProducts.map(product => <div key={product.id}><span><img src={product.icon} alt="" width="34" height="34" /><span><strong>{product.name}</strong><small>{product.category}</small></span></span><span>${product.price}</span></div>)}</div><p className="bundle-scope">This bundle includes these three organization apps only. Migratora, Repairora and Recoverora are separate products.</p><div className="purchase-info"><h3>From purchase to your first plan</h3><ol><li>Receive your license keys by email after successful payment.</li><li>Download and install each app using your purchase instructions.</li><li>Open the app, enter your key and activate your license.</li></ol><p><a href="https://foldoraai.com/docs/install/">Foldora guide</a> · <a href="https://cleanoraai.com/docs/install/">Cleanora guide</a> · <a href="https://galoriaai.com/docs/install/">Galoria guide</a></p></div></div>
        <aside className="bundle-card purchase-panel" aria-label="Computora AI Complete Bundle pricing"><span className="bundle-badge">THE ORGANIZATION BUNDLE</span><h3>Computora AI Complete Bundle</h3><p>One-time purchase. Lifetime licenses.<br />No subscription or recurring fees.</p><div className="bundle-price"><strong>$34.99</strong><span><del>$39.97</del><small>USD</small></span></div><p className="bundle-saving">Save $4.98 versus buying separately</p><ul>{bundledProducts.map(product => <li key={product.id}><Check size={18} aria-hidden="true" />{product.name} lifetime license</li>)}</ul><p className="bundle-delivery-note">License keys emailed instantly after successful payment.</p><p className="purchase-tax">Any applicable tax is shown before you pay.</p><div className="bundle-actions purchase-options"><PaddleCheckoutButton />{paddlePrimaryVisible && <PaymentMethods />}{!paddlePrimaryVisible && <a className="button button-light" href="https://computora.gumroad.com/l/computoraai" target="_blank" rel="noreferrer">Buy bundle with card</a>}<a className="button button-paypal" href="https://www.paypal.com/ncp/payment/2Z26KQBUTMAC4" target="_blank" rel="noreferrer">Pay with PayPal</a>{paddlePrimaryVisible && <><a className="button paddle-gumroad-alternative" href="https://computora.gumroad.com/l/computoraai" target="_blank" rel="noreferrer"><img src="/gumroad-mark.svg" alt="" width="18" height="18" />Buy via Gumroad</a><p className="paddle-checkout-assurance">Secure payment through Paddle.</p></>}</div><a className="bundle-policy" href="/legal/licensing/">Read the licensing policy before you buy</a></aside>
      </div></section>
      <section className="section company" id="about"><div className="container company-grid"><div><p className="eyebrow">THE COMPANY BEHIND THE TOOLS</p><h2>Software should remove friction,<br /><span>not add another layer.</span></h2><a className="inline-link" href="/about/">Get to know Computora AI</a></div><div className="company-copy"><p>We build practical tools for the parts of digital life that should simply work. Each product has one clear job, a considered interface, and enough intelligence to make the next step obvious.</p><p>Our products are designed around local workflows where the work can stay on your machine. Purchase, download, activation and periodic license validation need internet access. Each product explains supported formats, privacy terms and review controls.</p><div className="company-values"><div><FolderOpen size={21} aria-hidden="true" /><h3>Clear outcomes</h3><p>Focused tools for real work, without another system to learn.</p></div><div><ShieldCheck size={21} aria-hidden="true" /><h3>Informed decisions</h3><p>Review requirements and recovery limits. Keep a backup before bulk changes.</p></div></div></div></div></section>
      <section className="section faq-section" id="faq" aria-labelledby="homepage-faq-title"><div className="container faq-grid"><div><p className="eyebrow">A FEW HELPFUL ANSWERS</p><h2 id="homepage-faq-title">Before you<br />get started.</h2><p>Need something more specific?<br /><a className="inline-link" href="mailto:support@computoraai.com">Talk to our support team</a></p></div><div className="faq-list">{homepageFaqs.map(({ q, a }) => <details key={q}><summary>{q}<ChevronDown size={18} aria-hidden="true" /></summary><p>{a}</p></details>)}</div></div></section>
      <section className="business-section" id="business" aria-labelledby="business-heading"><div className="container business-inner"><div><p className="eyebrow">FOR ORGANIZATIONS & PROFESSIONAL TEAMS</p><h2 id="business-heading">Individual tools.<br />Room for your whole team.</h2><p>Business licensing is available on request. Tell us about your company, platforms and multi-computer requirements, and we’ll discuss the options directly.</p></div><a className="button button-dark" href={businessContactUrl}>Contact Computora AI for Business</a></div></section>
      <section className="support-banner" id="support"><div className="container support-inner"><LifeBuoy size={32} aria-hidden="true" /><div><h2>A real point of contact.</h2><p>Installation questions, product fit or a purchase issue? We’re here to help.</p></div><a href="mailto:support@computoraai.com">support@computoraai.com</a></div></section>
    </main>
    <footer className="footer"><div className="container footer-top"><div className="footer-brand"><a className="wordmark" href="#top"><img src="/favicon.png" alt="" width="36" height="36" /><span>Computora <span className="brand-ai">AI</span></span></a><p>Focused software.<br />A little less digital friction.</p></div><div className="footer-group"><h2>Our products</h2>{products.map(product => <a href={product.url} key={product.id}>{product.name}</a>)}</div><div className="footer-group"><h2>Explore</h2><a href="#bundle">Complete Bundle</a><a href="/software-product-family/">Product family & comparison</a><a href="/ai-desktop-software/">AI desktop software</a><a href="/about/">About Computora AI</a><a href={businessContactUrl}>Business licensing</a><a href="mailto:support@computoraai.com">Contact support</a></div><div className="footer-group"><h2>Guides & policies</h2>{bundledProducts.map(product => <a key={product.id} href={product.docsUrl}>{product.name} installation</a>)}<a href="https://migratora.computoraai.com/docs/install/">Migratora installation</a><a href="/legal/licensing/">Licensing policy</a><a href="/legal/terms/">Terms of Service</a><a href="/legal/privacy/">Privacy Policy</a><a href="/legal/refunds/">Refund Policy</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Computora AI</span><span>Thoughtful tools for your digital workspace.</span></div></footer>
  </div>;
}
