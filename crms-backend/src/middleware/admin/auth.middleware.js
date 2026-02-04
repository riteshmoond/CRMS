const { StatusCodes } = require("http-status-codes");
const jwt = require("jsonwebtoken");
const { ErrorResponse } = require("../../utils/common");
const { ServerConfig } = require("../../config");

const authenticateToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      ErrorResponse.message = "Authorization token is required";
      return res.status(StatusCodes.UNAUTHORIZED).json(ErrorResponse);
    }

    // Extract token from "Bearer token" format
    const token = authHeader.split(" ")[1] || authHeader;

    if (!token) {
      ErrorResponse.message = "Invalid token format";
      return res.status(StatusCodes.UNAUTHORIZED).json(ErrorResponse);
    }

    try {
      const decoded = jwt.verify(token, ServerConfig.JWT_SECRET);
      req.user = decoded; // Attach user info to request
      next();
    } catch (err) {
      ErrorResponse.message = "Invalid or expired token";
      return res.status(StatusCodes.UNAUTHORIZED).json(ErrorResponse);
    }
  } catch (error) {
    ErrorResponse.message = "Something went wrong";
    ErrorResponse.error = error;
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
  }
};

module.exports = authenticateToken;
