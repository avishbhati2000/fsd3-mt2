import { useCallback, useEffect, useState } from "react";
import EventForm from "../components/EventForm.jsx";
import EventList from "../components/EventList.jsx";
import eventService from "../services/event.service.js";

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setEvents(await eventService.getEvents());
    } catch (loadError) {
      setError(loadError.message || "Events could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  async function handleCreate(event) {
    setNotice("");
    await eventService.createEvent(event);
    setNotice("Event created successfully.");
    await loadEvents();
  }

  async function handleDelete(event) {
    if (!window.confirm(`Delete “${event.title}”?`)) {
      return;
    }

    setDeletingId(event._id);
    setNotice("");
    try {
      await eventService.deleteEvent(event._id);
      setNotice("Event deleted successfully.");
      await loadEvents();
    } catch (deleteError) {
      setError(deleteError.message || "Event could not be deleted.");
    } finally {
      setDeletingId("");
    }
  }

  return (
    <section className="page-content">
      <div className="page-heading">
        <div>
          <p className="eyebrow">PLAN WHAT’S NEXT</p>
          <h1>Event <span>management</span></h1>
          <p className="page-subtitle">
            Create, organize, and update the experiences your campus will remember.
          </p>
        </div>
        <div className="heading-count">
          <strong>{loading || error ? "—" : events.length}</strong>
          <span>total events</span>
        </div>
      </div>

      {notice && (
        <div className="notice notice-success" role="status">
          {notice}
        </div>
      )}

      <section className="panel">
        <div className="panel-heading">
          <div className="panel-icon panel-icon-violet" aria-hidden="true">
            +
          </div>
          <div>
            <h2>Create a new event</h2>
            <p>Add the details and open it up to your campus community.</p>
          </div>
        </div>
        <EventForm onCreate={handleCreate} />
      </section>

      <section className="section-block events-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR CAMPUS CALENDAR</p>
            <h2>All events</h2>
          </div>
          <button
            className="button button-subtle"
            disabled={loading}
            onClick={loadEvents}
            type="button"
          >
            <span aria-hidden="true">↻</span> Refresh
          </button>
        </div>
        <EventList
          deletingId={deletingId}
          error={error}
          events={events}
          loading={loading}
          onDelete={handleDelete}
        />
      </section>
    </section>
  );
}

export default Events;
