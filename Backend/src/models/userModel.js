const { db } = require("../config/helper");
const bcrypt = require('bcrypt');
const AppError = require("../utils/AppError");

async function getAllUser() {
    const [rows] = await db.query(
      `SELECT user_id, user_name, phone_number, email, role 
       FROM users
      `);
    return rows;
}
async function getUsersById(id) {
    const [rows] = await db.query("SELECT * FROM users WHERE user_id = ?", [id]);
    return rows[0] || null;
}
// Create User and hash password
async function createUser({userName, email, phoneNumber = null, password, role = "user"}) {
  try {
    const hashedPassword = await bcrypt.hash(password, 12);
    const [result] = await db.query(
      `INSERT INTO Users 
        (user_name, phone_number, email, password, role)
       VALUES ( ?, ?, ?, ?, ? );
      `, [userName, phoneNumber, email, hashedPassword, role]
    );
    return {
      user_id: result.insertId,
      user_name: userName,
      phone_number: phoneNumber,
      email,
      role,
    };
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      throw new AppError("Email or phone number already exists", 409);
    }
    throw error;
  }
} 
module.exports = {
    getAllUser,
    getUsersById,
    createUser,
};