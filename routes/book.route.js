const { Router } = require("express");

const router = Router();

router.get("/", (_, res) => res.send("get all books"));

router.get("/:bookId", (req, res) => {
    const bookId = req.params.bookId;
    
  res.send(bookId);
});

module.exports = router;
