const express = require("express");

require("dotenv").config();

const authorRoutes = require("./routes/author.route");
const bookRoutes = require("./routes/book.route");

const app = express();

app.use("/authors", authorRoutes);
app.use("/book", bookRoutes);
app.get("/", (_, res) => res.send("hello world"));

const PORT = process.env.PORT || 4000;

app.listen(PORT, (err) => {
  if (err) {
    throw err;
  }

  console.log(`server listening on port ${PORT}`);
});
