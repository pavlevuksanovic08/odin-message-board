
const pool = require("./pool");

async function getAllMessages() {
    const { rows } = await pool.query("SELECT * FROM messages;");
    return rows;
}

async function addMessage(text, author) {
    await pool.query("INSERT INTO messages (text, author) VALUES ($1, $2);", [text, author]);
}

async function searchMessageById(id) {
    const { rows } = await pool.query("SELECT * FROM messages WHERE id = $1;", [id]);
    return rows[0];
}

module.exports = {
    getAllMessages,
    addMessage,
    searchMessageById
}