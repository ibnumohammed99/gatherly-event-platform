import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarDays, MapPin, Users } from "lucide-react";

function EventCard({ event }) {
  const formattedDate = new Date(event.date + "T00:00:00").toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    },
  );

  return (
    <article className="event-card">
      <div
        className={"event-card-art category-" + event.category.toLowerCase()}
      >
        <div className="event-art-decoration" />

        <CalendarDays size={54} strokeWidth={1.3} />

        {event.featured && <span className="featured-badge">Featured</span>}

        <span className="event-category">{event.category}</span>
      </div>

      <div className="event-card-content">
        <div className="event-card-date">
          <CalendarDays size={15} />
          <span>{formattedDate}</span>
        </div>

        <h3>{event.title}</h3>

        <p className="event-description">{event.description}</p>

        <div className="event-meta">
          <span>
            <MapPin size={15} />
            {event.location}
          </span>

          <span>
            <Users size={15} />
            {event.attendees} interested
          </span>
        </div>

        <div className="event-card-footer">
          <strong>{event.price === 0 ? "Free" : event.price + " ETB"}</strong>

          <Link
            to={"/events/" + event.id}
            className="event-details-link"
            aria-label={"View details for " + event.title}
          >
            View details
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default EventCard;
