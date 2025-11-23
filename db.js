const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

const getMessages = () => messages;

const addMessage = (message) => messages.push(message);

module.exports = { getMessages, addMessage };
