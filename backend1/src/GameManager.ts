import WebSocket from "ws";
import { INIT_GAME, MOVE } from "./messages";
import { Game } from "./Game";

//We need a user and a game class as well
export class GameManager {
  //this class will handle the current set of games and manage them
  private games: Game[];
  private pendingUser: WebSocket | null; //you know the waiting logic
  private users: WebSocket[]; //maintain a list of users

  constructor() {
    this.games = [];
    this.pendingUser = null;
    this.users = [];
  }
  addUser(socket: WebSocket) {
    this.users.push(socket);
    this.addHandler(socket);
  }

  removeUser(socket: WebSocket) {
    this.users = this.users.filter((user) => user !== socket);
    //stop the game here as the user left have reconnect logic here
  }

  private addHandler(socket: WebSocket) {
    // Your socket.on("message", …) handler is waiting for the first real message from that client (like “I want to start a game”).
    socket.on("message", (data) => {
      const message = JSON.parse(data.toString());
      if (message.type === INIT_GAME) {
        if (this.pendingUser) {
          //start a game
          const game = new Game(this.pendingUser, socket);
          this.games.push(game);
          this.pendingUser = null;
        } else {
          this.pendingUser = socket;
        }
      }
      if(message.type === MOVE){
        const game = this.games.find(game => game.player1 === socket || game.player2 === socket)
        if(game){
          game.makeMove(socket, message.move)
        }

      }
    });
  }
}
