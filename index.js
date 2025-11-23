const http = require("http");
const express = require("express");
const path = require("path");

require("dotenv").config();

const app = express();

const aboutPage = path.join(__dirname, "public", "about.html");
const homePage = path.join(__dirname, "public", "index.html");
const contactPage = path.join(__dirname, "public", "contact.html");
const notFoundPage = path.join(__dirname, "public", "404.html");

app.get("/", (_, res) => {
  res.sendFile(homePage);
});

app.get("/about", (_, res) => {
  res.sendFile(aboutPage);
});

app.get("/contact-me", (_, res) => {
  res.sendFile(contactPage);
});

app.use((_, res) => {
  res.sendFile(notFoundPage);
});

const server = http.createServer(app);

server.listen(4000, () => {
  console.log("server listening on port 3000");
});
