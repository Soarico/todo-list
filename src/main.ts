interface Task {
    id: number;
    text: string;
    completed: boolean;
    createdAt: string;
    priority: 'low' | 'medium' | 'high';
}

type FilterType = 'all' | 'active' | 'completed';

type NotificationType = 'success' | 'warning' | 'error' | 'info';

class TaskManager {
    private tasks: Task[];

    constructor() {
        this.tasks = this.loadTasks();
    }

    private loadTasks(): Task[] {
        try {
            const stored = localStorage.getItem('tasks');
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    }

    private saveTasks(): void {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    addTask(text: string): boolean {
        if (!text.trim()) {
            this.showNotification('Пожалуйста, введите текст задачи', 'warning');
            return false;
        }

        const newTask: Task = {
            id: Date.now(),
            text: text.trim(),
            completed: false,
            createdAt: new Date().toISOString(),
            priority: 'medium'
        };

        this.tasks.push(newTask);
        this.saveTasks();
        this.showNotification('Задача успешно добавлена!', 'success');
        return true;
    }

    deleteTask(id: number): void {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.showNotification('Задача удалена', 'info');
    }

    toggleTask(id: number): void {
        this.tasks = this.tasks.map(task => {
            if (task.id === id) {
                const updatedTask: Task = { ...task, completed: !task.completed };
                if (updatedTask.completed) {
                    this.showNotification('Задача выполнена! 🎉', 'success');
                }
                return updatedTask;
            }
            return task;
        });
        this.saveTasks();
    }

    editTask(id: number, newText: string): boolean {
        if (!newText.trim()) {
            this.showNotification('Текст задачи не может быть пустым', 'warning');
            return false;
        }

        this.tasks = this.tasks.map(task => {
            if (task.id === id) {
                return { ...task, text: newText.trim() };
            }
            return task;
        });

        this.saveTasks();
        this.showNotification('Задача обновлена', 'success');
        return true;
    }

    clearCompleted(): void {
        const completedCount = this.tasks.filter(task => task.completed).length;
        this.tasks = this.tasks.filter(task => !task.completed);
        this.saveTasks();
        this.showNotification(`Удалено ${completedCount} выполненных задач`, 'info');
    }

    clearAll(): void {
        if (this.tasks.length === 0) {
            this.showNotification('Список задач уже пуст', 'info');
            return;
        }

        if (confirm('Вы уверены, что хотите удалить все задачи?')) {
            const taskCount = this.tasks.length;
            this.tasks = [];
            this.saveTasks();
            this.showNotification(`Удалено ${taskCount} задач`, 'info');
        }
    }

    getFilteredTasks(filter: FilterType): Task[] {
        switch (filter) {
            case 'active':
                return this.tasks.filter(task => !task.completed);
            case 'completed':
                return this.tasks.filter(task => task.completed);
            default:
                return this.tasks;
        }
    }

    getStats(): { total: number; completed: number; remaining: number } {
        const total = this.tasks.length;
        const completed = this.tasks.filter(task => task.completed).length;
        const remaining = total - completed;

        return { total, completed, remaining };
    }

    showNotification(message: string, type: NotificationType = 'info'): void {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: ${this.getNotificationColor(type)};
            color: white;
            border-radius: 5px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    private getNotificationColor(type: NotificationType): string {
        const colors: Record<NotificationType, string> = {
            success: '#2ecc71',
            warning: '#f39c12',
            error: '#e74c3c',
            info: '#3498db'
        };
        return colors[type] || colors.info;
    }

    getTasks(): Task[] {
        return [...this.tasks];
    }
}

const taskInput = document.getElementById('taskInput') as HTMLInputElement;
const addTaskBtn = document.getElementById('addTaskBtn') as HTMLButtonElement;
const taskList = document.getElementById('taskList') as HTMLUListElement;
const emptyState = document.getElementById('emptyState') as HTMLDivElement;
const filterBtns = document.querySelectorAll('.filter-btn') as NodeListOf<HTMLButtonElement>;
const totalTasksEl = document.getElementById('totalTasks') as HTMLSpanElement;
const completedTasksEl = document.getElementById('completedTasks') as HTMLSpanElement;
const remainingTasksEl = document.getElementById('remainingTasks') as HTMLSpanElement;
const clearCompletedBtn = document.getElementById('clearCompleted') as HTMLButtonElement;
const clearAllBtn = document.getElementById('clearAll') as HTMLButtonElement;

let currentFilter: FilterType = 'all';

const taskManager = new TaskManager();

function renderTasks(): void {
    const filteredTasks = taskManager.getFilteredTasks(currentFilter);

    taskList.innerHTML = '';

    if (filteredTasks.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
    }

    filteredTasks.forEach(task => {
        const taskItem = createTaskElement(task);
        taskList.appendChild(taskItem);
    });
}

function createTaskElement(task: Task): HTMLLIElement {
    const taskItem = document.createElement('li');
    taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
    taskItem.setAttribute('data-task-id', task.id.toString());

    taskItem.innerHTML = `
        <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
        <span class="task-text">${escapeHtml(task.text)}</span>
        <div class="task-actions">
            <button class="edit-btn" title="Редактировать">✏️</button>
            <button class="delete-btn" title="Удалить">🗑️</button>
        </div>
    `;

    const checkbox = taskItem.querySelector('.task-checkbox') as HTMLInputElement;
    const editBtn = taskItem.querySelector('.edit-btn') as HTMLButtonElement;
    const deleteBtn = taskItem.querySelector('.delete-btn') as HTMLButtonElement;
    const taskText = taskItem.querySelector('.task-text') as HTMLSpanElement;

    checkbox.addEventListener('change', () => {
        taskManager.toggleTask(task.id);
        renderTasks();
        updateStats();
    });

    deleteBtn.addEventListener('click', () => {
        taskManager.deleteTask(task.id);
        renderTasks();
        updateStats();
    });

    editBtn.addEventListener('click', () => {
        const newText = prompt('Редактировать задачу:', task.text);
        if (newText !== null) {
            if (taskManager.editTask(task.id, newText)) {
                renderTasks();
            }
        }
    });

    taskText.addEventListener('dblclick', () => {
        const newText = prompt('Редактировать задачу:', task.text);
        if (newText !== null) {
            if (taskManager.editTask(task.id, newText)) {
                renderTasks();
            }
        }
    });

    return taskItem;
}

function updateStats(): void {
    const stats = taskManager.getStats();
    totalTasksEl.textContent = stats.total.toString();
    completedTasksEl.textContent = stats.completed.toString();
    remainingTasksEl.textContent = stats.remaining.toString();
}

function escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function setupEventListeners(): void {
    addTaskBtn.addEventListener('click', addTaskHandler);
    taskInput.addEventListener('keypress', (e: KeyboardEvent) => {
        if (e.key === 'Enter') {
            addTaskHandler();
        }
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function (this: HTMLButtonElement) {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter') as FilterType;
            if (filter) {
                currentFilter = filter;
                renderTasks();
            }
        });
    });

    clearCompletedBtn.addEventListener('click', () => {
        taskManager.clearCompleted();
        renderTasks();
        updateStats();
    });

    clearAllBtn.addEventListener('click', () => {
        taskManager.clearAll();
        renderTasks();
        updateStats();
    });

    taskInput.focus();
}

function addTaskHandler(): void {
    if (taskManager.addTask(taskInput.value)) {
        renderTasks();
        updateStats();
        taskInput.value = '';
        taskInput.focus();
    }
}

function init(): void {
    setupEventListeners();
    renderTasks();
    updateStats();

    const tasks = taskManager.getTasks();
    if (tasks.length > 0) {
        taskManager.showNotification(`Загружено ${tasks.length} задач`, 'info');
    }
}

document.addEventListener('DOMContentLoaded', init);
