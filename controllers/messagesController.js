const { randomUUID} = require('crypto');
const db = require("../db/queries");
const { body, validationResult } = require("express-validator");
const { error } = require('console');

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

const validateMessage = [
    body("text").trim()
    .isLength({min: 1}).withMessage("Message must have at least one character.")
    .isLength({max: 150}).withMessage("Message must have less than 150 characters."),
    body("user").trim()
    .isAlphanumeric().withMessage("Username characters must be [a-Z][0-9].")
    .isLength({min: 1}).withMessage("Username must have at least one character.")
    .isLength({max: 30}).withMessage("Username must have less than 30 characters."),
]

postMessage = [
    validateMessage,
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("new", {errors: errors.array()});
        }
        const message = req.body;
        await db.addMessage(message.text, message.user)
        res.redirect('/')
    }
]

async function getMessageById(req, res) {
    const message = await db.searchMessageById(req.params.msgId);
    if(!message) throw new Error("Message not found");
    res.render('message', { msg: message});
}

module.exports = {getMessages, getForm, postMessage, getMessageById}