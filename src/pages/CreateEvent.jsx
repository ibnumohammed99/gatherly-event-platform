import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock, MapPin, Plus } from "lucide-react";
import { createEvent } from "../services/eventService";

const categories = [
  "Technology",
  "Workshop",
  "Networking",
  "Entertainment",
  "Education",
  "Community",
  "Other",
];

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatTime(time) {
  const [hours, minutes] = time.split(":");
  const date = new Date();

  date.setHours(Number(hours), Number(minutes));

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function CreateEvent() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "Technology",
    customCategory: "",
    date: "",
    time: "",
    location: "",
    description: "",
    price: "0",
  });

  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const title = formData.title.trim();
    const location = formData.location.trim();
    const description = formData.description.trim();
    const price = Number(formData.price);

    const category =
      formData.category === "Other"
        ? formData.customCategory.trim()
        : formData.category;

    if (!title || !location || !description) {
      setError("Please complete all required fields.");
      return;
    }

    if (!category) {
      setError("Please enter your custom event category.");
      return;
    }

    if (formData.category === "Other" && category.length > 40) {
      setError("Your category must be 40 characters or fewer.");
      return;
    }

    if (!formData.date || !formData.time) {
      setError("Please select an event date and time.");
      return;
    }

    if (Number.isNaN(price) || price < 0) {
      setError("Please enter a valid ticket price.");
      return;
    }

    const newEvent = createEvent({
      title,
      category,
      date: formData.date,
      time: formatTime(formData.time),
      location,
      description,
      price,
    });

    navigate(`/events/${newEvent.id}`);
  }

  return (
    <section className="create-event-page">
      <div className="create-event-container">
        <button
          type="button"
          className="create-event-back"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <header className="create-event-header">
          <span className="create-event-eyebrow">
            <Plus size={15} />
            CREATE SOMETHING AMAZING
          </span>

          <h1>Create an Event</h1>

          <p>
            Bring people together. Share your idea and create an experience
            worth remembering.
          </p>
        </header>

        <form className="create-event-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <div className="form-section-heading">
              <h2>Event Information</h2>
              <p>Tell people what your event is about.</p>
            </div>

            <div className="form-field">
              <label htmlFor="title">Event Title *</label>

              <input
                id="title"
                name="title"
                type="text"
                placeholder="e.g. Future of Technology Summit"
                value={formData.title}
                onChange={handleChange}
                maxLength={100}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="category">Category *</label>

              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {formData.category === "Other" && (
              <div className="form-field">
                <label htmlFor="customCategory">Specify Your Category *</label>

                <input
                  id="customCategory"
                  name="customCategory"
                  type="text"
                  placeholder="e.g. Religious, Sports, Charity, Health..."
                  value={formData.customCategory}
                  onChange={handleChange}
                  maxLength={40}
                  required
                />

                <span className="form-field-hint">
                  Enter a category that best describes your event.
                </span>
              </div>
            )}

            <div className="form-field">
              <label htmlFor="description">Description *</label>

              <textarea
                id="description"
                name="description"
                placeholder="Describe your event and what attendees can expect..."
                value={formData.description}
                onChange={handleChange}
                rows={5}
                maxLength={1000}
                required
              />

              <span className="form-field-hint">
                {formData.description.length}/1000 characters
              </span>
            </div>
          </div>

          <div className="form-section">
            <div className="form-section-heading">
              <h2>When & Where</h2>
              <p>Help attendees know when and where to join.</p>
            </div>

            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="date">
                  <CalendarDays size={16} />
                  Event Date *
                </label>

                <input
                  id="date"
                  name="date"
                  type="date"
                  min={getTodayDate()}
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="time">
                  <Clock size={16} />
                  Event Time *
                </label>

                <input
                  id="time"
                  name="time"
                  type="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="location">
                <MapPin size={16} />
                Location *
              </label>

              <input
                id="location"
                name="location"
                type="text"
                placeholder="e.g. ASTU Campus, Adama"
                value={formData.location}
                onChange={handleChange}
                maxLength={150}
                required
              />
            </div>
          </div>

          <div className="form-section">
            <div className="form-section-heading">
              <h2>Ticket Information</h2>
              <p>Set the admission price for your event.</p>
            </div>

            <div className="form-field">
              <label htmlFor="price">Ticket Price (ETB)</label>

              <input
                id="price"
                name="price"
                type="number"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
              />

              <span className="form-field-hint">
                Enter 0 if your event is free.
              </span>
            </div>
          </div>

          {error && (
            <div className="form-error" role="alert">
              {error}
            </div>
          )}

          <div className="create-event-actions">
            <button
              type="button"
              className="create-event-cancel"
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="create-event-submit"
              style={{
                display: "inline-flex",
                visibility: "visible",
                opacity: 1,
                color: "#ffffff",
                backgroundColor: "#635bff",
                fontSize: "16px",
                fontWeight: 700,
                minWidth: "180px",
                minHeight: "50px",
                WebkitTextFillColor: "#ffffff",
              }}
            >
              <Plus size={18} />
              <span
                style={{
                  display: "inline-block",
                  color: "#ffffff",
                }}
              >
                Publish Event
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default CreateEvent;
