const express = require("express");
const { Pool } = require("pg");

const app = express();
const PORT = process.env.PORT || 3000;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

app.use(express.json());
app.use(express.static("public"));

pool.query(`
  CREATE TABLE IF NOT EXISTS submissions (
    id SERIAL PRIMARY KEY,
    name TEXT,
    age INT,
    email TEXT,
    message TEXT,
    subscribe BOOLEAN,
    created_at TIMESTAMP DEFAULT NOW()
  );
`);

app.post("/submit", async (req, res) => {
  const { name, age, email, message, subscribe } = req.body;

  await pool.query(
    `INSERT INTO submissions (name, age, email, message, subscribe)
     VALUES ($1, $2, $3, $4, $5)`,
    [name, age || null, email, message, subscribe]
  );

  res.json({ message: "Saved!" });
});

app.listen(PORT, () => {
  console.log(`Running on port ${PORT}`);
});
