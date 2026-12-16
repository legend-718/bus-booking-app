const { db } = require("../config/helper");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");
const AppError = require("../utils/AppError");

const JWT_SECRET = process.env.JWT_SECRET;

async function registerUser({ userName, email, phoneNumber, password }) {
  // Default role
  const role = "user";
  const newUser = await userModel.createUser({
    userName,
    email,
    phoneNumber,
    password,
    role: role,
  });
  return newUser;
}
async function login({ email, password }) {
  // find user by email
  const [users] = await db.execute(
    `SELECT * FROM users WHERE email = ? LIMIT 1`,
    [email],
  );
  if (users.length === 0) {
    throw new AppError("Invalid email or password", 401);
  }
  const user = users[0];

  // compare password
  const isPassword = await bcrypt.compare(password, user.password);
  if (!isPassword) {
    throw new AppError("Invalid email or password", 401);
  }

  // generate JWT token
  const payload = {
    userId: user.user_id,
    role: user.role,
  };
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" });

  return {
    role: user.role,
    token,
  }
}
// Get profile by user_id from authenticateToken
async function getProfile(userId) {
  const [user] = await db.execute(
    `SELECT user_id, user_name, phone_number, email, role 
     FROM users
     WHERE user_id = ?
    `, [userId]
  );
  if (user.length === 0) {
    throw new AppError("User not found", 404);
  }
  return user[0];
}
// Update Profile by owr profile
async function updateProfile(userId, {user_name, phone_number, email}) {
  try {
    const [rows] = await db.execute(
      `UPDATE users 
       SET user_name = ?,
       phone_number = ?,
       email = ?
       WHERE user_id = ?
      `, [user_name, phone_number, email, userId]
    );
    return rows.affectedRows > 0;
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      throw new AppError("Email or phone number already exists", 409);
    }
    throw error;
  }
}
module.exports = {
  registerUser,
  login,
  getProfile,
  updateProfile,
};
