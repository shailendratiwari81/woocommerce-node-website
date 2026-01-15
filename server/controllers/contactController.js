import * as Contact from "../models/contactModel.js";
import db from "../config/db.js";

// Test database connection
export const testConnection = (req, res) => {
  db.query("SELECT 1 as test", (err, results) => {
    if (err) {
      console.error("Database connection test failed:", err);
      return res.status(500).json({ 
        success: false,
        error: "Database connection failed",
        details: {
          code: err.code,
          message: err.message,
          sqlMessage: err.sqlMessage
        }
      });
    }
    
    // Check if contacts table exists
    db.query("SHOW TABLES LIKE 'contacts'", (err, tables) => {
      if (err) {
        return res.status(500).json({ 
          success: false,
          error: "Error checking tables",
          details: err.message
        });
      }
      
      if (tables.length === 0) {
        return res.json({ 
          success: true,
          connected: true,
          tableExists: false,
          message: "Database connected but 'contacts' table does not exist. Run: npm run setup-db"
        });
      }
      
      res.json({ 
        success: true,
        connected: true,
        tableExists: true,
        message: "Database connection successful and contacts table exists"
      });
    });
  });
};

export const addContact = (req, res) => {
  const { name, email, message } = req.body;
  
  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  Contact.createContact(name, email, message, (err, result) => {
    if (err) {
      console.error("Error saving contact:", err);
      console.error("Error code:", err.code);
      console.error("Error message:", err.message);
      console.error("Error sqlMessage:", err.sqlMessage);
      
      // Check if it's a table doesn't exist error
      if (err.code === 'ER_NO_SUCH_TABLE') {
        return res.status(500).json({ 
          error: "Database table not found. Please run: npm run setup-db",
          details: err.message
        });
      }
      
      // Check if it's a connection error
      if (err.code === 'ECONNREFUSED' || err.code === 'PROTOCOL_CONNECTION_LOST') {
        return res.status(500).json({ 
          error: "Database connection failed. Please check your database configuration.",
          details: err.message
        });
      }
      
      // Check if database doesn't exist
      if (err.code === 'ER_BAD_DB_ERROR') {
        return res.status(500).json({ 
          error: "Database not found. Please create the database first.",
          details: err.message
        });
      }
      
      return res.status(500).json({ 
        error: "Failed to save contact. Please try again.",
        details: err.message || "Unknown database error"
      });
    }
    
    console.log("Contact saved successfully with ID:", result.insertId);
    res.status(201).json({ 
      message: "Contact saved successfully",
      id: result.insertId 
    });
  });
};

export const getContacts = (req, res) => {
  Contact.getContacts((err, contacts) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(contacts);
  });
};

export const updateContact = (req, res) => {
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

export const deleteContact = (req, res) => {
  const id = req.params.id;
  Contact.deleteContact(id, (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ message: "Contact deleted successfully" });
  });
};
