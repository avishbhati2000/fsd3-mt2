import { useCallback, useEffect, useState } from "react";
import RegistrationForm from "../components/RegistrationForm.jsx";
import eventService from "../services/event.service.js";
import registrationService from "../services/registration.service.js";
import { formatDate } from "../utils/formatDate.js";

function Registrations() {
  const [events, setEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [eventsError, setEventsError] = useState("");
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadRegistrations = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setRegistrations(await registrationService.getRegistrations());
    } catch (loadError) {
      setError(loadError.message || "Registrations could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadEvents = useCallback(async () => {
    setEventsLoading(true);
    setEventsError("");
    try {
      setEvents(await eventService.getEvents());
    } catch (loadError) {
      setEventsError(loadError.message || "Events could not be loaded.");
    } finally {
      setEventsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  useEffect(() => {
    loadRegistrations();
  }, [loadRegistrations]);

  async function handleRegister(registration) {
    setNotice("");
    await registrationService.createRegistration(registration);
    setNotice("Student registered successfully.");
    await loadRegistrations();
  }

  return (
    <section className="page-content">
      <div className="page-heading">
        <div>
          <p className="eyebrow">BRING YOUR COMMUNITY TOGETHER</p>
          <h1>Student <span>registrations</span></h1>
          <p className="page-subtitle">
            Sign students up and keep track of who’s joining each event.
          </p>
        </div>
        <div className="heading-count heading-count-cyan">
          <strong>{loading || error ? "—" : registrations.length}</strong>
          <span>registered students</span>
        </div>
      </div>

      {notice && (
        <div className="notice notice-success" role="status">
          {notice}
        </div>
      )}

      <section className="panel registration-panel">
        <div className="panel-heading">
          <div className="panel-icon panel-icon-cyan" aria-hidden="true">
            ↗
          </div>
          <div>
            <h2>Register a student</h2>
            <p>Choose an event and enter the student’s details.</p>
          </div>
        </div>
        <RegistrationForm
          events={events}
          eventsError={eventsError}
          eventsLoading={eventsLoading}
          onReloadEvents={loadEvents}
          onRegister={handleRegister}
        />
      </section>

      <section className="section-block registrations-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE ATTENDEE ROSTER</p>
            <h2>All registrations</h2>
          </div>
          <button
            className="button button-subtle"
            disabled={loading}
            onClick={loadRegistrations}
            type="button"
          >
            <span aria-hidden="true">↻</span> Refresh
          </button>
        </div>

        {loading ? (
          <div aria-label="Loading registrations" className="registration-grid">
            {[1, 2, 3].map((item) => (
              <div className="registration-card skeleton-card" key={item} />
            ))}
          </div>
        ) : error ? (
          <div className="state-card state-error" role="alert">
            <span className="state-symbol" aria-hidden="true">
              !
            </span>
            <h3>Registrations couldn’t load</h3>
            <p>{error}</p>
            <button
              className="button button-subtle"
              onClick={loadRegistrations}
              type="button"
            >
              Try again
            </button>
          </div>
        ) : registrations.length === 0 ? (
          <div className="state-card">
            <span className="state-symbol state-symbol-cyan" aria-hidden="true">
              ↗
            </span>
            <h3>No registrations yet</h3>
            <p>Student sign-ups will appear here once they’re submitted.</p>
          </div>
        ) : (
          <div className="registration-grid">
            {registrations.map((registration) => {
              const event =
                registration.eventId && typeof registration.eventId === "object"
                  ? registration.eventId
                  : null;

              return (
                <article className="registration-card" key={registration._id}>
                  <div className="registration-card-top">
                    <div className="avatar-badge" aria-hidden="true">
                      {registration.studentName?.trim()?.charAt(0)?.toUpperCase() || "S"}
                    </div>
                    <span className="registration-tag">Registered</span>
                  </div>
                  <h3>{registration.studentName}</h3>
                  <p className="registration-roll">{registration.rollNumber}</p>
                  <div className="registration-details">
                    <span>{registration.email}</span>
                    <span>{registration.department}</span>
                  </div>
                  <div className="registered-event">
                    <span className="eyebrow">SELECTED EVENT</span>
                    {event ? (
                      <>
                        <strong>{event.title}</strong>
                        <span>
                          {event.category} · {formatDate(event.eventDate)}
                        </span>
                        <span>{event.venue}</span>
                      </>
                    ) : (
                      <strong>Event details unavailable</strong>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </section>
  );
}

export default Registrations;
