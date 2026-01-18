import { getValidMoves } from "./chessLogic";

export const isKingInCheck = (board, color) => {
  let kingPos = null;


  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.type === "king" && p.color === color) {
        kingPos = [r, c];
      }
    }
  }

  if (!kingPos) return true; 

  // check attacks
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.color !== color) {
        const moves = getValidMoves(board, r, c);
        if (moves.some(([mr, mc]) => mr === kingPos[0] && mc === kingPos[1])) {
          return true;
        }
      }
    }
  }
  return false;
};

export const isCheckmate = (board, color) => {
  if (!isKingInCheck(board, color)) return false;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.color === color) {
        const moves = getValidMoves(board, r, c);

        for (const [nr, nc] of moves) {
          const copy = board.map(row => row.slice());
          copy[nr][nc] = copy[r][c];
          copy[r][c] = null;

          if (!isKingInCheck(copy, color)) {
            return false;
          }
        }
      }
    }
  }
  return true;
};
