const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",
  user: "D4_92619_Pratik",
  password: "root",
  database: "shopping_cart",
});

module.exports = pool;
