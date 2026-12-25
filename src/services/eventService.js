import initialEvents from "../data/events";

const STORAGE_KEY = "gatherly-events";

// Identify the original sample events.
const initialEventIds = new Set(initialEvents.map((event) => event.id));

// Retrieve and migrate events from localStorage.
function loadEvents() {
  try {
    const storedEvents = localStorage.getItem(STORAGE_KEY);

    if (storedEvents !== null) {
      const parsedEvents = JSON.parse(storedEvents);

      if (Array.isArray(parsedEvents)) {
        // Automatically identify and migrate previously created events.
        const migratedEvents = parsedEvents.map((event) => ({
          ...event,
          isUserCreated: !initialEventIds.has(event.id),
        }));

        // Persist the migrated data.
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migratedEvents));

        return migratedEvents;
      }
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialEvents));
  } catch (error) {
    console.error("Failed to load events:", error);
  }

  return initialEvents;
}

// Save events to localStorage.
function saveEvents(events) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

// Notify components when events change.
function notifyEventsUpdated() {
  window.dispatchEvent(new Event("gatherly-events-updated"));
}

// Get all events.
export function getAllEvents() {
  return loadEvents();
}

// Get one event by ID.
export function getEventById(id) {
  return getAllEvents().find((event) => event.id === id) || null;
}

// Get featured events.
export function getFeaturedEvents() {
  return getAllEvents().filter((event) => event.featured);
}

// Get events by category.
export function getEventsByCategory(category) {
  const events = getAllEvents();

  if (!category || category === "All") {
    return events;
  }

  return events.filter((event) => event.category === category);
}

// Search events.
export function searchEvents(searchTerm) {
  const query = searchTerm.trim().toLowerCase();

  return getAllEvents().filter((event) =>
    [event.title, event.category, event.location, event.description].some(
      (value) => value.toLowerCase().includes(query),
    ),
  );
}

// Create a new event.
export function createEvent(eventData) {
  const events = getAllEvents();

  const newEvent = {
    id: crypto.randomUUID(),
    ...eventData,
    attendees: 0,
    featured: false,
    isUserCreated: true,
    createdAt: new Date().toISOString(),
  };

  const updatedEvents = [newEvent, ...events];

  saveEvents(updatedEvents);
  notifyEventsUpdated();

  return newEvent;
}

// Delete an event created by the user.
export function deleteEvent(id) {
  const events = getAllEvents();

  const eventToDelete = events.find((event) => event.id === id);

  if (!eventToDelete || !eventToDelete.isUserCreated) {
    return false;
  }

  const updatedEvents = events.filter((event) => event.id !== id);

  saveEvents(updatedEvents);
  notifyEventsUpdated();

  return true;
}
