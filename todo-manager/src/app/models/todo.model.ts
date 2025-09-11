export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  editing?: boolean; // optional, only used in UI
  createdAt: Date;     // when todo is created
  updatedAt?: Date; // optional, only set when edited
  // updatedAt?: Date;    // when todo is last edited
} 