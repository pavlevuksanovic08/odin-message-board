const { Client } = require("pg");
require("dotenv").config()

const SQL = `
    CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        text varchar (150),
        author varchar (30),
        added TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    INSERT INTO messages (text, author)
    VALUES ('Hi there!', 'Armando'),
           ('Hello world!', 'Charles')
    
`

async function main() {
    console.log("seeding...")
    const client = new Client({
        connectionString: `postgresql://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@localhost:${process.env.DB_PORT}/top_message_app`
    })

    await client.connect();
    await client.query(SQL);
    await client.end();
    console.log("Done")
}

main()