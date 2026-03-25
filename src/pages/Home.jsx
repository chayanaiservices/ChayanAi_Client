import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../App.css";

const Home = () => {
  return (
    <>
      <div className="grid-bg"></div>

      <Navbar />

      {/* HERO */}
      <section id="hero">
        <div className="hero-orb orb1"></div>
        <div className="hero-orb orb2"></div>

        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Data-Driven Solutions for Startups
          </div>

          <h1>
            Your <em>Virtual<br />Tech Partner</em><br />
            for Growth
          </h1>

          <p className="hero-sub">
            ChayanAI Labs delivers end-to-end data analytics, engineering, and visualization services — so startups and companies can make smarter decisions, faster.
          </p>

          <div className="hero-actions">
            <a href="" className="btn-primary">Start a Project</a>
            <a href="#services" className="btn-ghost">Explore Services</a>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-strip">
        <div className="stat-item"><span className="stat-num">50+</span><span className="stat-label">Projects Delivered</span></div>
        <div className="stat-item"><span className="stat-num">30+</span><span className="stat-label">Happy Clients</span></div>
        <div className="stat-item"><span className="stat-num">4</span><span className="stat-label">Core Services</span></div>
        <div className="stat-item"><span className="stat-num">100%</span><span className="stat-label">Startup-Focused</span></div>
      </div>

      {/* SERVICES */}
      <section id="services">
        <div className="services-header">
          <span className="section-tag">What We Do</span>
          <h2 className="section-title">Services Built for<br />Data-First Companies</h2>
          <p className="section-sub">
            From raw data pipelines to boardroom-ready dashboards, we cover every layer of your data stack.
          </p>
        </div>

        <div className="services-grid">
          {[
            { icon: "📊", title: "Data Analytics", desc: "Transform raw data into actionable insights." },
            { icon: "📈", title: "Business Analytics", desc: "Align your data strategy with business goals." },
            { icon: "🗄️", title: "Data Engineering", desc: "Build scalable data infrastructure." },
            { icon: "🖥️", title: "Dashboard & Visualization", desc: "Craft stunning dashboards." },
          ].map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className="service-tag">Core Service</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="process">
        <h2 className="section-title">From Discovery to Delivery</h2>
      </section>

      {/* WHY */}
      <section id="why">
        <h2 className="section-title">Why ChayanAI Labs</h2>
      </section>

      {/* CTA */}
      <section id="cta">
        <div className="cta-box">
          <h2>Ready to make your data work harder?</h2>
          <p>Get a free discovery call with our team.</p>
          <div className="cta-actions">
            <a href="https://calendly.com/chayanai-services" className="btn-primary">Book Call</a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;