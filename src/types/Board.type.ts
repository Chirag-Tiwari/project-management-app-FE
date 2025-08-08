export interface BoardCardType {
  taskName: string;
}

export type ColumnType = {
  id: string;
  title: string;
  cards: BoardCardType[];
};
