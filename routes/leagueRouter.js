const { Router } = require("express");

const leagueRouter = Router();
let leagues = [{id: 1, name: "FDL", teams:[{id: 1, name: "Dragons"}, {id: 2, name: "Unicorns"}]}, 
                {id: 2, name: "MLE", teams: []}, 
                {id: 3, name: "RLCS", teams: []}];

leagueRouter.get("/", (req, res) => {
  res.render("leagues", { leagues });
});
leagueRouter.get("/new", (req, res) => {
  res.send("Create a new league page");
});
leagueRouter.post("/new", (req, res) => {
  res.send("Create a new league");
});
leagueRouter.get("/:leagueId", (req, res) => {
    const { leagueId } = req.params;
    const league = leagues.find(l => l.id === Number(leagueId));
    if (!league) {
        return res.status(404).send("League not found");
    }
    return res.send(league.name);
});
module.exports = leagueRouter;