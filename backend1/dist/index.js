"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws");
const GameManager_1 = require("./GameManager");
const wss = new ws_1.WebSocketServer({ port: 8080 });
const gameManager = new GameManager_1.GameManager();
// That means this single object will be responsible for:
// Tracking all connected players (since you call addUser(ws) on every new connection).
// Coordinating the logic of games those players are in.
// Deciding how games are started, ended, or grouped.
// So, as written, you don’t actually create a new GameManager per game — you have one global manager that could internally spin up multiple “game instances” (e.g., objects like Game, Match, etc.).
wss.on("connection", function connection(ws) {
    gameManager.addUser(ws);
    ws.on("close", () => gameManager.removeUser(ws));
});
