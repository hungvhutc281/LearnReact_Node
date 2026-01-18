import React from 'react';
import './App.css';
import { useState } from 'react';

function Ren({value,onSquareClick}) {
return(
  <button className="square" onClick={onSquareClick}>
    {value}
  </button>
)
}
function useBorad() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  
  function handleClick(i) {
    return function() {
      const nextSquares = squares.slice();
      nextSquares[i] = 'X';
      setSquares(nextSquares);
    }
  }
  return {
    squares,
    handleClick
  }
}


export default function Board() {
  const {squares, handleClick} = useBorad();
  return (
    <>
    <div className="board-row">
      <Ren value={squares[0]} onSquareClick={handleClick(0)} />
      <Ren value={squares[1]} onSquareClick={handleClick(1)} />
      <Ren value={squares[2]} onSquareClick={handleClick(2)} />
    </div>
    <div className="board-row">
      <Ren value={squares[3]} onSquareClick={handleClick(3)} />
      <Ren value={squares[4]} onSquareClick={handleClick(4)} />
      <Ren value={squares[5]} onSquareClick={handleClick(5)} />
    </div>
    <div className="board-row">
      <Ren value={squares[6]} onSquareClick={handleClick(6)} />
      <Ren value={squares[7]} onSquareClick={handleClick(7)} />
      <Ren value={squares[8]} onSquareClick={handleClick(8)} />
    </div>
    </>
  );
}