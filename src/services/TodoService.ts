import { TodoItem, TodoId, TodoMap } from '../types/todo';

/**
 * Сервис для управления todo элементами
 */
export class TodoService {
  private todoItems: TodoMap = new Map();
  private nextId: TodoId = 0;

  /**
   * Добавляет новый todo элемент
   * @param value - текст todo элемента
   * @returns ID созданного элемента
   */
  public addTodo(value: string): TodoId {
    const id = this.nextId++;
    this.todoItems.set(id, {
      value: value.trim(),
      isDone: false
    });
    return id;
  }

  /**
   * Обновляет todo элемент
   * @param id - ID элемента
   * @param updates - обновления для элемента
   */
  public updateTodo(id: TodoId, updates: Partial<TodoItem>): void {
    const existing = this.todoItems.get(id);
    if (existing) {
      this.todoItems.set(id, { ...existing, ...updates });
    }
  }

  /**
   * Удаляет todo элемент
   * @param id - ID элемента
   */
  public deleteTodo(id: TodoId): void {
    this.todoItems.delete(id);
  }

  /**
   * Получает все todo элементы
   * @returns Map с todo элементами
   */
  public getAllTodos(): TodoMap {
    return new Map(this.todoItems);
  }

  /**
   * Получает todo элемент по ID
   * @param id - ID элемента
   * @returns todo элемент или undefined
   */
  public getTodo(id: TodoId): TodoItem | undefined {
    return this.todoItems.get(id);
  }

  /**
   * Переключает статус выполнения todo элемента
   * @param id - ID элемента
   */
  public toggleTodo(id: TodoId): void {
    const todo = this.todoItems.get(id);
    if (todo) {
      this.updateTodo(id, { isDone: !todo.isDone });
    }
  }
}
