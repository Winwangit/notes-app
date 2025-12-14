const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./notely.db");

db.serialize(() => {
  // Users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      firstName TEXT,
      lastName TEXT,
      email TEXT UNIQUE,
      username TEXT UNIQUE,
      password TEXT,
      avatar TEXT
    )
  `);

  // Notes table
  db.run(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER,
      title TEXT,
      synopsis TEXT,
      content TEXT,
      isDeleted INTEGER DEFAULT 0,
      dateCreated TEXT,
      lastUpdated TEXT
    )
  `);
});

module.exports = db;
