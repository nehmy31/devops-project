const express = require("express");
const { Client } = require("pg");

const app = express();
const PORT = 3000;

const client = new Client({
  host: "db",
  user: "postgres",
  password: "postgres",
  database: "devops_db",
  port: 5432,
});

app.get("/", async (req, res) => {
  const result = await client.query("SELECT NOW()");
  res.send(`DB Time: ${result.rows[0].now}`);
});

// Connect FIRST, then start server
client.connect()
  .then(() => {
    console.log("Connected to DB");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error("DB connection failed:", err);
    process.exit(1);  // Don't start server if DB fails
  });
