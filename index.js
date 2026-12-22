const express = require("express");
const app = express();

app.get("/", (req, res) => res.send("Hello, world!"));

app.get("/teams", (req, res) => res.json([{ name: "Team A" }, { name: "Team B" }]));

const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
  // This is important!
  // Without this, any startup errors will silently fail
  // instead of giving you a helpful error message.
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});
