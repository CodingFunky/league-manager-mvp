const { Router } = require("express");

const teamRouter = Router();

const teams = [{id: 1, name: "Dragons"}, 
                {id: 2, name: "Unicorns"}, 
                {id: 3, name: "Lobsters"},
                {id: 4, name: "Hammerheads"},
                {id: 5, name: "Sharks"},
                {id: 6, name: "Foxes"}];

teamRouter.get("/", (req, res) => {
  res.render("teams", { teams });
});
teamRouter.get("/:id", (req, res) => {
  const { id } = req.params;
  const team = teams.find(t => t.id === Number(id));
  if (!team) {
    return res.status(404).send("Team not found");
  }
  return res.render("team", { team });
});

module.exports = teamRouter;