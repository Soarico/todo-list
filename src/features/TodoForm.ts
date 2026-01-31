/**
 * Класс для управления формой добавления todo элементов
 */
export class TodoForm {
  private form: HTMLFormElement;
  private input: HTMLInputElement;

  constructor(formId: string, inputId: string) {
    const formElement = document.getElementById(formId) as HTMLFormElement;
    const inputElement = document.getElementById(inputId) as HTMLInputElement;
    
    if (!formElement) {
      throw new Error(`Form with id "${formId}" not found`);
    }
    if (!inputElement) {
      throw new Error(`Input with id "${inputId}" not found`);
    }

    this.form = formElement;
    this.input = inputElement;
    
    this.setupEventListeners();
  }

  /**
   * Настраивает обработчики событий
   */
  private setupEventListeners(): void {
    this.form.addEventListener('submit', (event) => {
      event.preventDefault();
      this.handleSubmit();
    });
  }

  /**
   * Обрабатывает отправку формы
   */
  private handleSubmit(): void {
    const value = this.input.value.trim();
    
    if (!value) {
      return;
    }

    // Вызываем callback для добавления todo
    this.onAddTodo?.(value);
    
    // Очищаем поле ввода
    this.input.value = '';
  }

  /**
   * Фокусируется на поле ввода
   */
  public focus(): void {
    this.input.focus();
  }

  /**
   * Очищает поле ввода
   */
  public clear(): void {
    this.input.value = '';
  }

  // Callback функция для добавления todo
  public onAddTodo?: (value: string) => void;
}
