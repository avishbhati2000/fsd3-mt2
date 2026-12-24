import mongoose from "mongoose";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

const requiredFields = [
  "studentName",
  "rollNumber",
  "email",
  "department",
  "eventId",
];

export const createRegistration = async (req, res, next) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ message: "Request body must be a JSON object." });
  }

  const missingFields = requiredFields.filter(
    (field) =>
      typeof req.body[field] !== "string" || req.body[field].trim() === "",
  );

  if (missingFields.length > 0) {
    return res.status(400).json({
      message: `Required fields are missing or invalid: ${missingFields.join(", ")}.`,
    });
  }

  if (!mongoose.isValidObjectId(req.body.eventId)) {
    return res.status(400).json({ message: "Invalid event ID." });
  }

  try {
    const event = await Event.findById(req.body.eventId);
    if (!event) {
      return res.status(404).json({ message: "Selected event does not exist." });
    }

    const registration = await Registration.create(req.body);
    return res.status(201).json({
      message: "Student registered successfully.",
      registration,
    });
  } catch (error) {
    return next(error);
  }
};

export const getRegistrations = async (req, res, next) => {
  try {
    const registrations = await Registration.find()
      .populate("eventId")
      .sort({ createdAt: -1 });
    return res.status(200).json({ registrations });
  } catch (error) {
    return next(error);
  }
};
