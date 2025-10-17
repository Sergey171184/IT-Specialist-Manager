// Базовый класс Employee (Сотрудник)
class Employee {
    constructor(firstName, lastName, age, department, email, remoteWork) {
        this.id = this.generateId(); // Уникальный идентификатор
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
        this.department = department;
        this.email = email;
        this.remoteWork = remoteWork;
        this.type = "Employee"; // Тип сотрудника
    }

    // Генерация уникального ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Геттеры
    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    }

    getId() {
        return this.id;
    }

    getFirstName() {
        return this.firstName;
    }

    getLastName() {
        return this.lastName;
    }

    getAge() {
        return this.age;
    }

    getDepartment() {
        return this.department;
    }

    getEmail() {
        return this.email;
    }

    isRemoteWork() {
        return this.remoteWork;
    }

    getType() {
        return this.type;
    }

    // Сеттеры
    setFirstName(firstName) {
        this.firstName = firstName;
    }

    setLastName(lastName) {
        this.lastName = lastName;
    }

    setAge(age) {
        this.age = age;
    }

    setDepartment(department) {
        this.department = department;
    }

    setEmail(email) {
        this.email = email;
    }

    setRemoteWork(remoteWork) {
        this.remoteWork = remoteWork;
    }

    // Метод для удаления сотрудника
    deleteEmployee() {
        const employees = Employee.getEmployeesFromStorage();
        const updatedEmployees = employees.filter(emp => emp.id !== this.id);
        Employee.saveEmployeesToStorage(updatedEmployees);
        return updatedEmployees;
    }

    // Статический метод для получения сотрудников из localStorage
    static getEmployeesFromStorage() {
        const employeesJSON = localStorage.getItem('employees');
        return employeesJSON ? JSON.parse(employeesJSON) : [];
    }

    // Статический метод для сохранения сотрудников в localStorage
    static saveEmployeesToStorage(employees) {
        localStorage.setItem('employees', JSON.stringify(employees));
    }

    // Метод для получения специфических данных (будет переопределен в наследниках)
    getSpecificData() {
        return "Нет специфических данных";
    }
}

// Класс-наследник Developer (Разработчик)
class Developer extends Employee {
    constructor(firstName, lastName, age, department, email, remoteWork, programmingLanguage, experienceLevel) {
        super(firstName, lastName, age, department, email, remoteWork);
        this.programmingLanguage = programmingLanguage;
        this.experienceLevel = experienceLevel;
        this.type = "Разработчик";
    }

    // Геттеры
    getProgrammingLanguage() {
        return this.programmingLanguage;
    }

    getExperienceLevel() {
        return this.experienceLevel;
    }

    // Сеттеры
    setProgrammingLanguage(programmingLanguage) {
        this.programmingLanguage = programmingLanguage;
    }

    setExperienceLevel(experienceLevel) {
        this.experienceLevel = experienceLevel;
    }

    // Переопределение метода получения специфических данных
    getSpecificData() {
        return `Язык: ${this.programmingLanguage}, Уровень: ${this.experienceLevel}`;
    }
}

// Класс-наследник Designer (Дизайнер)
class Designer extends Employee {
    constructor(firstName, lastName, age, department, email, remoteWork, designTool, specialization) {
        super(firstName, lastName, age, department, email, remoteWork);
        this.designTool = designTool;
        this.specialization = specialization;
        this.type = "Дизайнер";
    }

    // Геттеры
    getDesignTool() {
        return this.designTool;
    }

    getSpecialization() {
        return this.specialization;
    }

    // Сеттеры
    setDesignTool(designTool) {
        this.designTool = designTool;
    }

    setSpecialization(specialization) {
        this.specialization = specialization;
    }

    // Переопределение метода получения специфических данных
    getSpecificData() {
        return `Инструмент: ${this.designTool}, Специализация: ${this.specialization}`;
    }
}

// Управление DOM и логикой приложения
document.addEventListener('DOMContentLoaded', function () {
    const employeeForm = document.getElementById('employeeForm');
    const employeeTypeSelect = document.getElementById('employeeType');
    const developerFields = document.getElementById('developerFields');
    const designerFields = document.getElementById('designerFields');
    const employeesTableBody = document.getElementById('employeesTableBody');
    const clearFormButton = document.getElementById('clearForm');
    const searchInput = document.getElementById('searchInput');
    const clearAllButton = document.getElementById('clearAll');
    const employeeCount = document.getElementById('employeeCount');

    // Инициализация приложения
    initApp();

    // Обработчик изменения типа сотрудника
    employeeTypeSelect.addEventListener('change', function () {
        toggleSpecialFields(this.value);
    });

    // Обработчик отправки формы
    employeeForm.addEventListener('submit', function (e) {
        e.preventDefault();
        saveEmployee();
    });

    // Обработчик очистки формы
    clearFormButton.addEventListener('click', function () {
        clearForm();
    });

    // Обработчик поиска
    searchInput.addEventListener('input', function () {
        filterEmployees(this.value);
    });

    // Обработчик очистки всех данных
    clearAllButton.addEventListener('click', function () {
        clearAllEmployees();
    });

    // Функция инициализации приложения
    function initApp() {
        // Скрываем все специальные поля при загрузке
        developerFields.style.display = 'none';
        designerFields.style.display = 'none';

        // Убираем обязательность для полей специальных полей
        document.getElementById('programmingLanguage').removeAttribute('required');
        document.getElementById('experienceLevel').removeAttribute('required');
        document.getElementById('designTool').removeAttribute('required');
        document.getElementById('specialization').removeAttribute('required');

        // Загружаем сотрудников из localStorage
        loadEmployees();
    }

    // Функция переключения специальных полей в зависимости от типа сотрудника
    function toggleSpecialFields(employeeType) {
        // Скрываем все специальные поля
        developerFields.style.display = 'none';
        designerFields.style.display = 'none';

        // Убираем обязательность для всех специальных полей
        document.getElementById('programmingLanguage').removeAttribute('required');
        document.getElementById('experienceLevel').removeAttribute('required');
        document.getElementById('designTool').removeAttribute('required');
        document.getElementById('specialization').removeAttribute('required');

        // Показываем соответствующие поля и устанавливаем обязательность
        if (employeeType === 'developer') {
            developerFields.style.display = 'block';
            document.getElementById('programmingLanguage').setAttribute('required', '');
            document.getElementById('experienceLevel').setAttribute('required', '');
        } else if (employeeType === 'designer') {
            designerFields.style.display = 'block';
            document.getElementById('designTool').setAttribute('required', '');
            document.getElementById('specialization').setAttribute('required', '');
        }
    }

    // Функция очистки формы
    function clearForm() {
        employeeForm.reset();
        developerFields.style.display = 'none';
        designerFields.style.display = 'none';

        // Убираем обязательность для полей специальных полей
        document.getElementById('programmingLanguage').removeAttribute('required');
        document.getElementById('experienceLevel').removeAttribute('required');
        document.getElementById('designTool').removeAttribute('required');
        document.getElementById('specialization').removeAttribute('required');

        showSuccessMessage('Форма очищена!');
    }

    // Функция сохранения сотрудника
    function saveEmployee() {
        // Получаем значения из формы
        const employeeType = document.getElementById('employeeType').value;
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const age = parseInt(document.getElementById('age').value);
        const department = document.getElementById('department').value;
        const email = document.getElementById('email').value;
        const remoteWork = document.getElementById('remoteWork').checked;

        // Проверяем, выбран ли тип сотрудника
        if (!employeeType) {
            showErrorMessage('Пожалуйста, выберите тип сотрудника');
            return;
        }

        let newEmployee;

        // Создаем объект соответствующего типа
        if (employeeType === 'developer') {
            const programmingLanguage = document.getElementById('programmingLanguage').value;
            const experienceLevel = document.getElementById('experienceLevel').value;

            // Проверяем заполнены ли специальные поля
            if (!programmingLanguage || !experienceLevel) {
                showErrorMessage('Пожалуйста, заполните все поля для разработчика');
                return;
            }

            newEmployee = new Developer(firstName, lastName, age, department, email, remoteWork, programmingLanguage, experienceLevel);
        } else if (employeeType === 'designer') {
            const designTool = document.getElementById('designTool').value;
            const specialization = document.getElementById('specialization').value;

            // Проверяем заполнены ли специальные поля
            if (!designTool || !specialization) {
                showErrorMessage('Пожалуйста, заполните все поля для дизайнера');
                return;
            }

            newEmployee = new Designer(firstName, lastName, age, department, email, remoteWork, designTool, specialization);
        } else {
            showErrorMessage('Пожалуйста, выберите тип сотрудника');
            return;
        }

        // Получаем существующих сотрудников из localStorage
        const employees = Employee.getEmployeesFromStorage();

        // Добавляем нового сотрудника
        employees.push(newEmployee);

        // Сохраняем в localStorage
        Employee.saveEmployeesToStorage(employees);

        // Обновляем таблицу
        loadEmployees();

        // Сбрасываем форму
        clearForm();

        // Показываем анимацию добавления
        showSuccessMessage('Сотрудник успешно добавлен!');
    }

    // Функция загрузки сотрудников в таблицу
    function loadEmployees() {
        // Очищаем таблицу
        employeesTableBody.innerHTML = '';

        // Получаем сотрудников из localStorage
        const employees = Employee.getEmployeesFromStorage();

        // Обновляем счетчик сотрудников
        employeeCount.textContent = employees.length;

        // Если сотрудников нет, показываем сообщение
        if (employees.length === 0) {
            employeesTableBody.innerHTML = '<tr><td colspan="9" class="empty-table-message">Нет данных о сотрудниках</td></tr>';
            return;
        }

        // Заполняем таблицу данными
        employees.forEach(employee => {
            const row = document.createElement('tr');
            row.classList.add('fade-in');

            // Определяем специфические данные в зависимости от типа сотрудника
            let specificData = '';
            if (employee.type === 'Разработчик') {
                specificData = `Язык: ${employee.programmingLanguage}, Уровень: ${employee.experienceLevel}`;
            } else if (employee.type === 'Дизайнер') {
                specificData = `Инструмент: ${employee.designTool}, Специализация: ${employee.specialization}`;
            }

            row.innerHTML = `
                <td class="type-col">${employee.type}</td>
                <td class="name-col">${employee.firstName}</td>
                <td class="name-col">${employee.lastName}</td>
                <td class="age-col">${employee.age}</td>
                <td class="department-col">${employee.department}</td>
                <td class="email-col">${employee.email}</td>
                <td class="remote-col">${employee.remoteWork ? 'Да' : 'Нет'}</td>
                <td class="specific-col">${specificData}</td>
                <td class="actions-col">
                    <button class="btn-danger" data-id="${employee.id}">Удалить</button>
                </td>
            `;

            employeesTableBody.appendChild(row);
        });

        // Добавляем обработчики событий для кнопок удаления
        addDeleteEventListeners();
    }

    // Функция фильтрации сотрудников
    function filterEmployees(searchTerm) {
        const rows = employeesTableBody.querySelectorAll('tr');
        let visibleCount = 0;

        rows.forEach(row => {
            // Пропускаем строку с сообщением о пустой таблице
            if (row.querySelector('.empty-table-message')) {
                return;
            }

            const text = row.textContent.toLowerCase();
            if (text.includes(searchTerm.toLowerCase())) {
                row.style.display = '';
                visibleCount++;
            } else {
                row.style.display = 'none';
            }
        });

        // Обновляем счетчик видимых сотрудников
        employeeCount.textContent = visibleCount;
    }

    // Функция очистки всех сотрудников
    function clearAllEmployees() {
        if (confirm('Вы уверены, что хотите удалить всех сотрудников? Это действие нельзя отменить.')) {
            Employee.saveEmployeesToStorage([]);
            loadEmployees();
            showSuccessMessage('Все сотрудники удалены!');
        }
    }

    // Функция добавления обработчиков событий для кнопок удаления
    function addDeleteEventListeners() {
        const deleteButtons = document.querySelectorAll('.btn-danger');

        deleteButtons.forEach(button => {
            button.addEventListener('click', function () {
                const employeeId = this.getAttribute('data-id');
                showDeleteConfirmation(employeeId);
            });
        });
    }

    // Функция показа подтверждения удаления
    function showDeleteConfirmation(employeeId) {
        const employees = Employee.getEmployeesFromStorage();
        const employee = employees.find(emp => emp.id === employeeId);

        if (!employee) return;

        // Создаем диалог подтверждения
        const dialog = document.createElement('div');
        dialog.className = 'confirmation-dialog';
        dialog.innerHTML = `
            <div class="confirmation-content">
                <h3>Подтверждение удаления</h3>
                <p>Вы уверены, что хотите удалить сотрудника <strong>${employee.firstName} ${employee.lastName}</strong>?</p>
                <div class="confirmation-buttons">
                    <button class="confirm-btn">Удалить</button>
                    <button class="cancel-btn">Отмена</button>
                </div>
            </div>
        `;

        document.body.appendChild(dialog);

        // Обработчики для кнопок подтверждения
        dialog.querySelector('.confirm-btn').addEventListener('click', function () {
            deleteEmployee(employeeId);
            document.body.removeChild(dialog);
        });

        dialog.querySelector('.cancel-btn').addEventListener('click', function () {
            document.body.removeChild(dialog);
        });
    }

    // Функция удаления сотрудника
    function deleteEmployee(employeeId) {
        // Получаем сотрудников из localStorage
        const employees = Employee.getEmployeesFromStorage();

        // Находим сотрудника по ID
        const employee = employees.find(emp => emp.id === employeeId);

        if (employee) {
            // Создаем объект соответствующего класса
            let employeeObj;
            if (employee.type === 'Разработчик') {
                employeeObj = new Developer(
                    employee.firstName,
                    employee.lastName,
                    employee.age,
                    employee.department,
                    employee.email,
                    employee.remoteWork,
                    employee.programmingLanguage,
                    employee.experienceLevel
                );
            } else if (employee.type === 'Дизайнер') {
                employeeObj = new Designer(
                    employee.firstName,
                    employee.lastName,
                    employee.age,
                    employee.department,
                    employee.email,
                    employee.remoteWork,
                    employee.designTool,
                    employee.specialization
                );
            } else {
                employeeObj = new Employee(
                    employee.firstName,
                    employee.lastName,
                    employee.age,
                    employee.department,
                    employee.email,
                    employee.remoteWork
                );
            }

            // Устанавливаем ID
            employeeObj.id = employeeId;

            // Удаляем сотрудника с помощью метода класса
            employeeObj.deleteEmployee();

            // Находим строку таблицы и добавляем анимацию удаления
            const row = document.querySelector(`button[data-id="${employeeId}"]`)?.closest('tr');
            if (row) {
                row.classList.add('slide-out');

                // Удаляем строку после завершения анимации
                setTimeout(() => {
                    loadEmployees();
                    showSuccessMessage('Сотрудник успешно удален!');
                }, 300);
            } else {
                loadEmployees();
                showSuccessMessage('Сотрудник успешно удален!');
            }
        }
    }

    // Функция показа сообщения об успехе
    function showSuccessMessage(message) {
        showMessage(message, 'success');
    }

    // Функция показа сообщения об ошибке
    function showErrorMessage(message) {
        showMessage(message, 'error');
    }

    // Общая функция показа сообщений
    function showMessage(message, type) {
        // Удаляем существующие сообщения
        const existingMessages = document.querySelectorAll('.success-message, .error-message');
        existingMessages.forEach(msg => {
            if (msg.parentNode) {
                msg.parentNode.removeChild(msg);
            }
        });

        // Создаем элемент сообщения
        const messageElement = document.createElement('div');
        messageElement.textContent = message;
        messageElement.className = type === 'success' ? 'success-message' : 'error-message';

        // Добавляем сообщение в DOM
        document.body.appendChild(messageElement);

        // Удаляем сообщение после анимации
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.parentNode.removeChild(messageElement);
            }
        }, 3000);
    }
});