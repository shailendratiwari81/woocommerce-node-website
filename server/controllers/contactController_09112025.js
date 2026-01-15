const Contact = require("../models/contactModel");

exports.addContact = (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }
  Contact.createContact(name, email, message, (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ message: "Contact saved successfully" });
  });
};

exports.getContacts = (req, res) => {
  Contact.getContacts((err, contacts) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(contacts);
  });
};

exports.updateContact = (req, res) => {
  const id = req.params.id;
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }
  Contact.updateContact(id, name, email, message, (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ message: "Contact updated successfully" });
  });
};

exports.deleteContact = (req, res) => {
  const id = req.params.id;
  Contact.deleteContact(id, (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ message: "Contact deleted successfully" });
  });
};