import { apiRequest } from "./api.js";

const eventService = {
  async getEvents() {
    const data = await apiRequest("/api/events");
    return data.events;
  },

  createEvent(event) {
    return apiRequest("/api/events", {
      method: "POST",
      body: JSON.stringify(event),
    });
  },

  deleteEvent(eventId) {
    return apiRequest(`/api/events/${encodeURIComponent(eventId)}`, {
      method: "DELETE",
    });
  },
};

export default eventService;
