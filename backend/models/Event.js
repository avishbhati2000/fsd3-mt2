import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Event title is required."],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Event description is required."],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Event category is required."],
      enum: {
        values: ["Workshop", "Seminar", "Hackathon", "Competition"],
        message:
          "Category must be Workshop, Seminar, Hackathon, or Competition.",
      },
    },
    venue: {
      type: String,
      required: [true, "Event venue is required."],
      trim: true,
    },
    eventDate: {
      type: Date,
      required: [true, "Event date is required."],
    },
    maxParticipants: {
      type: Number,
      required: [true, "Maximum participants is required."],
    },
  },
  { timestamps: true },
);

const Event = mongoose.model("Event", eventSchema);

export default Event;
