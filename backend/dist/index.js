"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
exports.io = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const http_1 = require("http");
const socket_io_1 = require("socket.io");
dotenv_1.default.config();
const PORT = process.env.PORT;
const WS_PORT = process.env.WS_PORT;
const CORS_ORIGIN = process.env.CORS_ORIGIN;
const app = (0, express_1.default)();
const server = (0, http_1.createServer)(app);
const io = new socket_io_1.Server(server, {
    cors: {
        origin: CORS_ORIGIN,
        credentials: true,
    }
});
exports.io = io;
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.use((0, cors_1.default)({
    origin: CORS_ORIGIN,
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
}));
const authRouter_1 = __importDefault(require("./router/authRouter"));
const projectRouter_1 = __importDefault(require("./router/projectRouter"));
const kanbanRouter_1 = __importDefault(require("./router/kanbanRouter"));
const pageRouter_1 = __importDefault(require("./router/pageRouter"));
app.use("/api/v1/auth", authRouter_1.default);
app.use("/api/v1/projects", projectRouter_1.default);
app.use("/api/v1/kanban", kanbanRouter_1.default);
app.use("/api/v1/pages", pageRouter_1.default);
const socketHandler_1 = require("./websocket/socketHandler");
const socket_1 = require("./helpers/socket");
(0, socket_1.setIO)(io);
(0, socketHandler_1.handleSocketConnection)(io);
server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
const ws_1 = require("ws");
//@ts-ignore
const utils_1 = require("y-websocket/bin/utils");
const Y = __importStar(require("yjs"));
const wss = new ws_1.WebSocketServer({ port: Number(WS_PORT) });
wss.on('connection', function connection(conn, req) {
    return __awaiter(this, void 0, void 0, function* () {
        const url = req.url || "";
        const room = parseInt(url.slice(1)) || 1;
        const response = yield db_1.default.pageVersion.findFirst({
            where: { id: room }
        });
        if (!response || !response.uniqueString) {
            return;
        }
        (0, utils_1.setupWSConnection)(conn, req, {
            docName: response.uniqueString,
            gc: true,
        });
        conn.on('error', console.error);
        conn.send('something');
    });
});
const bullmq_1 = require("bullmq");
const ioredis_1 = __importDefault(require("ioredis"));
const db_1 = __importDefault(require("./helpers/db"));
const connection = new ioredis_1.default(process.env.REDIS_URL || "redis://127.0.0.1:6379", {
    maxRetriesPerRequest: null,
    enableReadyCheck: false,
});
const saveQueue = new bullmq_1.Queue("saveDocsUpdate", { connection });
const saveAnathore = new bullmq_1.Queue("saveDocs", { connection });
setInterval(() => {
    if (utils_1.docs && utils_1.docs.size > 0) {
        utils_1.docs.forEach((doc, docName) => __awaiter(void 0, void 0, void 0, function* () {
            const pageVersion = yield db_1.default.pageVersion.findFirst({
                where: { uniqueString: docName }
            });
            if (pageVersion) {
                // const jsonStateUpdate=Y.encdoe
                let stateUpdate;
                if (pageVersion.content) {
                    stateUpdate = Y.encodeStateAsUpdate(doc, pageVersion.content);
                }
                else {
                    stateUpdate = Y.encodeStateAsUpdate(doc);
                }
                // const  changes=Y.encodeStateAsUpdate()
                if (stateUpdate.length > 2) {
                    yield saveQueue.add("saveDocsUpdate", {
                        key: pageVersion.id,
                        content: stateUpdate,
                        pageVersionCount: pageVersion.count
                    });
                    console.log(pageVersion.count);
                    console.log("dadfasfdasfeafaef");
                    // console.log(`Added save job for room ${pageVersion.id}, size: ${stateUpdate.length} bytes`);
                }
            }
        }));
    }
}, 3000);
setInterval(() => {
    if (utils_1.docs && utils_1.docs.size > 0) {
        utils_1.docs.forEach((doc, docName) => __awaiter(void 0, void 0, void 0, function* () {
            const pageVersion = yield db_1.default.pageVersion.findFirst({
                where: { uniqueString: docName },
                select: { content: true, id: true }
            });
            console.log("something");
            console.log(pageVersion);
            console.log(pageVersion === null || pageVersion === void 0 ? void 0 : pageVersion.content);
            if (!pageVersion) {
                return;
            }
            console.log("something or another");
            if (pageVersion) {
                const stateUpdate = Y.encodeStateAsUpdate(doc);
                if (stateUpdate.length > 2) {
                    yield saveAnathore.add("saveDocs", {
                        content: stateUpdate,
                        pageVersionId: pageVersion.id
                    });
                    console.log("savvvvvvvvv");
                    console.log(`Added save job for room ${pageVersion.id}, size: ${stateUpdate.length} bytes`);
                }
            }
        }));
    }
}, 10000);
