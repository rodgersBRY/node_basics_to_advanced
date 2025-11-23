const { Router } = require("express");

const router = Router();

router.get("/");

router.get("/:bookId");

module.exports = router;
