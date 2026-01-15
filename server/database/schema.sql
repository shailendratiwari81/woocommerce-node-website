-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS testdb;
USE testdb;

-- Create contacts table
CREATE TABLE IF NOT EXISTS contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample data (optional - uncomment if you want sample data)
-- INSERT INTO contacts (name, email, message) VALUES
-- ('John Doe', 'john@example.com', 'This is a sample contact message.'),
-- ('Jane Smith', 'jane@example.com', 'Another sample message for testing.');
