import jwt from "jsonwebtoken";

export function generateToken(user) {
  return jwt.sign(
    { id: user._id, role: user.role, username: user.username, type: "staff" },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

export function generateCustomerToken(customer) {
  return jwt.sign(
    { id: customer._id, username: customer.username, type: "customer" },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

export default generateToken;