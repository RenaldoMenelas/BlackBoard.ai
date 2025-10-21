// Update with your config settings.

/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */
 
require('dotenv').config();
// Add logs for other variables
//CREATE USER myuser WITH PASSWORD 'mypassword';
//GRANT ALL PRIVILEGES ON DATABASE mydatabase TO myuser;

 module.exports = {
  development: {
    client: 'postgresql',
    connection: {
      database: process.env.DEV_DB_NAME,  // Your development database name
      user: process.env.DEV_DB_USER  ,      // Your database user
      password: process.env.DEV_DB_PASSWORD, // Your database password
      host:process.env.DEV_DB_HOST,      // Database host, typically 'localhost' for development
      port:process.env.DEV_DB_PORT              // Database port, PostgreSQL's default is 5432
    },
    pool: {
      min: 2,
      max: 10
    },
    migrations: {
      directory: './db/migrations'
     },
     seeds: {
      directory: './db/seeds'
    }
  },

  // Continue with staging and production configurations
};

