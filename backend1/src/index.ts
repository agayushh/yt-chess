import { WebSocketServer } from "ws";
import { GameManager } from "./GameManager";
const wss = new WebSocketServer({ port: 8080 });

const gameManager = new GameManager();
// That means this single object will be responsible for:
// Tracking all connected players (since you call addUser(ws) on every new connection).
// Coordinating the logic of games those players are in.
// Deciding how games are started, ended, or grouped.
// So, as written, you don’t actually create a new GameManager per game — you have one global manager that could internally spin up multiple “game instances” (e.g., objects like Game, Match, etc.).

wss.on("connection", function connection(ws) {
  gameManager.addUser(ws);
  ws.on("close", () => gameManager.removeUser(ws));
});
