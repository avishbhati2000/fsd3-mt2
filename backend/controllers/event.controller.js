import mongoose from "mongoose";
import Event from "../models/Event.js";

export const createEvent = async (req, res, next) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ message: "Request body must be a JSON object." });
  }

  try {
    const event = await Event.create(req.body);
    res.status(201).json({ message: "Event created successfully.", event });
  } catch (error) {
    next(error);
  }
};

export const getEvents = async (req, res, next) => {
  try {
    const events = await Event.find().sort({ eventDate: 1 });
    res.status(200).json({ events });
  } catch (error) {
    next(error);
  }
};

export const deleteEvent = async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid event ID." });
  }

  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found." });
    }

    return res.status(200).json({ message: "Event deleted successfully." });
  } catch (error) {
    return next(error);
  }
};
