const express = require("express");
const app = express();
app.set("view engine", "ejs");
const leagueRouter = require("./routes/leagueRouter");
const matchRouter = require("./routes/matchRouter");
const teamRouter = require("./routes/teamRouter");

app.get("/", (req, res) => res.send("Hello, world!"));
app.get("/sign-up", (req, res) => res.send("Sign up page"));
app.post("/sign-up", (req, res) => res.send("Sign up form submitted"));
app.get("/log-in", (req, res) => res.send("Login page"));
app.post("/log-in", (req, res) => res.send("Login form submitted"));
app.post("/log-out", (req, res) => res.send("Logout form submitted"));
app.use("/leagues", leagueRouter);
app.use("/matches", matchRouter);
app.use("/teams", teamRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => { 
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});
