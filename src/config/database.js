const mysql2 = require('mysql2/promise')
const { DB_HOST, DB_PORT, DB_USER, DB_NAME, DB_PASS } = process.env;

const db = mysql2.createPool({
  host: DB_HOST,
  port: Number(DB_PORT) || 3306,
  database: DB_NAME,
  user: DB_USER,
  password: DB_PASS,
  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  maxIdle: 2,
  idleTimeout: 30000
})

module.exports = db;