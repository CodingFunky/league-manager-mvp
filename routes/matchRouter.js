const { Router } = require("express");

const matchRouter = Router();

matchRouter.get("/", (req, res) => {
  res.send("List of matches");
});
matchRouter.get("/:id", (req, res) => {
  const { id } = req.params;
  res.send(`Details of match with ID ${id}`);
});
module.exports = matchRouter;