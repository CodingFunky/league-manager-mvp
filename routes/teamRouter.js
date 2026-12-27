const { Router } = require("express");

const teamRouter = Router();

teamRouter.get("/", (req, res) => {
  res.send("List of teams");
});
teamRouter.get("/:id", (req, res) => {
  const { id } = req.params;
  res.send(`Details of team with ID ${id}`);
});

module.exports = teamRouter;