import Square from "./Square";

export default function Board({board,onClick}) {
  return board.map((row,r) => (
    <div key={r} className="flex">
        {row.map((cell,c) => (
            <Square key={c} square={cell} dark={(r+c) %2}
            onClick={() => onClick(r,c)}
            />
        ))}
    </div>
  ))
}
