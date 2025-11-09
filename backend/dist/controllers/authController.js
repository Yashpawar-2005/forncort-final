"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logout = exports.login = exports.signup = void 0;
const db_1 = __importDefault(require("../helpers/db"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const JWT_SECRET = process.env.JWT_SECRET;
const signup = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        if (!JWT_SECRET) {
            console.log(JWT_SECRET);
            throw new Error("JWT_SECRET is not defined");
        }
        const { username, email, password } = req.body;
        const existingUser = yield db_1.default.user.findFirst({
            where: { OR: [{ email }, { username }] }
        });
        if (existingUser)
            return res.status(400).json({ message: "User already exists" });
        const hashedPassword = yield bcrypt_1.default.hash(password, 10);
        const newUser = yield db_1.default.user.create({
            data: {
                username,
                email,
                password: hashedPassword
            }
        });
        const token = jsonwebtoken_1.default.sign({ id: newUser.id }, JWT_SECRET, { expiresIn: "1d" });
        res.status(201).json({
            message: "User created",
            user: { id: newUser.id, username: newUser.username, email: newUser.email },
            token
        });
    }
    catch (error) {
        console.error("Signup Error:", error);
        res.status(500).json({ message: error.message || "Internal Server Error" });
    }
});
exports.signup = signup;
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        if (!JWT_SECRET)
            throw new Error("JWT_SECRET is not defined");
        const { username, password } = req.body;
        const user = yield db_1.default.user.findUnique({ where: { username } });
        if (!user)
            return res.status(401).json({ message: "Invalid username or password" });
        const valid = yield bcrypt_1.default.compare(password, user.password);
        if (!valid)
            return res.status(400).json({ message: "Invalid username or password" });
        const token = jsonwebtoken_1.default.sign({ id: user.id }, JWT_SECRET, { expiresIn: "1d" });
        res.status(200).json({
            message: "Logged in",
            user: { id: user.id, username: user.username, email: user.email },
            token
        });
    }
    catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ message: error.message || "Internal Server Error" });
    }
});
exports.login = login;
const logout = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // With token-based auth, logout is primarily handled client-side
        // This endpoint can be used for any server-side cleanup if needed
        res.status(200).json({ message: "Logged out successfully" });
    }
    catch (error) {
        console.error("Logout Error:", error);
        res.status(500).json({ message: error.message || "Internal Server Error" });
    }
});
exports.logout = logout;
