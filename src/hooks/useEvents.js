import { useEffect, useMemo, useState } from "react";
import { getAllEvents } from "../services/eventService";

function useEvents({
  searchTerm = "",
  category = "All",
  featuredOnly = false,
} = {}) {
  // Load events from the event service.
  const [allEvents, setAllEvents] = useState(() => getAllEvents());

  // Keep event data synchronized when events are created or updated.
  useEffect(() => {
    const refreshEvents = () => {
      setAllEvents(getAllEvents());
    };

    window.addEventListener("gatherly-events-updated", refreshEvents);
    window.addEventListener("storage", refreshEvents);

    return () => {
      window.removeEventListener("gatherly-events-updated", refreshEvents);
      window.removeEventListener("storage", refreshEvents);
    };
  }, []);

  // Generate categories dynamically.
  const categories = useMemo(
    () => ["All", ...new Set(allEvents.map((event) => event.category))],
    [allEvents],
  );

  // Filter events.
  const filteredEvents = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return allEvents.filter((event) => {
      const matchesCategory = category === "All" || event.category === category;

      const matchesSearch = [
        event.title,
        event.category,
        event.location,
        event.description,
      ].some((value) => value.toLowerCase().includes(query));

      const matchesFeatured = !featuredOnly || event.featured;

      return matchesCategory && matchesSearch && matchesFeatured;
    });
  }, [allEvents, searchTerm, category, featuredOnly]);

  return {
    events: filteredEvents,
    categories,
    totalEvents: filteredEvents.length,
  };
}

export default useEvents;
