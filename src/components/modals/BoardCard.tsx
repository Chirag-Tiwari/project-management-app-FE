import type { BoardCardType } from "../../types/Board.type";
import { AiOutlineEdit } from "react-icons/ai";

const BoardCard = (props: BoardCardType) => {
  return (
    <div className="flex items-center justify-between gap-2 hover:border-4 hover:border-white hover:rounded-2xl">
      <h3 className="font-semibold text-2xl">{props.taskName}</h3>
      <AiOutlineEdit className="text-2xl" />
    </div>
  );
};

export default BoardCard;
