import { TodoItem, TodoId, TodoMap } from '../types/todo';

/**
 * Класс для отображения todo элементов в DOM
 */
export class TodoRenderer {
  private container: HTMLElement;

  constructor(containerId: string) {
    const element = document.getElementById(containerId);
    if (!element) {
      throw new Error(`Element with id "${containerId}" not found`);
    }
    this.container = element;
  }

  /**
   * Очищает контейнер и отображает все todo элементы
   * @param todoItems - Map с todo элементами
   */
  public renderTodos(todoItems: TodoMap): void {
    this.container.innerHTML = '';
    
    todoItems.forEach((todo, id) => {
      this.renderTodoItem(id, todo);
    });
  }

  /**
   * Отображает один todo элемент
   * @param id - ID элемента
   * @param todo - данные todo элемента
   */
  private renderTodoItem(id: TodoId, todo: TodoItem): void {
    const li = document.createElement('li');
    li.setAttribute('id', id.toString());

    // Создаем span с текстом
    const span = document.createElement('span');
    span.textContent = todo.value;
    if (todo.isDone) {
      span.style.textDecoration = 'line-through';
      li.classList.add('done');
    }

    // Создаем кнопку редактирования
    const editButton = this.createEditButton(id, todo);
    
    // Создаем кнопку удаления
    const deleteButton = this.createDeleteButton(id);
    
    // Создаем кнопку выполнения
    const doneButton = this.createDoneButton(id, todo);

    // Добавляем элементы в li
    li.appendChild(span);
    li.appendChild(editButton);
    li.appendChild(deleteButton);
    li.appendChild(doneButton);
    
    this.container.appendChild(li);
  }

  /**
   * Создает кнопку редактирования
   */
  private createEditButton(id: TodoId, todo: TodoItem): HTMLButtonElement {
    const editButton = document.createElement('button');
    editButton.textContent = '✏️ Редактировать';
    editButton.classList.add('edit-btn');
    editButton.addEventListener('click', () => {
      const newValue = prompt('Введите новое значение:', todo.value);
      if (newValue && newValue.trim()) {
        this.onEditTodo?.(id, newValue.trim());
      }
    });
    return editButton;
  }

  /**
   * Создает кнопку удаления
   */
  private createDeleteButton(id: TodoId): HTMLButtonElement {
    const deleteButton = document.createElement('button');
    deleteButton.textContent = '❌ Удалить';
    deleteButton.classList.add('delete-btn');
    deleteButton.addEventListener('click', () => {
      this.onDeleteTodo?.(id);
    });
    return deleteButton;
  }

  /**
   * Создает кнопку выполнения
   */
  private createDoneButton(id: TodoId, todo: TodoItem): HTMLButtonElement {
    const doneButton = document.createElement('button');
    doneButton.textContent = todo.isDone ? '↩ Отменить' : '✅ Готово';
    doneButton.classList.add('done-btn');
    doneButton.addEventListener('click', () => {
      this.onToggleTodo?.(id);
    });
    return doneButton;
  }

  // Callback функции для обработки событий
  public onEditTodo?: (id: TodoId, newValue: string) => void;
  public onDeleteTodo?: (id: TodoId) => void;
  public onToggleTodo?: (id: TodoId) => void;
}
