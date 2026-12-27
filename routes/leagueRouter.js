const { Router } = require("express");

const leagueRouter = Router();

leagueRouter.get("/", (req, res) => {
  res.send("List of leagues");
});
leagueRouter.get("/new", (req, res) => {
  res.send("Create a new league page");
});
leagueRouter.post("/new", (req, res) => {
  res.send("Create a new league");
});
leagueRouter.get("/:leagueId", (req, res) => {
    const { leagueId } = req.params;
    res.send(`Details of league with ID ${leagueId}`);
});
module.exports = leagueRouter;