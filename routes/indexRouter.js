
const express = require('express');

const router = express.Router();
const controller = require('../controllers/messagesController');

router.get('/new', controller.getForm)

router.post('/new', controller.postMessage)

router.get('/', controller.getMessages);


module.exports = router;