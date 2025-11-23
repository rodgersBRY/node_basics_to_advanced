const express = require("express");

require("dotenv").config();

const app = express();

app.get("/", (_, res) => res.send("hello world"));

const PORT = process.env.PORT || 4000;

app.listen(PORT, (err) => {
  if (err) {
    throw err;
  }

  console.log(`server listening on port ${PORT}`);
});
