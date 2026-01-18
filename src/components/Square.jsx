
import Piece from './Piece'
export default function Square({square , dark , onClick}) {
  return (
    <div 
    onClick={onClick}
    className={`w-16 h-16 flex justify-center items-center ${dark ? "bg-gray-300" : "bg-white"}` }  >
        {square && <Piece piece={square} />}
    </div>
  )
}
