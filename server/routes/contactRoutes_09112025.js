// routes/contactRoutes.js
const express = require("express");
const { addContact, getContacts, updateContact, deleteContact } = require("../controllers/contactController");

const router = express.Router();

// Routes
router.post("/", addContact);
router.get("/", getContacts);
router.put("/:id", updateContact);  
// router.put("/", updateContact);
router.delete("/:id", deleteContact);

module.exports = router;


