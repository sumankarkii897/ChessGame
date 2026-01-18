export const getValidMoves = (board, r, c) => {
  const piece = board[r][c];
  if (!piece) return [];

  const moves = [];
  const dir = piece.color === "white" ? -1 : 1;

  const inBounds = (x, y) => x >= 0 && x < 8 && y >= 0 && y < 8;

  if (piece.type === "pawn") {
    if (inBounds(r + dir, c) && board[r + dir][c] === null) {
      moves.push([r + dir, c]);
      if (
        (piece.color === "white" && r === 6) ||
        (piece.color === "black" && r === 1)
      ) {
        if (board[r + dir * 2][c] === null) {
          moves.push([r + dir * 2, c]);
        }
      }
    }
    for (let dc of [-1, 1]) {
      if (
        inBounds(r + dir, c + dc) &&
        board[r + dir][c + dc] &&
        board[r + dir][c + dc].color !== piece.color
      ) {
        moves.push([r + dir, c + dc]);
      }
    }
  }
  if (piece.type === "rook" || piece.type === "queen") {
    const directions = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];

    for (const [dr, dc] of directions) {
      let nr = r + dr;
      let nc = c + dc;

      while (inBounds(nr, nc)) {
        if (board[nr][nc] === null) {
          moves.push([nr, nc]);
        } else {
          if (board[nr][nc].color !== piece.color) {
            moves.push([nr, nc]);
          }
          break;
        }
        nr += dr;
        nc += dc;
      }
    }
  }
  if (piece.type === "bishop" || piece.type === "queen") {
    const directions = [
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ];

    for (const [dr, dc] of directions) {
      let nr = r + dr;
      let nc = c + dc;

      while (inBounds(nr, nc)) {
        if (board[nr][nc] === null) {
          moves.push([nr, nc]);
        } else {
          if (board[nr][nc].color !== piece.color) {
            moves.push([nr, nc]);
          }
          break;
        }
        nr += dr;
        nc += dc;
      }
    }
  }
  if (piece.type === "knight") {
    const jumps = [
      [2, 1], [2, -1], [-2, 1], [-2, -1],
      [1, 2], [1, -2], [-1, 2], [-1, -2],
    ];

    for (const [dr, dc] of jumps) {
      const nr = r + dr;
      const nc = c + dc;
      if (
        inBounds(nr, nc) &&
        (!board[nr][nc] || board[nr][nc].color !== piece.color)
      ) {
        moves.push([nr, nc]);
      }
    }
  }
  if (piece.type === "king") {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr;
        const nc = c + dc;
        if (
          inBounds(nr, nc) &&
          (!board[nr][nc] || board[nr][nc].color !== piece.color)
        ) {
          moves.push([nr, nc]);
        }
      }
    }
  }

  return moves;
};
