const { randomUUID} = require('crypto');
const db = require("../db/queries");

function generateID() {
    return randomUUID();
}

async function getMessages(req, res) {
    const messages = await db.getAllMessages();
    res.render('index', {messages: messages});
}

function getForm(req, res) {
    res.render('new');
}

async function postMessage(req, res) {
    const message = req.body;
    await db.addMessage(message.text, message.user)
    res.redirect('/')
}

async function getMessageById(req, res) {
    const message = await db.searchMessageById(req.params.msgId);
    if(!message) throw new Error("Message not found");
    res.render('message', { msg: message});
}

module.exports = {getMessages, getForm, postMessage, getMessageById}