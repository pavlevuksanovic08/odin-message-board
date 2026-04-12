const { randomUUID} = require('crypto');

function generateID() {
    return randomUUID();
}

const messages = [
  {
    id: generateID(),
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    id: generateID(),
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

function getMessages(req, res) {
    res.render('index', {messages: messages});
}

function getForm(req, res) {
    res.render('new');
}

function postMessage(req, res) {
    const message = req.body;
    messages.push({id: generateID(), text: message.text, user: message.user, added: new Date()})
    res.redirect('/')
}

function getMessageById(req, res) {
    const message = messages.find(m => m.id == req.params.msgId)
    if(!message) throw new Error("Message not found");
    res.render('message', { msg: message});
}

module.exports = {getMessages, getForm, postMessage, getMessageById}