const express = require("express");

require("dotenv").config();

const authorRoutes = require("./routes/author.route");
const bookRoutes = require("./routes/book.route");

const app = express();

app.use("/authors", authorRoutes);
app.use("/book", bookRoutes);
app.get("/", (_, res) => res.send("hello world"));

app.use((err, req, res, next) => {
    console.log(err);
    
  res.status(err.statusCode || 500).send(err.message);
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, (err) => {
  if (err) {
    throw err;
  }

  console.log(`server listening on port ${PORT}`);
});
