// js/unit-logic.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Получаем ID юнита
    const urlParams = new URLSearchParams(window.location.search);
    const unitId = urlParams.get('id');

    if (!unitId || !UNIT_CONTENT[unitId]) {
        window.location.href = 'units.html';
        return;
    }

    const unit = UNIT_CONTENT[unitId];
    
    // Проверяем пользователя
    const studentName = localStorage.getItem('studentName');
    if (studentName) {
        const displayElement = document.getElementById('user-display-name');
        if (displayElement) displayElement.textContent = studentName;
    }

    // Выводим данные юнита
    document.title = `Unit ${unit.id}: ${unit.title}`;
    document.getElementById('unit-id-badge').textContent = `Unit ${unit.id}`;
    document.getElementById('unit-title').textContent = unit.title;
    document.getElementById('unit-subtitle').textContent = unit.subtitle;

    const testContainer = document.getElementById('test-container');
    const finishBtn = document.getElementById('finish-btn');

    // ==========================================
    // ЗАДАНИЕ 1: Reading
    // ==========================================
    const t1 = unit.task1;
    if (t1) {
        const task1Html = `
            <div class="task-card">
                <h3>Task 1: Reading</h3>
                <div class="reading-text">${t1.reading}</div>
                <p class="question-text"><strong>${t1.question}</strong></p>
                <div class="options-list" id="task1-options">
                    ${t1.options.map(opt => `
                        <label class="option-label">
                            <input type="radio" name="task1" value="${opt.value}">
                            <span class="option-text"><strong>${opt.value}.</strong> ${opt.text}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `;
        testContainer.insertAdjacentHTML('beforeend', task1Html);
    }

    // ==========================================
    // ЗАДАНИЕ 2: Gap Fill
    // ==========================================
    const t2 = unit.task2;
    if (t2 && t2.gaps) {
        const task2Html = `
            <div class="task-card">
                <h3>Task 2: Fill in the gaps</h3>
                <div class="gaps-list">
                    ${t2.gaps.map((gap, index) => `
                        <div class="gap-item">
                            <label>${gap.label}</label>
                            <input type="text" class="gap-input" data-index="${index}" autocomplete="off">
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        testContainer.insertAdjacentHTML('beforeend', task2Html);
    }

    // ==========================================
    // ЗАДАНИЕ 3: Matching
    // ==========================================
    const t3 = unit.task3;
    if (t3 && t3.words && t3.definitions) {
        const shuffledDefs = [...t3.definitions].sort(() => Math.random() - 0.5);
        
        const task3Html = `
            <div class="task-card">
                <h3>Task 3: Match the words with definitions</h3>
                <div class="matching-list">
                    ${t3.words.map((word, index) => `
                        <div class="match-item">
                            <span class="match-word">${word}</span>
                            <select class="match-select" data-index="${index}">
                                <option value="">-- Выберите --</option>
                                ${shuffledDefs.map(def => `
                                    <option value="${def.value}">${def.value}) ${def.text}</option>
                                `).join('')}
                            </select>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        testContainer.insertAdjacentHTML('beforeend', task3Html);
    }

    finishBtn.style.display = 'inline-block';

    // ==========================================
    // ПОДСЧЕТ РЕЗУЛЬТАТОВ
    // ==========================================
    finishBtn.addEventListener('click', () => {
        let correctCount = 0;
        let totalTasks = 0;

        // Проверка Task 1
        if (t1) {
            totalTasks++;
            const selectedT1 = document.querySelector('input[name="task1"]:checked');
            if (selectedT1 && selectedT1.value === t1.answer) correctCount++;
        }

        // Проверка Task 2
        if (t2 && t2.gaps) {
            const gapInputs = document.querySelectorAll('.gap-input');
            gapInputs.forEach((input, index) => {
                totalTasks++;
                const userVal = input.value.trim().toLowerCase();
                const correctVal = t2.gaps[index].answer.toLowerCase();
                if (userVal === correctVal) correctCount++;
            });
        }

        // Проверка Task 3
        if (t3 && t3.words && t3.answer) {
            const matchSelects = document.querySelectorAll('.match-select');
            matchSelects.forEach((select, index) => {
                totalTasks++;
                const userVal = select.value;
                const correctVal = t3.answer[index];
                if (userVal === correctVal) correctCount++;
            });
        }

        const percent = totalTasks > 0 ? Math.round((correctCount / totalTasks) * 100) : 0;
        
        // ==========================================
        // СОХРАНЕНИЕ И ОБРАБОТКА ПОПЫТОК
        // ==========================================
        const currentAttempts = parseInt(localStorage.getItem(`unit_${unit.id}_attempts`)) || 0;
        
        // Увеличиваем счетчик попыток
        localStorage.setItem(`unit_${unit.id}_attempts`, currentAttempts + 1);

        // Сохраняем лучший результат
        const bestPercent = parseInt(localStorage.getItem(`unit_${unit.id}_percent`)) || 0;
        if (percent > bestPercent) {
            localStorage.setItem(`unit_${unit.id}_percent`, percent);
        }

        // ==========================================
        // ОТОБРАЖЕНИЕ РЕЗУЛЬТАТА
        // ==========================================
        // Скрываем тесты и кнопку завершения
        testContainer.style.display = 'none';
        finishBtn.style.display = 'none';

        // Получаем оценку
        function getMark(p) {
            if (p >= 95) return 5;
            if (p >= 75) return 4;
            if (p >= 50) return 3;
            return 2;
        }
        const mark = getMark(percent);
        const attemptsLeft = 3 - (currentAttempts + 1);

        // Формируем HTML результата
        let resultHtml = `
            <div class="task-card" style="text-align: center; border-top: 4px solid var(--primary-color);">
                <h2 style="color: var(--dark-blue); margin-bottom: 20px;">Результат</h2>
                <p style="font-size: 1.2rem; margin-bottom: 15px;">Правильных ответов: <strong>${correctCount} из ${totalTasks}</strong></p>
                <p style="font-size: 1.5rem; font-weight: bold; color: ${mark >= 4 ? 'var(--success-color)' : 'var(--primary-color)'}; margin-bottom: 15px;">
                    Оценка: ${mark} (${percent}%)
                </p>
        `;

        if (attemptsLeft > 0) {
            resultHtml += `
                <p style="color: var(--text-muted); margin-bottom: 20px;">У вас осталось попыток: <strong>${attemptsLeft}</strong></p>
                <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
                    <button onclick="window.location.reload()" class="btn btn-primary" style="max-width: 200px;">Попробовать исправить</button>
                    <a href="units.html" class="btn" style="max-width: 200px; background-color: #e0e0e0; color: #333; text-decoration: none;">К списку юнитов</a>
                </div>
            `;
        } else {
            resultHtml += `
                <p style="color: #f44336; font-weight: bold; margin-bottom: 20px;">Попытки закончились. Оценка зафиксирована.</p>
                <a href="units.html" class="btn btn-primary" style="max-width: 300px; text-decoration: none;">Вернуться к списку</a>
            `;
        }

        resultHtml += `</div>`;
        testContainer.innerHTML = resultHtml;
        testContainer.style.display = 'block';
    });
});