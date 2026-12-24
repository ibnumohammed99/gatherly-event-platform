import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  Compass,
  MapPin,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";

import useEvents from "../hooks/useEvents";
import EventCard from "../components/events/EventCard";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { events, categories, totalEvents } = useEvents({
    searchTerm,
    category: selectedCategory,
  });

  return (
    <div className="home-page">
      {/* HERO */}
      <section className="home-hero">
        <div className="container hero-container">
          <div className="hero-content">
            <span className="hero-eyebrow">
              <Sparkles size={15} />
              DISCOVER YOUR NEXT EXPERIENCE
            </span>

            <h1>
              Discover events.
              <span> Make moments.</span>
            </h1>

            <p className="hero-description">
              Find exciting events, connect with your community, and create
              experiences worth remembering.
            </p>

            <div className="hero-actions">
              <a href="#discover" className="hero-primary-btn">
                Explore events
                <ArrowUpRight size={18} />
              </a>

              <Link to="/create-event" className="hero-secondary-btn">
                Create an event
              </Link>
            </div>

            <div className="hero-note">
              <Users size={17} />
              <span>Good experiences are better together.</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>

            <div className="visual-main-icon">
              <CalendarDays size={66} strokeWidth={1.3} />
            </div>

            <div className="floating-card floating-card-top">
              <span className="floating-icon">
                <Compass size={19} />
              </span>
              <span>
                <strong>Explore</strong>
                <small>Find new experiences</small>
              </span>
            </div>

            <div className="floating-card floating-card-bottom">
              <span className="floating-icon accent-icon">
                <MapPin size={19} />
              </span>
              <span>
                <strong>Connect</strong>
                <small>Meet your community</small>
              </span>
            </div>

            <div className="visual-decoration decoration-one"></div>
            <div className="visual-decoration decoration-two"></div>
          </div>
        </div>
      </section>

      {/* EVENT DISCOVERY */}
      <section className="discover-section" id="discover">
        <div className="container">
          <div className="discover-heading">
            <div>
              <span className="section-eyebrow">YOUR NEXT EXPERIENCE</span>

              <h2>What's happening?</h2>

              <p>
                Discover events, explore new interests, and find something
                exciting to be part of.
              </p>
            </div>

            <span className="event-count">{totalEvents} events available</span>
          </div>

          {/* SEARCH */}
          <div className="event-search">
            <Search size={20} />

            <input
              type="search"
              placeholder="Search events, locations, or categories..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label="Search events"
            />
            {searchTerm && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* CATEGORY FILTERS */}
          <div
            className="category-filters"
            aria-label="Filter events by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  selectedCategory === category
                    ? "category-filter active"
                    : "category-filter"
                }
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          {/* EVENT GRID */}
          {events.length > 0 ? (
            <div className="events-grid">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="empty-events">
              <Search size={34} />
              <h3>No events found</h3>
              <p>Try another search term or choose a different category.</p>

              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;
