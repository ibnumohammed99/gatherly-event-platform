import {
  ArrowRight,
  CalendarDays,
  Compass,
  Heart,
  Lightbulb,
  Users,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

function About() {
  const features = [
    {
      icon: Compass,
      title: "Discover Opportunities",
      description:
        "Explore events across different interests, categories, and communities. Find experiences worth being part of.",
    },
    {
      icon: Users,
      title: "Connect with People",
      description:
        "Meet people who share your interests, exchange ideas, and build meaningful connections.",
    },
    {
      icon: CalendarDays,
      title: "Create Experiences",
      description:
        "Turn your ideas into events. Share your vision, invite people, and bring your community together.",
    },
  ];

  const values = [
    {
      icon: Heart,
      title: "Community First",
      description:
        "We believe meaningful experiences begin when people come together.",
    },
    {
      icon: Lightbulb,
      title: "Open Opportunities",
      description: "Every event is an opportunity to learn, explore, and grow.",
    },
    {
      icon: Zap,
      title: "Simple by Design",
      description:
        "Discovering and creating events should feel effortless and accessible.",
    },
  ];

  return (
    <main className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-container">
          <span className="about-eyebrow">GET TO KNOW GATHERLY</span>

          <h1>
            Bringing people together,
            <br />
            <span>one experience at a time.</span>
          </h1>

          <p>
            Gatherly is a place to discover exciting events, connect with
            communities, and create experiences that bring people closer.
          </p>

          <div className="about-hero-actions">
            <Link to="/" className="about-primary-button">
              Explore Events
              <ArrowRight size={17} />
            </Link>

            <Link to="/create-event" className="about-secondary-button">
              Create an Event
            </Link>
          </div>

          <div className="about-hero-decoration" aria-hidden="true">
            <div className="about-decoration-circle circle-one" />
            <div className="about-decoration-circle circle-two" />
            <div className="about-decoration-circle circle-three" />
            <Users size={48} />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="about-section about-story">
        <div className="about-container about-two-column">
          <div className="about-section-label">
            <span>01</span>
            <p>OUR STORY</p>
          </div>

          <div className="about-section-content">
            <h2>
              Great experiences are better
              <span> when shared.</span>
            </h2>

            <p>
              Every community has ideas, talents, and people with something
              meaningful to share. But discovering opportunities and bringing
              people together isn't always easy.
            </p>

            <p>
              That's where Gatherly comes in. We created a platform that makes
              it easier to discover events, share ideas, and turn simple
              gatherings into memorable experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="about-mission">
        <div className="about-container">
          <span className="about-eyebrow">OUR PURPOSE</span>

          <h2>Making meaningful connections easier.</h2>

          <p>
            Our mission is to make event discovery and creation accessible to
            everyone, helping people find their communities, explore new
            opportunities, and create experiences worth remembering.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="about-section about-features">
        <div className="about-container">
          <div className="about-section-heading">
            <span className="about-section-kicker">WHAT WE DO</span>
            <h2>Everything starts with bringing people together.</h2>
            <p>
              Gatherly gives you simple ways to discover, connect, and create.
            </p>
          </div>

          <div className="about-feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article className="about-feature-card" key={feature.title}>
                  <div className="about-feature-icon">
                    <Icon size={23} />
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="about-section about-values">
        <div className="about-container">
          <div className="about-section-heading">
            <span className="about-section-kicker">WHAT MATTERS TO US</span>
            <h2>Built around meaningful experiences.</h2>
          </div>

          <div className="about-value-grid">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article className="about-value-item" key={value.title}>
                  <Icon size={23} />

                  <div>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="about-cta">
        <div className="about-container">
          <span className="about-eyebrow">
            YOUR NEXT EXPERIENCE STARTS HERE
          </span>

          <h2>There's always something worth discovering.</h2>

          <p>
            Find your next event, meet new people, or create an experience of
            your own.
          </p>

          <div className="about-hero-actions">
            <Link to="/" className="about-primary-button">
              Discover Gatherly
              <ArrowRight size={17} />
            </Link>

            <Link to="/create-event" className="about-secondary-button">
              Host an Event
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
