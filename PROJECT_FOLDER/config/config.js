require('dotenv').config();

module.exports = {
  development: {
    username: "postgres",
    password: "postgres",
    database: "employee_db",
    host: "db", // 🔥 ini penting
    dialect: "postgres"
  }
};