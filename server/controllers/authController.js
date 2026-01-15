import bcrypt from "bcryptjs";
import { generateToken } from "../helpers/jwt.js";
import db from "../config/db.js";

// Dummy user
const userDB = {
  id: 1,
  email: "test@example.com",
  password:
    "123456" // password: 123456
};

export const login = async (req, res) => {
  

const { email, password } = req.body;
// console.log(password );
// console.log(userDB);

// const sql = "SELECT * FROM contacts WHERE email = ?";
// const [userDB] =   db.query(sql, [email]);

//   if (!userDB) {
//     return res.status(400).json({ message: "User not found" });
//   }

  if (email !== userDB.email) {
    return res.status(400).json({ message: "Invalid email" });
  }

  // const isMatch = await bcrypt.compare(password, userDB.password);

  if (password !== userDB.password) {
    return res.status(400).json({ message: "Invalid password" });
  }


  // if (!isMatch) {
  //   return res.status(400).json({ message: "Invalid password" });
  // }

  const token = generateToken(userDB);

  res.json({
    message: "Login successful",
    token
  });
};
