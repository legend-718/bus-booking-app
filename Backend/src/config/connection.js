const mysql = require("mysql2/promise");
const { config } = require("./database");

const pool = mysql.createPool({
    host: config.db.HOST,
    user: config.db.USER,
    password: config.db.PASSWORD,
    database: config.db.DATABASE,
    port: config.db.PORT,

    allowPublicKeyRetrieval: true,
});

async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log("Database connection successfully!");
        connection.release();
    } catch (error) {
        console.log("Database connection failed", error.message);
    }
}

testConnection();
module.exports = pool;