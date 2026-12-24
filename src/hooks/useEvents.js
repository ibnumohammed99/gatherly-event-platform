import { useMemo } from "react";
import events from "../data/events";

function useEvents({
  searchTerm = "",
  category = "All",
  featuredOnly = false,
} = {}) {
  const categories = useMemo(
    () => ["All", ...new Set(events.map((event) => event.category))],
    [],
  );

  const filteredEvents = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return events.filter((event) => {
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
  }, [searchTerm, category, featuredOnly]);

  return {
    events: filteredEvents,
    categories,
    totalEvents: filteredEvents.length,
  };
}

export default useEvents;
