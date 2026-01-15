import db from "../config/db.js";

export const createContact = (name, email, message, callback) => {
  const sql = "INSERT INTO contacts (name, email, message, created_at) VALUES (?, ?, ?, NOW())";
  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return callback(err, null);
    }
    callback(null, result);
  });
};

export const getContacts = (callback) => {
  const sql = "SELECT * FROM contacts ORDER BY created_at DESC";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return callback(err, null);
    }
    callback(null, results);
  });
};

export const deleteContact = (id, callback) => {
  const sql = "DELETE FROM contacts WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return callback(err, null);
    }
    callback(null, result);
  });
};

export const updateContact = (id, name, email, message, callback) => {
  const sql = "UPDATE contacts SET name = ?, email = ?, message = ?, updated_at = NOW() WHERE id = ?";
  db.query(sql, [name, email, message, id], (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return callback(err, null);
    }
    callback(null, result);
  });
};
