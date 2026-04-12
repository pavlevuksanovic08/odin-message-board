
const express = require('express');

const router = express.Router();
const controller = require('../controllers/messagesController');

router.get('/new', controller.getForm)

router.post('/new', controller.postMessage)

router.get('/', controller.getMessages);

router.get('/messages/:msgId', controller.getMessageById)

module.exports = router