import events from "../data/events";

// Get all events
export function getAllEvents() {
  return events;
}

// Get one event by ID
export function getEventById(id) {
  return events.find((event) => event.id === id) || null;
}

// Get featured events
export function getFeaturedEvents() {
  return events.filter((event) => event.featured);
}

// Get events by category
export function getEventsByCategory(category) {
  if (!category || category === "All") {
    return events;
  }

  return events.filter((event) => event.category === category);
}

// Search events
export function searchEvents(searchTerm) {
  const query = searchTerm.trim().toLowerCase();

  if (!query) {
    return events;
  }

  return events.filter((event) =>
    [event.title, event.category, event.location, event.description].some(
      (value) => value.toLowerCase().includes(query),
    ),
  );
}
