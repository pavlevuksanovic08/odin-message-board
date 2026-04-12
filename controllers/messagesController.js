const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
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
    messages.push({text: message.text, user: message.user, added: new Date()})
    res.redirect('/')
}

module.exports = {getMessages, getForm, postMessage}