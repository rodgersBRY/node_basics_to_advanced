const express = require("express");

require("dotenv").config();

const { addMessage, getMessages } = require("./db");
const { body, validationResult } = require("express-validator");

const app = express();

app.get("/", async (req, res) => {
  const messages = getMessages();

  res.status(200).send(messages);
});

app.use("/new", (req, res) => {
  const { name, message } = req.body;

  addMessage({ name, message, added: new Date() });

  res.status(201).send(`Author ${name} created`);
});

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
