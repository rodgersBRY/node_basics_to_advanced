const db = require("../db");
const CustomNotFoundError = require("../errors/error");

const getAuthorById = async (req, res) => {
  const { authorId } = req.params;

  const author = await db.getAuthorById(Number(authorId));

  if (!author) {
    throw new CustomNotFoundError("Author not found");
  }

  res.status(200).send(`Author name: ${author.name}`);
};

module.exports = { getAuthorById };
