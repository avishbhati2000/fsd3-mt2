import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, "Student name is required."],
      trim: true,
    },
    rollNumber: {
      type: String,
      required: [true, "Roll number is required."],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required."],
      trim: true,
    },
    department: {
      type: String,
      required: [true, "Department is required."],
      trim: true,
    },
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: [true, "Event ID is required."],
    },
  },
  { timestamps: true },
);

registrationSchema.index({ eventId: 1, rollNumber: 1 }, { unique: true });

const Registration = mongoose.model("Registration", registrationSchema);

export default Registration;
