import { formatDate } from "../utils/formatDate.js";

function EventList({ events, loading, error, onDelete, deletingId }) {
  if (loading) {
    return (
      <div aria-label="Loading events" className="event-grid">
        {[1, 2, 3].map((item) => (
          <div className="event-card skeleton-card" key={item} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-card state-error" role="alert">
        <span className="state-symbol" aria-hidden="true">
          !
        </span>
        <h3>Events couldn’t load</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="state-card">
        <span className="state-symbol state-symbol-violet" aria-hidden="true">
          +
        </span>
        <h3>Your next big event starts here</h3>
        <p>Create an event with the form above to see it in this list.</p>
      </div>
    );
  }

  return (
    <div className="event-grid">
      {events.map((event) => (
        <article className="event-card" key={event._id}>
          <div className="event-card-top">
            <span className="category-pill">{event.category}</span>
            <button
              aria-label={`Delete ${event.title}`}
              className="icon-button delete-button"
              disabled={deletingId === event._id}
              onClick={() => onDelete(event)}
              title="Delete event"
              type="button"
            >
              {deletingId === event._id ? "…" : "×"}
            </button>
          </div>
          <h3>{event.title}</h3>
          <p className="event-description">{event.description}</p>
          <div className="event-meta">
            <span>
              <span className="meta-dot meta-dot-cyan" aria-hidden="true" />
              {formatDate(event.eventDate)}
            </span>
            <span>
              <span className="meta-dot meta-dot-violet" aria-hidden="true" />
              {event.venue}
            </span>
          </div>
          <div className="event-capacity">
            <span>Capacity</span>
            <strong>{event.maxParticipants} seats</strong>
          </div>
        </article>
      ))}
    </div>
  );
}

export default EventList;
