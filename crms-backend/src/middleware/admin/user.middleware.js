const { StatusCodes } = require("http-status-codes");
const jwt = require("jsonwebtoken");
const { ErrorResponse } = require("../../utils/common");
const { ServerConfig } = require("../../config");

const validateUpdatePassword = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      ErrorResponse.message = "Authorization token is required";
      return res.status(StatusCodes.UNAUTHORIZED).json(ErrorResponse);
    }

    // ✅ "Bearer token" → sirf token nikalo
    const token = authHeader.split(" ")[1];

    if (!token) {
      ErrorResponse.message = "Invalid token format";
      return res.status(StatusCodes.UNAUTHORIZED).json(ErrorResponse);
    }

    let decoded;
    try {
      decoded = jwt.verify(token, ServerConfig.JWT_SECRET);
      req.user = decoded; // ✅ user info attach
    } catch (err) {
      ErrorResponse.message = "Invalid or expired token";
      return res.status(StatusCodes.UNAUTHORIZED).json(ErrorResponse);
    }

    // 🔐 Password validation
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      ErrorResponse.message = "Old password and new password are required";
      return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if (newPassword.length < 6) {
      ErrorResponse.message = "New password must be at least 6 characters long";
      return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if (oldPassword === newPassword) {
      ErrorResponse.message = "New password must be different from old password";
      return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    next(); // ✅ sab sahi
  } catch (error) {
    ErrorResponse.message = "Something went wrong";
    ErrorResponse.error = error;
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
  }
};

module.exports = validateUpdatePassword;