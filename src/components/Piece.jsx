const symbols = {
  pawn_white: "♙",
  rook_white: "♖",
  knight_white: "♘",
  bishop_white: "♗",
  queen_white: "♕",
  king_white: "♔",
  pawn_black: "♟",
  rook_black: "♜",
  knight_black: "♞",
  bishop_black: "♝",
  queen_black: "♛",
  king_black: "♚",
};

export default function Piece ({ piece}) {
    return <span className="text-3xl  ">
        {symbols[`${piece.type}_${piece.color}`]}
    </span>
}