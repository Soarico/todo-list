import { TodoService } from '../services/TodoService';
import { TodoRenderer } from '../features/TodoRenderer';
import { TodoForm } from '../features/TodoForm';

/**
 * Главный класс приложения Todo List
 */
export class TodoApp {
    private todoService: TodoService;
    private todoRenderer: TodoRenderer;
    private todoForm: TodoForm;

    constructor() {
        // Инициализируем сервисы
        this.todoService = new TodoService();
        this.todoRenderer = new TodoRenderer('todo-list');
        this.todoForm = new TodoForm('form', 'input');

        // Настраиваем связи между компонентами
        this.setupEventHandlers();

        // Отображаем начальное состояние
        this.render();
    }

    /**
     * Настраивает обработчики событий между компонентами
     */
    private setupEventHandlers(): void {
        // Обработчик добавления нового todo
        this.todoForm.onAddTodo = (value: string) => {
            this.todoService.addTodo(value);
            this.render();
            console.log('Todo added:', this.todoService.getAllTodos());
        };

        // Обработчик редактирования todo
        this.todoRenderer.onEditTodo = (id: number, newValue: string) => {
            this.todoService.updateTodo(id, { value: newValue });
            this.render();
        };

        // Обработчик удаления todo
        this.todoRenderer.onDeleteTodo = (id: number) => {
            this.todoService.deleteTodo(id);
            this.render();
        };

        // Обработчик переключения статуса todo
        this.todoRenderer.onToggleTodo = (id: number) => {
            this.todoService.toggleTodo(id);
            this.render();
        };
    }

    /**
     * Отображает текущее состояние todo списка
     */
    private render(): void {
        const todos = this.todoService.getAllTodos();
        this.todoRenderer.renderTodos(todos);
    }

    /**
     * Получает количество todo элементов
     */
    public getTodoCount(): number {
        return this.todoService.getAllTodos().size;
    }

    /**
     * Получает количество выполненных todo элементов
     */
    public getCompletedCount(): number {
        const todos = this.todoService.getAllTodos();
        let completed = 0;
        todos.forEach(todo => {
            if (todo.isDone) completed++;
        });
        return completed;
    }
}
