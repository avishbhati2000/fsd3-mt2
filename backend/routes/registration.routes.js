import { Router } from "express";
import {
  createRegistration,
  getRegistrations,
} from "../controllers/registration.controller.js";

const router = Router();

router.post("/", createRegistration);
router.get("/", getRegistrations);

export default router;
