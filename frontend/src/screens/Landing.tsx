import { useNavigate } from "react-router-dom";
import "../App.css";
import ChessBoard from "../assets/chessss.jpg";
const Landing = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 flex flex-col items-center justify-center">
      <header className="w-full flex items-center px-8 py-6 bg-black/90 shadow-md">
        <div className="flex items-center gap-2">
          <img
            src={ChessBoard}
            alt="Chess Logo"
            className="h-12 w-12 rounded-full object-cover border-2 border-green-500"
          />
          <span className="text-2xl font-bold text-white tracking-wide">
            chess<span className="text-green-500">.com</span>
          </span>
        </div>
      </header>
      <main className="flex flex-col md:flex-row items-center justify-center flex-1 w-full px-8 py-12 gap-12">
        <div className="flex-1 flex flex-col items-start max-w-xl">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Play Chess Online
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            The best place to play chess online. Challenge yourself and start a
            new game now!
          </p>
          <button
            className="bg-green-500 text-black px-10 py-4 rounded-lg font-bold text-2xl shadow hover:bg-green-400 transition"
            onClick={() => navigate("/game")}
          >
            Start Game
          </button>
        </div>
        <div className="flex-1 flex justify-center items-center">
          <img
            src={ChessBoard}
            alt="Chess Board"
            className="rounded-2xl shadow-2xl object-cover h-[400px] w-[800px] border-4 border-green-500"
          />
        </div>
      </main>
      <footer className="w-full text-center py-6 text-gray-500 bg-black/80 mt-8 text-sm">
        &copy; {new Date().getFullYear()} chess.com &mdash; Not affiliated with
        Chess.com
      </footer>
    </div>
  );
};

export default Landing;
