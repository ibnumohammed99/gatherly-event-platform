import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Sparkles,
  Ticket,
  Users,
  Trash2,
} from "lucide-react";

import { getEventById, deleteEvent } from "../services/eventService";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [deleteError, setDeleteError] = useState("");

  const event = getEventById(id);

  function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${event.title}"? This action cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    const deleted = deleteEvent(id);

    if (deleted) {
      navigate("/", { replace: true });
    } else {
      setDeleteError("Unable to delete this event. Please try again.");
    }
  }

  if (!event) {
    return (
      <section className="event-not-found container">
        <div className="not-found-icon">
          <CalendarDays size={32} />
        </div>

        <h1>Event Not Found</h1>

        <p>
          Sorry, we couldn't find the event you're looking for. It may have been
          removed or the link may be incorrect.
        </p>

        <Link to="/" className="back-link">
          <ArrowLeft size={17} />
          Back to Discover
        </Link>
      </section>
    );
  }

  const formattedDate = new Date(event.date + "T00:00:00").toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    },
  );

  return (
    <section className="event-details-page container">
      {/* Breadcrumb */}
      <nav className="event-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Discover</Link>
        <span>/</span>
        <span>{event.category}</span>
        <span>/</span>
        <span className="breadcrumb-current">Event Details</span>
      </nav>

      {/* Event Hero */}
      <div className="event-details-hero">
        <div className="event-details-art">
          <div className="details-art-decoration" />

          <CalendarDays size={88} strokeWidth={1.1} />

          {event.featured && (
            <span className="details-featured-badge">
              <Sparkles size={14} />
              Featured Event
            </span>
          )}

          <span className="details-category">{event.category}</span>
        </div>

        <div className="event-details-intro">
          <Link to="/" className="details-back-link">
            <ArrowLeft size={16} />
            Back to Discover
          </Link>

          <span className="details-eyebrow">{event.category} EVENT</span>

          <h1>{event.title}</h1>

          <p>{event.description}</p>

          <div className="details-quick-info">
            <span>
              <CalendarDays size={17} />
              {formattedDate}
            </span>

            <span>
              <MapPin size={17} />
              {event.location}
            </span>
          </div>
        </div>
      </div>

      {/* Event Information and Ticket Panel */}
      <div className="event-details-content">
        <div className="event-information">
          <div className="details-section-heading">
            <span className="details-heading-icon">
              <CalendarDays size={19} />
            </span>

            <div>
              <h2>Event Information</h2>
              <p>Everything you need to know about this event.</p>
            </div>
          </div>

          <div className="event-information-grid">
            <div className="information-card">
              <span className="information-icon">
                <CalendarDays size={21} />
              </span>

              <div>
                <span>Date</span>
                <strong>{formattedDate}</strong>
              </div>
            </div>

            <div className="information-card">
              <span className="information-icon">
                <Clock3 size={21} />
              </span>

              <div>
                <span>Starting Time</span>
                <strong>{event.time}</strong>
              </div>
            </div>

            <div className="information-card">
              <span className="information-icon">
                <MapPin size={21} />
              </span>

              <div>
                <span>Location</span>
                <strong>{event.location}</strong>
              </div>
            </div>

            <div className="information-card">
              <span className="information-icon">
                <Users size={21} />
              </span>

              <div>
                <span>Interested Attendees</span>
                <strong>{event.attendees} people</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Ticket Panel */}
        <aside className="event-ticket-panel">
          <div className="ticket-panel-heading">
            <Ticket size={21} />
            <h2>Event Access</h2>
          </div>

          <span className="ticket-price-label">Admission Price</span>

          <div className="ticket-price">
            {event.price === 0 ? "Free" : `${event.price} ETB`}
          </div>

          <p>
            {event.price === 0
              ? "This event has free admission."
              : "Admission requires a paid ticket."}
          </p>

          <button type="button" className="ticket-action-button" disabled>
            Registration Coming Soon
            <ArrowUpRight size={17} />
          </button>

          <div className="ticket-panel-note">
            Registration functionality is not available yet.
          </div>
        </aside>
      </div>

      {/* Event Management */}
      {event.isUserCreated && (
        <section className="event-management">
          <div>
            <h2>Manage Your Event</h2>
            <p>You created this event. You can remove it from Gatherly here.</p>
          </div>

          {deleteError && (
            <p className="form-error" role="alert">
              {deleteError}
            </p>
          )}

          <button
            type="button"
            className="event-delete-button"
            onClick={handleDelete}
          >
            <Trash2 size={17} />
            Delete Event
          </button>
        </section>
      )}
    </section>
  );
}

export default EventDetails;
