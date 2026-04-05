import ChessBoard from "../components/ChessBoard"

const Game = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 flex justify-center">
      <div className='pt-8 max-w-screen-lg w-full'>
        <div className="grid grid-cols-6 gap-4">
            <div className="col-span-4 bg-red-500 w-full">
                <ChessBoard />
            </div>
            <div className="col-span-2 bg-green-500 w-full">
                <button>Play</button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Game