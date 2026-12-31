
import jwt from "jsonwebtoken";

const generateToken = (userId) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );
};

export default generateToken;
