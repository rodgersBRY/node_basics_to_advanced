const authors = [
  { id: 1, name: "Brian" },
  { id: 2, name: "Debbie" },
];

const getAuthorById = (authorId) => {
  return authors.find((author) => author.id == authorId);
};

module.exports = { getAuthorById };
