import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useState } from "react";
import BoardCard from "./BoardCard";
import type { ColumnType } from "../../types/Board.type";
import { initialData } from "../../data/columnInitialData";

export default function ProjectBoard() {
  const [columns, setColumns] = useState<ColumnType[]>(initialData);

  const onDragEnd = (result: any) => {
    const { source, destination } = result;

    if (!destination) return; // dropped outside

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;

    const newColumns = [...columns];

    const sourceColIndex = newColumns.findIndex(
      (col) => col.id === source.droppableId
    );
    const destColIndex = newColumns.findIndex(
      (col) => col.id === destination.droppableId
    );

    const sourceCol = newColumns[sourceColIndex];
    const destCol = newColumns[destColIndex];

    const [movedCard] = sourceCol.cards.splice(source.index, 1);

    destCol.cards.splice(destination.index, 0, movedCard);

    setColumns(newColumns);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 p-4 overflow-x-auto">
        {columns.map((column) => (
          <Droppable droppableId={column.id} key={column.id}>
            {(provided) => (
              <div
                className="bg-gray-800 p-4 rounded w-1/5 flex-shrink-0"
                ref={provided.innerRef}
                {...provided.droppableProps}
              >
                <h2 className="text-lg font-bold mb-2">{column.title}</h2>
                {column.cards.map((card, index) => (
                  <Draggable
                    key={`${column.id}-${index}`}
                    draggableId={`${column.id}-${index}`}
                    index={index}
                  >
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="mb-2"
                      >
                        <BoardCard taskName={card.taskName} />
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}
