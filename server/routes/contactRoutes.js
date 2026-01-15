import express from "express";
import { addContact, getContacts, updateContact, deleteContact, testConnection } from "../controllers/contactController.js";

const router = express.Router();

// Routes
router.get("/test", testConnection); // Test database connection
router.post("/", addContact);
router.get("/", getContacts);
router.put("/:id", updateContact);
router.delete("/:id", deleteContact);

export default router;


