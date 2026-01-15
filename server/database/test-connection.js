import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

async function testConnection() {
  let connection;
  
  try {
    console.log("Testing database connection...");
    console.log("Host:", process.env.DB_HOST || "localhost");
    console.log("User:", process.env.DB_USER || "root");
    console.log("Database:", process.env.DB_NAME || "testdb");
    
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASS || "",
      database: process.env.DB_NAME || "testdb"
    });

    console.log("✅ Database connection successful!");

    // Check if contacts table exists
    const [tables] = await connection.query("SHOW TABLES LIKE 'contacts'");
    
    if (tables.length === 0) {
      console.log("❌ 'contacts' table does not exist!");
      console.log("💡 Run: npm run setup-db");
      return;
    }

    console.log("✅ 'contacts' table exists!");

    // Check table structure
    const [columns] = await connection.query("DESCRIBE contacts");
    console.log("\n📋 Table structure:");
    console.table(columns);

    // Count existing records
    const [count] = await connection.query("SELECT COUNT(*) as count FROM contacts");
    console.log(`\n📊 Total contacts: ${count[0].count}`);

    // Show recent contacts
    const [contacts] = await connection.query(
      "SELECT id, name, email, created_at FROM contacts ORDER BY created_at DESC LIMIT 5"
    );
    
    if (contacts.length > 0) {
      console.log("\n📝 Recent contacts:");
      console.table(contacts);
    }

    console.log("\n✅ All checks passed! Database is ready.");

  } catch (error) {
    console.error("\n❌ Database connection failed!");
    console.error("Error code:", error.code);
    console.error("Error message:", error.message);
    
    if (error.code === 'ER_BAD_DB_ERROR') {
      console.error("\n💡 Database does not exist. Run: npm run setup-db");
    } else if (error.code === 'ECONNREFUSED') {
      console.error("\n💡 Cannot connect to MySQL server. Make sure MySQL is running.");
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error("\n💡 Access denied. Check your database credentials in .env file.");
    }
  } finally {
    if (connection) {
      await connection.end();
      console.log("\n✅ Connection closed");
    }
  }
}

testConnection();
