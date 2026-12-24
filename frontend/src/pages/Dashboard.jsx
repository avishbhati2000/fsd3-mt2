import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import eventService from "../services/event.service.js";
import registrationService from "../services/registration.service.js";
import { formatDate } from "../utils/formatDate.js";

function Dashboard() {
  const [events, setEvents] = useState([]);
  const [registrationCount, setRegistrationCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [nextEvents, registrations] = await Promise.all([
        eventService.getEvents(),
        registrationService.getRegistrations(),
      ]);
      setEvents(nextEvents);
      setRegistrationCount(registrations.length);
    } catch (loadError) {
      setError(loadError.message || "Dashboard data could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const recentEvents = [...events]
    .sort(
      (left, right) =>
        new Date(right.createdAt || right.eventDate) -
        new Date(left.createdAt || left.eventDate),
    )
    .slice(0, 3);

  return (
    <section className="page-content">
      <div className="page-heading dashboard-heading">
        <div>
          <p className="eyebrow">CAMPUS EVENT REGISTRATION SYSTEM</p>
          <h1>Good things happen <span>on campus.</span></h1>
          <p className="page-subtitle">
            Keep your campus events moving and your community connected.
          </p>
        </div>
        <button
          aria-label="Refresh dashboard"
          className="button button-subtle refresh-button"
          disabled={loading}
          onClick={loadDashboard}
          type="button"
        >
          <span aria-hidden="true">↻</span> Refresh
        </button>
      </div>

      {error && (
        <div className="notice notice-error" role="alert">
          <strong>Couldn’t load your dashboard.</strong> {error}
        </div>
      )}

      <div className="stats-grid">
        <article className="stat-card stat-card-violet">
          <div className="stat-card-heading">
            <span>Total events</span>
            <span className="stat-orb" aria-hidden="true" />
          </div>
          <strong className="stat-value">
            {loading || error ? "—" : events.length}
          </strong>
          <span className="stat-caption">Events in your campus calendar</span>
        </article>
        <article className="stat-card stat-card-cyan">
          <div className="stat-card-heading">
            <span>Total registrations</span>
            <span className="stat-orb" aria-hidden="true" />
          </div>
          <strong className="stat-value">
            {loading || error ? "—" : registrationCount}
          </strong>
          <span className="stat-caption">Students signed up to take part</span>
        </article>
        <article className="stat-card stat-card-neutral">
          <div className="stat-card-heading">
            <span>Upcoming events</span>
            <span className="stat-orb" aria-hidden="true" />
          </div>
          <strong className="stat-value">
            {loading || error
              ? "—"
              : events.filter((event) => new Date(event.eventDate) >= new Date()).length}
          </strong>
          <span className="stat-caption">Coming up on the calendar</span>
        </article>
      </div>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE LATEST</p>
            <h2>Recent events</h2>
          </div>
          <Link className="text-link" to="/events">
            Manage events <span aria-hidden="true">→</span>
          </Link>
        </div>

        {loading ? (
          <div aria-label="Loading recent events" className="recent-list">
            {[1, 2, 3].map((item) => (
              <div className="recent-event skeleton-row" key={item} />
            ))}
          </div>
        ) : error ? (
          <div className="state-card state-error" role="alert">
            <span className="state-symbol" aria-hidden="true">
              !
            </span>
            <h3>Recent events are unavailable</h3>
            <p>{error}</p>
            <button
              className="button button-subtle"
              onClick={loadDashboard}
              type="button"
            >
              Try again
            </button>
          </div>
        ) : recentEvents.length === 0 ? (
          <div className="state-card">
            <span className="state-symbol state-symbol-violet" aria-hidden="true">
              +
            </span>
            <h3>No events yet</h3>
            <p>Start planning something great for your campus community.</p>
            <Link className="button button-primary" to="/events">
              Create your first event
            </Link>
          </div>
        ) : (
          <div className="recent-list">
            {recentEvents.map((event) => (
              <article className="recent-event" key={event._id}>
                <span className="recent-event-accent" aria-hidden="true" />
                <div className="recent-event-main">
                  <span className="category-pill">{event.category}</span>
                  <h3>{event.title}</h3>
                  <p>{event.venue}</p>
                </div>
                <time className="recent-event-date" dateTime={event.eventDate}>
                  {formatDate(event.eventDate)}
                </time>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="quick-actions">
        <div>
          <p className="eyebrow">READY WHEN YOU ARE</p>
          <h2>Make the next campus moment happen.</h2>
        </div>
        <div className="quick-action-buttons">
          <Link className="button button-primary" to="/events">
            Create an event <span aria-hidden="true">→</span>
          </Link>
          <Link className="button button-outline" to="/registrations">
            Register a student
          </Link>
        </div>
      </section>
    </section>
  );
}

export default Dashboard;
