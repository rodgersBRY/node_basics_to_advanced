// routes/authorRouter.js
const { Router } = require("express");
const { getAuthorById } = require("../controllers/author.controller");

const router = Router();

router.get("/", (_, res) => res.send("All authors"));

router.get("/:authorId", getAuthorById);

module.exports = router;
