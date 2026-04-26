const { Pool } = require("pg");
require("dotenv").config()

module.exports = new Pool({
  host: "localhost", // or wherever the db is hosted
  user: process.env.DB_USERNAME,
  database: "top_message_app",
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT
});