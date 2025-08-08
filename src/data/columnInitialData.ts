import type { ColumnType } from "../types/Board.type";

export const initialData: ColumnType[] = [
  {
    id: "todo",
    title: "To Do",
    cards: [
      { taskName: "Buy groceries" },
      { taskName: "Finish project report" },
    ],
  },
  {
    id: "inProgress",
    title: "In Progress",
    cards: [{ taskName: "Learning React" }, { taskName: "Building portfolio" }],
  },
  {
    id: "done",
    title: "Done",
    cards: [{ taskName: "Morning workout" }],
  },
];
