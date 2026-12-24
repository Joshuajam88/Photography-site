import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { categories, imageUrl, photos, studio } from './data';
import './styles.css';
import { FaWhatsapp } from "react-icons/fa";

function Icon({ name, size = 20 }) {
  const paths = {
    aperture: <><circle cx="12" cy="12" r="9" />
      <path d="m14 3-5 9m11-5H9m12 9-5-9m-6 14 5-9M4 17h11M3 8l5 9" /></>,
    arrow: <>
      <path d="M5 12h14M13 6l6 6-6 6" /></>,
    diagonal: <>
      <path d="M6 18 18 6M8 6h10v10" /></>,
    left: <path d="m15 6-6 6 6 6" />, right: <path d="m9 6 6 6-6 6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    menu: <path d="M3 7h18M3 12h18M3 17h18" />,
    expand: <path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6" />,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Brand() {
  return <a href="#home" className="brand" aria-label={`${studio.name}, home`}><span className="brand-icon"><Icon name="aperture" size={25} /></span><span>{studio.name}<small>PHOTOGRAPHY STUDIO</small></span></a>;
}

function App() {
  const [category, setCategory] = useState('All work');
  const [selected, setSelected] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);
  const filtered = category === 'All work' ? photos : photos.filter(p => p.category === category);
  const close = () => setSelected(null);

  const step = (amount) => setSelected(current => (current + amount + filtered.length) % filtered.length);

  useEffect(() => {
    if (selected === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = event => {
      if (event.key === 'Escape') setSelected(null);
      if (event.key === 'ArrowRight') setSelected(n => (n + 1) % filtered.length);
      if (event.key === 'ArrowLeft') setSelected(n => (n - 1 + filtered.length) % filtered.length);
      if (event.key === 'Tab') {
        const controls = [...document.querySelectorAll('.lightbox button')];
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected, filtered.length]);

  useEffect(() => {
    if (selected === null && triggerRef.current) {
      triggerRef.current.focus();
      triggerRef.current = null;
    }
  }, [selected]);

  const current = selected === null ? null : filtered[selected];
  return <>
    <header className="header" id="home">
      <div className="header-inner"><Brand />
        <button className="menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
          <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Get in touch
            <Icon name="diagonal" size={16} /></a>
        </nav>
      </div>
    </header>

    <main>
      <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(17,25,23,.72), rgba(17,25,23,.12) 76%), linear-gradient(0deg, rgba(17,25,23,.27), transparent 40%), url('${studio.hero}')` }}>
        <div className="hero-content">
          <p className="hero-kicker"><span /> PHOTOGRAPHY PORTFOLIO</p>
          <h1>Stories in<br /><em>every frame.</em></h1>
          <p className="hero-description">A collection of landscapes, portraits and places, captured with an eye for the extraordinary.</p>
          <a className="hero-button" href="#gallery">Explore the gallery
            <Icon name="arrow" size={18} />
          </a>
        </div>
        <div className="hero-index">
          <span>01</span>
          <i />
          <span>FEATURED IMAGE</span>
        </div>
      </section>

      <section className="gallery section-wrap" id="gallery">
        <div className="gallery-heading">
          <div>
            <p className="eyebrow">
              <span className="tiny-line" /> THE COLLECTION
            </p>
            <h2>Selected <em>work.</em></h2>
          </div>
          <p className="gallery-intro">Explore the collection by subject.<br />Select any photograph to view it larger.</p>
        </div>
        <div className="filters" aria-label="Filter gallery">{categories.map(item =>
          <button key={item} className={category === item ? 'filter active' : 'filter'} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <div className="gallery-count">
          <span>{category === 'All work' ? 'All photographs' : category}</span>
          <span>{String(filtered.length).padStart(2, '0')} IMAGES</span>
        </div>
        <div className="gallery-grid">
          {filtered.map((photo, index) =>
            <button className={`photo-card ${photo.shape}`} key={photo.id} onClick={event => { triggerRef.current = event.currentTarget; setSelected(index); }} aria-label={`View ${photo.title} in full screen`}>
              <div className="photo-image">
                <img src={imageUrl(photo.id, 900)} alt={photo.location} loading={index < 3 ? 'eager' : 'lazy'} />
                <span className="expand">
                  <Icon name="expand" size={17} />
                </span>
              </div>
              <div className="photo-caption">
                <span><strong>{photo.title}</strong><small>{photo.category}</small></span>
                <Icon name="diagonal" size={17} />
              </div>
            </button>)}</div>
      </section>

      <section className="about" id="about">
        <div className="section-wrap about-inner">
          <p className="eyebrow"><span className="tiny-line" /> ABOUT THE STUDIO</p>
          <div>
            <h2>Behind the <em>lens.</em></h2>
            <p>{studio.name} is a photography portfolio celebrating the details, people and places that make a story memorable. This collection brings together a range of visual work, from sweeping landscapes to intimate portraits.</p>
          </div>
        </div>
      </section>

      <section className="contact section-wrap" id="contact">
        <div>
          <p className="eyebrow">
            <span className="tiny-line" /> CONTACT
          </p>
          <h2>Let’s create <em>together.</em></h2>
        </div>
        <a className="contact-button whatsapp" href={`https://wa.me/${studio.phone}`} target="_blank" rel="noopener noreferrer">
          <FaWhatsapp />
          Chat on WhatsApp
        </a>
      </section>

    </main>

    <footer className="footer">
      <div className="section-wrap footer-inner">
        <Brand />
        <span>© {new Date().getFullYear()} {studio.name}</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>

    {current && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Photo viewer: ${current.title}`} onClick={close}>
      <button ref={closeRef} className="lightbox-close" onClick={close} aria-label="Close viewer">
        <Icon name="close" size={23} />
      </button>
      <button className="lightbox-prev" onClick={event => { event.stopPropagation(); step(-1); }} aria-label="Previous photograph">
        <Icon name="left" size={24} />
      </button>
      <figure onClick={event => event.stopPropagation()}>
        <img src={imageUrl(current.id, 2000)} alt={current.location} />
        <figcaption>
          <span><strong>{current.title}</strong> · {current.category}</span>
          <span>{selected + 1} / {filtered.length}</span>
        </figcaption>
      </figure>
      <button className="lightbox-next" onClick={event => { event.stopPropagation(); step(1); }} aria-label="Next photograph">
        <Icon name="right" size={24} />
      </button>
    </div>}
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
