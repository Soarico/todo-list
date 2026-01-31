/**
 * Интерфейс для элемента todo списка
 */
export interface TodoItem {
  value: string;
  isDone: boolean;
}

/**
 * Тип для ID элемента todo
 */
export type TodoId = number;

/**
 * Тип для Map с todo элементами
 */
export type TodoMap = Map<TodoId, TodoItem>;
