const db = require("../config/db");

exports.createContact = (name, email, message, callback) => {
  const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";
  db.query(sql, [name, email, message], callback);
};

exports.getContacts = (callback) => {
  const sql = "SELECT * FROM contacts";
  db.query(sql, callback);
};

exports.deleteContact = (id, callback) => {
  const sql = "DELETE FROM contacts WHERE id = ?";
  db.query(sql, [id], callback);
};

exports.updateContact = (id, name, email, message, callback) => {
  const sql = "UPDATE contacts SET name = ?, email = ?, message = ? WHERE id = ?";
  db.query(sql, [name, email, message, id], callback);
};