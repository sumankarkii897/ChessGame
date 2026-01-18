import { getValidMoves } from "./chessLogic";
import { evaluateBoard } from "./evaluate";

/* Recursive Minimax function */
export const minimax = (board, depth, isMaximizingPlayer) => {
  if (depth === 0) {
    return evaluateBoard(board);
  }

  let best = isMaximizingPlayer ? -Infinity : Infinity;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];

      // BLACK = maximizing, WHITE = minimizing
      if (
        piece &&
        piece.color === (isMaximizingPlayer ? "black" : "white")
      ) {
        const moves = getValidMoves(board, r, c);

        for (const [nr, nc] of moves) {
          const copyBoard = board.map(row => row.slice());
          copyBoard[nr][nc] = copyBoard[r][c];
          copyBoard[r][c] = null;

          const score = minimax(copyBoard, depth - 1, !isMaximizingPlayer);

          best = isMaximizingPlayer
            ? Math.max(best, score)
            : Math.min(best, score);
        }
      }
    }
  }
  return best;
};

/* Find best AI (BLACK) move */
export const bestAIMove = (board) => {
  let bestScore = -Infinity;
  let bestMove = null;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];

      if (piece && piece.color === "black") {
        const moves = getValidMoves(board, r, c);

        for (const [nr, nc] of moves) {
          const copyBoard = board.map(row => row.slice());
          copyBoard[nr][nc] = copyBoard[r][c];
          copyBoard[r][c] = null;

          // After BLACK move → WHITE turn (minimizer)
          const score = minimax(copyBoard, 1, false);

          if (score > bestScore) {
            bestScore = score;
            bestMove = [r, c, nr, nc];
          }
        }
      }
    }
  }
  return bestMove;
};
