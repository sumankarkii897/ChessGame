import React, { useState, useEffect } from "react";
import Board from "./components/Board";
import { getValidMoves } from "./logic/chessLogic";
import { bestAIMove } from "./logic/minimax";
import { isCheckmate } from "./logic/check";

const init = [
  ["rook","knight","bishop","queen","king","bishop","knight","rook"]
    .map(t => ({ type: t, color: "black" })),
  Array(8).fill(null).map(() => ({ type: "pawn", color: "black" })),
  ...Array(4).fill(null).map(() => Array(8).fill(null)),
  Array(8).fill(null).map(() => ({ type: "pawn", color: "white" })),
  ["rook","knight","bishop","queen","king","bishop","knight","rook"]
    .map(t => ({ type: t, color: "white" }))
];

export default function App() {
  const [board, setBoard] = useState(init);
  const [selected, setSelected] = useState(null);
  const [turn, setTurn] = useState("white");
  const [gameOver, setGameOver] = useState(false);

  const playerMove = (r, c) => {
    if (turn !== "white" || gameOver) return;

    if (!selected) {
      if (board[r][c]?.color === "white") setSelected([r, c]);
      return;
    }

    const [sr, sc] = selected;
    const valid = getValidMoves(board, sr, sc)
      .some(([mr, mc]) => mr === r && mc === c);

    if (!valid) {
      setSelected(null);
      return;
    }

    const b = board.map(row => row.slice());
    b[r][c] = b[sr][sc];
    b[sr][sc] = null;

    setBoard(b);
    setSelected(null);
    setTurn("black");

    setTimeout(() => {
      if (gameOver) return;

      const move = bestAIMove(b);
      if (move) {
        const [fr, fc, tr, tc] = move;
        const aiBoard = b.map(row => row.slice());
        aiBoard[tr][tc] = aiBoard[fr][fc];
        aiBoard[fr][fc] = null;

        setBoard(aiBoard);
        setTurn("white");
      }
    }, 500);
  };

  useEffect(() => {
    if (isCheckmate(board, "black")) {
      alert("Checkmate! Human (White) wins");
      setGameOver(true);
    }

    if (isCheckmate(board, "white")) {
      alert("Checkmate! AI (Black) wins");
      setGameOver(true);
    }
  }, [board]);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">
        Player (White) vs AI (Black)
      </h2>

      <p className="mb-2 font-semibold">
        Turn: {turn === "white" ? "Human (White)" : "AI (Black)"}
      </p>

      <Board board={board} onClick={playerMove} />
    </div>
  );
}
