const values = {
    pawn : 1,
    knight : 3,
    bishop : 3,
    rook : 5,
    queen : 9,
    king : 10
}
export const evaluateBoard = (board) => {
    let score = 0;
    board.forEach(row => row.forEach(cell => {
        if (cell)
            score += cell.color === "black" ? values[cell.type] : -values[cell.type];
    }))
    return score;
}