# Contact Form Database Troubleshooting Guide

## Issue: Contact form data not being saved to database

### Step 1: Check Database Connection

Run the database connection test:
```bash
cd server
npm run test-db
```

This will tell you:
- ✅ If the database connection is working
- ✅ If the `contacts` table exists
- ✅ The table structure
- ✅ How many contacts are already saved

### Step 2: Check Server Logs

When you submit the contact form, check your server console for error messages. Look for:
- Database connection errors
- Table not found errors
- SQL syntax errors

### Step 3: Verify Database Setup

Make sure you have:
1. **Created a `.env` file** in the `server` directory:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASS=your_password
   DB_NAME=testdb
   PORT=5000
   ```

2. **Created the database and table**:
   ```bash
   cd server
   npm run setup-db
   ```

### Step 4: Test the API Endpoint

Test the database connection via API:
```bash
# In your browser or using curl:
http://localhost:5000/api/contacts/test
```

This should return:
```json
{
  "success": true,
  "connected": true,
  "tableExists": true,
  "message": "Database connection successful and contacts table exists"
}
```

### Step 5: Check Browser Console

Open browser DevTools (F12) and check:
1. **Console tab** - Look for any JavaScript errors
2. **Network tab** - Check the POST request to `/api/contacts`
   - Status code (should be 201 for success)
   - Response body (check for error messages)

### Common Issues and Solutions

#### Issue 1: "Database table not found"
**Solution:**
```bash
cd server
npm run setup-db
```

#### Issue 2: "Database connection failed"
**Solutions:**
- Make sure MySQL is running
- Check your `.env` file credentials
- Verify database name exists

#### Issue 3: "Access denied"
**Solution:**
- Check username and password in `.env` file
- Make sure the MySQL user has proper permissions

#### Issue 4: Server not running
**Solution:**
```bash
cd server
npm start
```

#### Issue 5: CORS errors
**Solution:**
- Make sure server is running on port 5000
- Check that frontend URL matches in `server.js` CORS config

### Manual Database Check

You can also manually check the database:

```sql
-- Connect to MySQL
mysql -u root -p

-- Select database
USE testdb;

-- Check if table exists
SHOW TABLES;

-- View table structure
DESCRIBE contacts;

-- View all contacts
SELECT * FROM contacts;

-- Count contacts
SELECT COUNT(*) FROM contacts;
```

### Testing the Form Submission

1. Fill out the contact form on the frontend
2. Submit the form
3. Check:
   - Browser console for errors
   - Server console for database errors
   - Network tab for API response
   - Database directly (see above)

### Getting Help

If issues persist, check:
- Server console logs (most detailed errors)
- Browser console (frontend errors)
- Network tab (API responses)
- Database directly (verify data is being saved)
