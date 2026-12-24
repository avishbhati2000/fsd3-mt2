import { useState } from "react";

const initialForm = {
  studentName: "",
  rollNumber: "",
  email: "",
  department: "",
  eventId: "",
};

function RegistrationForm({
  events,
  eventsLoading,
  eventsError,
  onReloadEvents,
  onRegister,
}) {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await onRegister(form);
      setForm(initialForm);
    } catch (submitError) {
      setError(submitError.message || "Could not submit the registration.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <label className="field">
        <span>Student name</span>
        <input
          autoComplete="name"
          name="studentName"
          onChange={updateField}
          placeholder="Full name"
          required
          value={form.studentName}
        />
      </label>

      <label className="field">
        <span>Roll number</span>
        <input
          autoComplete="off"
          name="rollNumber"
          onChange={updateField}
          placeholder="e.g. CS-24018"
          required
          value={form.rollNumber}
        />
      </label>

      <label className="field">
        <span>Email address</span>
        <input
          autoComplete="email"
          name="email"
          onChange={updateField}
          placeholder="student@campus.edu"
          required
          type="email"
          value={form.email}
        />
      </label>

      <label className="field">
        <span>Department</span>
        <input
          name="department"
          onChange={updateField}
          placeholder="e.g. Computer Science"
          required
          value={form.department}
        />
      </label>

      <label className="field field-wide">
        <span>Select event</span>
        <select
          disabled={eventsLoading || events.length === 0}
          name="eventId"
          onChange={updateField}
          required
          value={form.eventId}
        >
          <option value="">
            {eventsLoading
              ? "Loading available events…"
              : events.length
                ? "Choose an event"
                : "No events available"}
          </option>
          {events.map((event) => (
            <option key={event._id} value={event._id}>
              {event.title} · {event.category}
            </option>
          ))}
        </select>
        {eventsError && (
          <span className="field-note field-note-error" role="alert">
            {eventsError}{" "}
            <button
              className="inline-retry"
              disabled={eventsLoading}
              onClick={onReloadEvents}
              type="button"
            >
              Try again
            </button>
          </span>
        )}
        {!eventsLoading && !eventsError && events.length === 0 && (
          <span className="field-note">Create an event before registering students.</span>
        )}
      </label>

      {error && (
        <p className="form-error field-wide" role="alert">
          {error}
        </p>
      )}

      <div className="field-wide form-actions">
        <button
          className="button button-primary"
          disabled={submitting || eventsLoading || events.length === 0}
          type="submit"
        >
          {submitting ? "Submitting…" : "Complete registration"}
        </button>
      </div>
    </form>
  );
}

export default RegistrationForm;
