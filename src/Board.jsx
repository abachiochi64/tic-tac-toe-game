import { useState } from 'react';

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

export function Board() {

  const [turn, setTurn] = useState("X");
  const [board, setBoard] = useState(Array(9).fill(''));

  const handleButton = (index) => {
    if (board[index] || winner) {return}

    const newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);
    setTurn(prev => prev === "X" ? "O" : "X");

  }

  const checkWinner = () => {
    for (const [a, b, c] of winningCombinations) {
      if (
        board[a] &&
        board[a] === board[b] &&
        board[b] === board[c]
      ) {
        return board[a];
      }
    }

    return null;
  };

  const winner = checkWinner();
  const isDraw = !winner && board.every(square => square !== "");

   const reset = () => {
    setBoard(Array(9).fill(''));
    setTurn("X");
   }

  return (
    <div id="container">

      <h1 id="heading">Tic-Tac-Toe</h1>
      <h2 id="next-player">{winner ? `Winner: ${winner}` : isDraw ? "Draw" : `Next Player: ${turn}` }</h2>
    
      <div id="playing-board">

        {board.map((square, index) => (
          <button 
          className="square"
          key={index}
          onClick={() => handleButton(index)}>{square}</button>
        ))}

      </div>

      <button className="reset" id="reset" onClick={reset}>Reset</button>

    </div>
  )
}