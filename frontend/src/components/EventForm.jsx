import { useState } from "react";

const initialForm = {
  title: "",
  description: "",
  category: "",
  venue: "",
  eventDate: "",
  maxParticipants: "",
};

const categories = ["Workshop", "Seminar", "Hackathon", "Competition"];

function EventForm({ onCreate }) {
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
      await onCreate({
        ...form,
        maxParticipants: Number(form.maxParticipants),
      });
      setForm(initialForm);
    } catch (submitError) {
      setError(submitError.message || "Could not create the event.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <label className="field field-wide">
        <span>Event title</span>
        <input
          autoComplete="off"
          name="title"
          onChange={updateField}
          placeholder="e.g. Build your first AI app"
          required
          value={form.title}
        />
      </label>

      <label className="field field-wide">
        <span>Description</span>
        <textarea
          name="description"
          onChange={updateField}
          placeholder="What should attendees expect?"
          required
          rows="3"
          value={form.description}
        />
      </label>

      <label className="field">
        <span>Category</span>
        <select
          name="category"
          onChange={updateField}
          required
          value={form.category}
        >
          <option value="">Select a category</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Venue</span>
        <input
          name="venue"
          onChange={updateField}
          placeholder="Building or room"
          required
          value={form.venue}
        />
      </label>

      <label className="field">
        <span>Event date</span>
        <input
          name="eventDate"
          onChange={updateField}
          required
          type="date"
          value={form.eventDate}
        />
      </label>

      <label className="field">
        <span>Maximum participants</span>
        <input
          min="1"
          name="maxParticipants"
          onChange={updateField}
          placeholder="e.g. 80"
          required
          type="number"
          value={form.maxParticipants}
        />
      </label>

      {error && (
        <p className="form-error field-wide" role="alert">
          {error}
        </p>
      )}

      <div className="field-wide form-actions">
        <button className="button button-primary" disabled={submitting} type="submit">
          {submitting ? "Creating event…" : "Create event"}
        </button>
      </div>
    </form>
  );
}

export default EventForm;
