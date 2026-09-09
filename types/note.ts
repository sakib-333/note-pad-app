export interface Note {
  id: string;
  note: string;
  isFavourite: boolean;
  updatedAt: number;
  categoryId: string | null;
}

export interface Category {
  id: string;
  name: string;
}
