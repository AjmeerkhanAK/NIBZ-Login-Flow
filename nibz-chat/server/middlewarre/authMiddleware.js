
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    console.log("========== AUTH DEBUG ==========");
    console.log("Cookies received:", Object.keys(req.cookies || {}));
    console.log("JWT secret available:", !!process.env.JWT_SECRET);

    const token = req.cookies?.nibz_token;

    console.log("Token received:", !!token);

    if (!token) {
      console.log("ERROR: Token missing");

      return res.status(401).json({
        success: false,
        message: "Token missing"
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("JWT decoded:", !!decoded.id);

    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      console.log("ERROR: User not found");

      return res.status(401).json({
        success: false,
        message: "User not found"
      });
    }

    req.user = user;

    console.log("SUCCESS: User authenticated");
    console.log("================================");

    next();

  } catch (error) {
    console.error("AUTH ERROR:", error.name, error.message);

    return res.status(401).json({
      success: false,
      message: error.message
    });
  }
};
