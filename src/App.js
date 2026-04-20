import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const PHONE1 = "7045585067";
const PHONE2 = "9665782354";
const WA_LINK = `https://wa.me/91${PHONE1}?text=Hi%20Omi%20Cabs%2C%20I%20want%20to%20book%20a%20cab`;

const SERVICES = [
  { icon: "🏙️", title: "Local City Rides", desc: "Comfortable rides anywhere in Mumbai" },
  { icon: "🛣️", title: "Outstation Trips", desc: "Long distance travel made easy" },
  { icon: "✈️", title: "Airport Pickup & Drop", desc: "On-time guaranteed, every time" },
  { icon: "🔄", title: "One Way / Round Trip", desc: "Flexible options for every journey" },
  { icon: "🕐", title: "24×7 Service", desc: "Available day and night, always" },
  { icon: "👨‍✈️", title: "Professional Drivers", desc: "Verified, trained & courteous" },
  { icon: "❄️", title: "Clean AC Vehicles", desc: "Well-maintained, sanitized fleet" },
  { icon: "💰", title: "Affordable Rates", desc: "Best price guarantee, no hidden fees" },
];

const DESTINATIONS = ["Ahmedabad","Vadodara","Bharuch","Anand","Ajmer","Bhilwara","Delhi Airport","Udaipur","Jaipur","Jodhpur","Agra","Pune","Jaisalmer","Vapi","Shirdi","Nashik","Mumbai","Rajkot","Mount Abu","Noida","Ghaziabad","Lonavala","Surat","Gurgaon","Delhi","Mahabaleshwar","Igatpuri","Lavasa","Ahmednagar","Adlabs Imagica","Daman","Silvassa","Alibag","Nathdwara","Udaipur Airport","Kumbalgarh","Trimbakeshwar","Pushkar","Mathura","Vrindavan","Aamby Valley","Valsad","Navsari","Kota","Panchgani","Ranthambore","Matheran","Nargol","Khimsar","Shirdi-Shanishingnapur","Vallabh Vidyanagar","Satara","Gwalior","Khandala","Malegaon","Chittorgarh","Kolhapur","Bardoli","Goa","Dhule","Bengaluru","Mysuru","Jamnagar","Chandigarh","Vasai","Asoj","Ranchi","Jamshedpur","Palitana","Karjat","Sirohi","Kankroli","Faridabad","Pali","Nagpur","Nimbahera","Indore","Manor","Bikaner","Junagadh","Boisar","Dahanu","Maroli","Bhuj","Bhandardara","Gandhidham","Songadh","Roha","Sangrur","Udwada","Halol","Ichalkaranji","Ankleshwar","Dwarka Gujarat","Somnath","Zirakpur","Panchkula","Saputara","Sarigam","Malvan","Faridkot","Amritsar","Jammu","Bhatinda","Ludhiana","Bhopal","Nanded","Dharampur","Kumarakom","Pallakad","Miraj","Vedchha","Muzaffarnagar","Nipani","Aurangabad","Anjar","Gandhinagar","Karad","Sundernagar","Sangli","Wada","Rajula","Kundapur","Chiplun","Palghar","Dungarpur","Mysore","Kolad","Coimbatore","Shrinagar","Pratapgarh","Chennai","Pondicherry","Rajsamand","Patna","Shrimadhopur","Gurugram","Manmad","Coorg","Morbi","Amalsad","Latur","Nadiad","Billimora","Siliguri","Darjeeling","Sasan Gir","Godra","Patiala","Ujjain","Jalore","Dehradun","Kochi","Neemrana","Tirupati","Nellore","Ambaji","Tijara","Bhavnagar","Himatnagar","Beawar","Sangamner","Jhunjhunu","Khopoli","Rishikesh","Hubli","Rohtak","Varanasi","Allahabad","Kerala","Kelwa","Belgaum","Mundra","Banswara","Bhuwaneshwar","Kalinanagar","Mehsana","Dariba","Sanchore","Jalgaon","Rajasthan","Naroli","Amravati","Neemuch","Solapur","Karnataka","Cochin","Hyderabad","Jaysinghpur","Dhanbad","Salem","Karnal","Kasol","Kishangarh","Diu","Kolkata","Katni","Nainital","Bhimashankar","Thiruvananthapuram"];

const STATS = [
  { num: "10K+", label: "Happy Riders" },
  { num: "150+", label: "Cities Covered" },
  { num: "24×7", label: "Available" },
  { num: "5★", label: "Rated Service" },
];

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return (
    <nav className={"navbar" + (scrolled ? " scrolled" : "")}>
      <a href="#home" className="nav-brand">
        <span className="nav-logo-omi">OMI</span><span className="nav-logo-cabs"> CABS</span>
      </a>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
        <span/><span/><span/>
      </button>
      <ul className={"nav-links" + (menuOpen ? " open" : "")}>
        <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
        <li><a href="#destinations" onClick={() => setMenuOpen(false)}>Destinations</a></li>
        <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
        <li><a href={"tel:" + PHONE1} className="nav-cta">📞 Call Now</a></li>
      </ul>
    </nav>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual">
      <div className="hv-card">
        <div className="hv-header">
          <div className="hv-cab-emblem">🚕</div>
          <div className="hv-header-text">
            <div className="hv-title">Book Your Ride</div>
            <div className="hv-sub">Instant Pickup — Mumbai</div>
          </div>
          <div className="hv-live-badge">● LIVE</div>
        </div>
        <div className="hv-route">
          <div className="hv-route-row">
            <span className="hv-dot green-dot"/>
            <div className="hv-route-info">
              <span className="hv-route-label">PICKUP</span>
              <span className="hv-route-place">Mumbai — Any Location</span>
            </div>
          </div>
          <div className="hv-route-connector"><span/><span/><span/></div>
          <div className="hv-route-row">
            <span className="hv-dot yellow-dot"/>
            <div className="hv-route-info">
              <span className="hv-route-label">DROP</span>
              <span className="hv-route-place">Your Destination</span>
            </div>
          </div>
        </div>
        <div className="hv-type-row">
          <span className="hv-type-chip active">✈️ Airport</span>
          <span className="hv-type-chip">🏙️ Local</span>
          <span className="hv-type-chip">🛣️ Outstation</span>
        </div>
        <a href={"tel:" + PHONE1} className="hv-book-btn">📞 Call to Book Now</a>
      </div>
      <div className="hv-stats-row">
        <div className="hv-stat"><div className="hv-stat-num">4.9★</div><div className="hv-stat-lbl">Rating</div></div>
        <div className="hv-divider"/>
        <div className="hv-stat"><div className="hv-stat-num">24×7</div><div className="hv-stat-lbl">Service</div></div>
        <div className="hv-divider"/>
        <div className="hv-stat"><div className="hv-stat-num">150+</div><div className="hv-stat-lbl">Cities</div></div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg-overlay"/>
      <div className="hero-content">
        <div className="hero-badge">⚡ Instant Pickup Available</div>
        <h1 className="hero-title">
          Mumbai's Most <span className="hero-accent">Trusted</span><br/>Taxi Service
        </h1>
        <p className="hero-sub">Safe & Reliable Taxi Service in Mumbai. Local & Outstation.<br/>Call Now for Best Price!</p>
        <div className="hero-phones">
          <a href={"tel:" + PHONE1} className="phone-btn primary">
            <span className="phone-icon">📞</span>
            <div>
              <div className="phone-label">Call / WhatsApp</div>
              <div className="phone-num">{PHONE1}</div>
            </div>
          </a>
          <a href={"tel:" + PHONE2} className="phone-btn secondary">
            <span className="phone-icon">📞</span>
            <div>
              <div className="phone-label">Call / WhatsApp</div>
              <div className="phone-num">{PHONE2}</div>
            </div>
          </a>
        </div>
        <div className="hero-tags">
          <span>✅ 24×7 Service</span>
          <span>✅ AC Vehicles</span>
          <span>✅ Professional Drivers</span>
          <span>✅ Best Price</span>
        </div>
      </div>
      <div className="hero-image-wrap">
        <HeroVisual />
      </div>
    </section>
  );
}

function Stats() {
  const [ref, inView] = useInView();
  return (
    <section className="stats-bar" ref={ref}>
      {STATS.map((s, i) => (
        <div className={"stat-item" + (inView ? " animate-in" : "")} key={i} style={{animationDelay: (i * 0.1) + "s"}}>
          <div className="stat-num">{s.num}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </section>
  );
}

function Services() {
  const [ref, inView] = useInView(0.05);
  return (
    <section className="services" id="services" ref={ref}>
      <div className="section-header">
        <div className="section-tag">What We Offer</div>
        <h2>Our <span className="accent">Services</span></h2>
        <p>Everything you need for a comfortable, reliable journey across Mumbai and beyond</p>
      </div>
      <div className="services-grid">
        {SERVICES.map((s, i) => (
          <div className={"service-card" + (inView ? " animate-in" : "")} key={i} style={{animationDelay: (i * 0.07) + "s"}}>
            <div className="service-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const FLEET = [
  { icon: "🚐", name: "Toyota Innova Crysta", tag: "Premium", seats: "6+1 Seats", ideal: "Outstation & Family" },
  { icon: "🚗", name: "Toyota Corolla", tag: "Sedan", seats: "4+1 Seats", ideal: "Airport & Business" },
  { icon: "🚙", name: "Maruti Ertiga", tag: "MPV", seats: "6+1 Seats", ideal: "Local & Groups" },
];

function Gallery() {
  return (
    <section className="gallery">
      <div className="gallery-inner">
        <div className="gallery-text">
          <div className="section-tag">Our Fleet</div>
          <h2>Clean, Comfortable <span className="accent">Vehicles</span></h2>
          <p>Travel in style with our well-maintained, air-conditioned fleet. Every vehicle is sanitized, GPS-tracked, and driven by a verified professional.</p>
          <ul className="fleet-features">
            <li>✔ Toyota Innova Crysta</li>
            <li>✔ Toyota Corolla</li>
            <li>✔ Toyota Ertiga & More</li>
            <li>✔ GPS Tracked</li>
          </ul>
          <a href={"tel:" + PHONE1} className="btn-yellow">Book Your Ride Now →</a>
        </div>
        <div className="gallery-visual">
          <div className="gv-top-card">
            <div className="gv-top-header">
              <span className="gv-top-icon">🚖</span>
              <div>
                <div className="gv-top-title">Our Premium Fleet</div>
                <div className="gv-top-sub">GPS Tracked · AC · Sanitized</div>
              </div>
            </div>
            {FLEET.map((v, i) => (
              <div className="gv-vehicle-row" key={i}>
                <div className="gv-vehicle-icon">{v.icon}</div>
                <div className="gv-vehicle-info">
                  <div className="gv-vehicle-name">{v.name}</div>
                  <div className="gv-vehicle-meta">{v.seats} · {v.ideal}</div>
                </div>
                <div className="gv-vehicle-tag">{v.tag}</div>
              </div>
            ))}
          </div>
          <div className="gv-bottom-row">
            <div className="gv-feature-card">
              <span>📡</span>
              <div className="gv-fc-title">GPS Tracked</div>
              <div className="gv-fc-sub">Real-time location sharing</div>
            </div>
            <div className="gv-feature-card">
              <span>🧹</span>
              <div className="gv-fc-title">Sanitized Daily</div>
              <div className="gv-fc-sub">Clean & safe every ride</div>
            </div>
            <div className="gv-feature-card">
              <span>❄️</span>
              <div className="gv-fc-title">Full AC</div>
              <div className="gv-fc-sub">Climate controlled cabin</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingCTA() {
  return (
    <section className="booking-cta" id="book">
      <div className="cta-content">
        <div className="cta-badge">🚖 Instant Pickup</div>
        <h2>Ready to Ride?<br/>Book Your Cab <span className="accent">Now!</span></h2>
        <p>Mumbai Airport Taxi – On Time Guaranteed<br/>Book Cab Mumbai – Instant Pickup Available</p>
        <div className="cta-btns">
          <a href={"tel:" + PHONE1} className="btn-yellow big">📞 Call {PHONE1}</a>
          <a href={WA_LINK} className="btn-wa big" target="_blank" rel="noopener noreferrer">💬 WhatsApp Us</a>
        </div>
        <div className="cta-alt">Also call: <a href={"tel:" + PHONE2}>{PHONE2}</a></div>
      </div>
    </section>
  );
}

function Destinations() {
  const [search, setSearch] = useState('');
  const filtered = DESTINATIONS.filter(d => d.toLowerCase().includes(search.toLowerCase()));
  const [ref, inView] = useInView(0.05);
  return (
    <section className="destinations" id="destinations" ref={ref}>
      <div className="section-header">
        <div className="section-tag">We Go Everywhere</div>
        <h2>Outstation <span className="accent">Destinations</span></h2>
        <p>From Mumbai to 150+ cities across India. One call books it all.</p>
      </div>
      <div className="dest-search-wrap">
        <input className="dest-search" placeholder="🔍 Search a city..." value={search} onChange={e => setSearch(e.target.value)} aria-label="Search destinations"/>
      </div>
      <div className={"dest-grid" + (inView ? " animate-in" : "")}>
        {filtered.map((d, i) => (
          <a href={"tel:" + PHONE1} className="dest-chip" key={i} title={"Book cab from Mumbai to " + d}>📍 {d}</a>
        ))}
      </div>
      {filtered.length === 0 && <p className="no-results">No destinations found. Call us — we'll get you there!</p>}
    </section>
  );
}

function AboutVisual() {
  return (
    <div className="about-visual">
      <div className="av-brand-card">
        <div className="av-logo-wrap">
          <span className="av-logo-omi">OMI</span><span className="av-logo-cabs"> CABS</span>
        </div>
        <div className="av-tagline-text">Mumbai's Trusted Travel Partner</div>
        <div className="av-cab-icon">🚕</div>
        <div className="av-road">
          <div className="av-road-line"/><div className="av-road-line"/><div className="av-road-line"/>
        </div>
      </div>
      <div className="av-stats-grid">
        <div className="av-stat-box">
          <div className="av-stat-num">10K+</div>
          <div className="av-stat-lbl">Happy Riders</div>
        </div>
        <div className="av-stat-box highlight">
          <div className="av-stat-num">24×7</div>
          <div className="av-stat-lbl">Always Available</div>
        </div>
        <div className="av-stat-box">
          <div className="av-stat-num">5★</div>
          <div className="av-stat-lbl">Rated Service</div>
        </div>
        <div className="av-stat-box">
          <div className="av-stat-num">150+</div>
          <div className="av-stat-lbl">Cities Covered</div>
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <div className="about-inner">
        <div className="about-img-wrap">
          <AboutVisual />
        </div>
        <div className="about-text">
          <div className="section-tag">About Us</div>
          <h2>Your Journey, <span className="accent">Our Responsibility</span></h2>
          <p>Omi Cabs is Mumbai's trusted taxi service for local city rides, outstation trips, and airport transfers. We are committed to providing safe, comfortable, and affordable cab services 24 hours a day, 7 days a week.</p>
          <p>Our fleet of well-maintained, GPS-tracked, air-conditioned vehicles and our team of professional, background-verified drivers ensure that you reach your destination safely and on time — every time.</p>
          <div className="about-highlights">
            <div className="ahl"><span>🛡️</span> Safe & Reliable</div>
            <div className="ahl"><span>💰</span> Affordable Rates</div>
            <div className="ahl"><span>⏰</span> On-Time Pickup</div>
            <div className="ahl"><span>😊</span> Customer Friendly</div>
          </div>
          <blockquote className="tagline">"Anytime. Anywhere. — Ride with Comfort, Reach with Smile"</blockquote>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo"><span className="nav-logo-omi">OMI</span><span className="nav-logo-cabs"> CABS</span></div>
          <p>Your Trusted Travel Partner<br/>Mumbai — Anytime. Anywhere.</p>
          <div className="footer-phones">
            <a href={"tel:" + PHONE1}>📞 {PHONE1}</a>
            <a href={"tel:" + PHONE2}>📞 {PHONE2}</a>
          </div>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#services">Our Services</a>
          <a href="#destinations">Destinations</a>
          <a href="#about">About Us</a>
          <a href={"tel:" + PHONE1}>Book Now</a>
        </div>
        <div className="footer-links">
          <h4>Services</h4>
          <a href={"tel:" + PHONE1}>Mumbai Airport Taxi</a>
          <a href={"tel:" + PHONE1}>Local City Rides</a>
          <a href={"tel:" + PHONE1}>Outstation Trips</a>
          <a href={"tel:" + PHONE1}>One Way / Round Trip</a>
        </div>
        <div className="footer-cta-col">
          <h4>Book Now</h4>
          <p>Call or WhatsApp us anytime for instant cab booking in Mumbai</p>
          <a href={"tel:" + PHONE1} className="btn-yellow">📞 Call Now</a>
          <a href={WA_LINK} className="btn-wa" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Omi Cabs. All rights reserved. | Mumbai 24×7 Taxi Service</p>
        <p className="footer-seo">Mumbai Cab Service | Airport Taxi Mumbai | Outstation Cab Mumbai | Local Taxi Mumbai</p>
      </div>
    </footer>
  );
}

function FloatingCTA() {
  return (
    <div className="floating-cta">
      <a href={"tel:" + PHONE1} className="float-btn call" aria-label="Call Omi Cabs">📞 <span>Call Now</span></a>
      <a href={WA_LINK} className="float-btn wa" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Omi Cabs">💬 <span>WhatsApp</span></a>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Gallery />
        <BookingCTA />
        <Destinations />
        <About />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
