import { Router } from "express";
import {
  createEvent,
  deleteEvent,
  getEvents,
} from "../controllers/event.controller.js";

const router = Router();

router.post("/", createEvent);
router.get("/", getEvents);
router.delete("/:id", deleteEvent);

export default router;
