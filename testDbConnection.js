// Require dotenv to load the environment variables
require('dotenv').config();

// Set up Knex configuration
const knex = require('knex')({
  client: 'postgresql',
  connection: {
    host: process.env.DB_HOST,      // Environment variable for DB host
    user: process.env.DB_USER,      // Environment variable for DB user
    password: process.env.DB_PASSWORD, // Environment variable for DB password
    database: process.env.DB_NAME,  // Environment variable for DB name
    port: process.env.DB_PORT       // Environment variable for DB port (usually 5432 for PostgreSQL)
  }
});

// Test query to check the database connection
knex.raw('SELECT NOW() as current_time') // Queries the current time to test the connection
  .then(result => {
    console.log('Database connection successful. Current time from DB:', result.rows[0].current_time);
    process.exit(0); // Exit successfully
  })
  .catch(err => {
    console.error('Failed to connect to the database:', err);
    process.exit(1); // Exit with error
  })
  .finally(() => {
    knex.destroy(); // Destroy the Knex connection pool
  });
