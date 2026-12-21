const { db } = require("../config/helper");
const bcrypt = require('bcrypt');
const AppError = require("../utils/AppError");
const { search } = require("../routes/bookingRoute");

async function getAllUser({limit, offset, search}) {
    // req for search
    let condition = ``;
    const params = [];
    // Search by user_name, email, or phone_number
    if (search) {
      condition = `WHERE (user_name LIKE ? OR email LIKE ? OR phone_number LIKE ?)`;
      const keyword = `%${search.replace(/[\\%_]/g, "\\$&")}%`;
      params.push(keyword, keyword, keyword);
    }
    // get user for current page
    const [rows] = await db.query(
      `SELECT user_id, user_name, phone_number, email, role 
       FROM users 
       ${condition}
       ORDER BY user_id DESC
       LIMIT ? OFFSET ?
      `, [...params, limit, offset]
    );
    const [countRows] = await db.execute(`SELECT COUNT(*) AS total FROM users ${condition}`, params);
    const total = Number(countRows[0].total);
  return { rows, total};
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
// update user by admin only
async function updateUserById(userId, {userName, email, phoneNumber, role}) {
  try {
    const [rows] = await db.execute(
      `UPDATE users SET 
        user_name = ?,
        phone_number = ?,
        email = ?,
        role = ?
       WHERE user_id = ?
      `, [userName, phoneNumber, email, role, userId]
    );
    return rows.affectedRows > 0;
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      throw new AppError("Email or phone number already exists", 409);
    }
    throw error;
  }
}
// delete user by admin only
async function deleteUserById(userId) {
  try {
    // delete user
    const [row] = await db.execute(
      `DELETE FROM users WHERE user_id = ?`, [userId]
    );
    if (row.affectedRows === 0) throw new AppError("User not found", 404);
    return row.affectedRows > 0;
  } catch (error) {
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      throw new AppError("Cannot delete this user because the user has existing booking", 409);
    }
    throw error;
  }
}
module.exports = {
    getAllUser,
    getUsersById,
    createUser,
    updateUserById,
    deleteUserById,
};