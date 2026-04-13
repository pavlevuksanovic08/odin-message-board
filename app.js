const express = require('express')
const path = require('path')
const indexRouter = require('./routes/indexRouter')
const app = express()

require('dotenv').config()

app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.use('/', indexRouter)

app.use((req, res) => {
    res.status(404).send("Page not found")
})

app.use((err, req, res, next) => {
    res.status(500).send(err.message)
})

app.listen(process.env.PORT || 3000)