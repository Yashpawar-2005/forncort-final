"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const JWT_SECRET = process.env.JWT_SECRET;
const authenticate = (req, res, next) => {
    try {
        if (!JWT_SECRET)
            throw new Error("JWT_SECRET is not defined");
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: "Not authenticated" });
        }
        const token = authHeader.substring(7); // Remove 'Bearer ' prefix
        if (!token)
            return res.status(401).json({ message: "Not authenticated" });
        const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        req.userId = decoded.id;
        next();
    }
    catch (error) {
        console.error("Authentication Error:", error);
        res.status(401).json({ message: error.message || "Unauthorized" });
    }
};
exports.authenticate = authenticate;
