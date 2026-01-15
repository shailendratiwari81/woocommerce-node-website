# Database Setup Instructions

## Prerequisites
- MySQL or MariaDB installed
- Node.js and npm installed

## Setup Steps

1. **Create a `.env` file** in the server directory with your database credentials:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASS=your_password
   DB_NAME=testdb
   PORT=5000
   ```
   
   **Note:** If you don't have a password, leave `DB_PASS=` empty.

2. **Create the database and table** using one of these methods:
   
   **Option 1: Using Node.js setup script (Recommended)**
   ```bash
   cd server
   npm run setup-db
   ```
   
   **Option 2: Using MySQL Command Line**
   ```bash
   mysql -u root -p < server/database/schema.sql
   ```
   
   **Option 3: Using MySQL Workbench or phpMyAdmin**
   - Open MySQL Workbench or phpMyAdmin
   - Connect to your MySQL server
   - Open and execute the `server/database/schema.sql` file

3. **Verify the table was created:**
   ```sql
   USE testdb;
   SHOW TABLES;
   DESCRIBE contacts;
   ```

## Table Structure

The `contacts` table has the following structure:
- `id` - Primary key (auto-increment)
- `name` - Contact name (VARCHAR 255)
- `email` - Contact email (VARCHAR 255)
- `message` - Contact message (TEXT)
- `created_at` - Timestamp when record was created
- `updated_at` - Timestamp when record was last updated

## Testing

After setup, you can test the API:
- POST to `http://localhost:5000/api/contacts` with JSON body:
  ```json
  {
    "name": "Test User",
    "email": "test@example.com",
    "message": "This is a test message"
  }
  ```
