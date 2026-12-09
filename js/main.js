// js/main.js

// =========================================
// ЛОГИКА ДЛЯ СТРАНИЦЫ ПРИВЕТСТВИЯ (index.html)
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('student-name');
    const groupInput = document.getElementById('student-group');

    if (nameInput && groupInput) {
        const savedName = localStorage.getItem('studentName');
        const savedGroup = localStorage.getItem('studentGroup');
        if (savedName) nameInput.value = savedName;
        if (savedGroup) groupInput.value = savedGroup;
    }
});

// =========================================
// ЛОГИКА ДЛЯ СТРАНИЦЫ С ЮНИТАМИ (units.html)
// =========================================
if (document.getElementById('units-grid')) {
    
    // 1. ПОЛУЧАЕМ ДАННЫЕ ПОЛЬЗОВАТЕЛЯ
    const urlParams = new URLSearchParams(window.location.search);
    const nameFromUrl = urlParams.get('name');
    const groupFromUrl = urlParams.get('group');

    if (nameFromUrl && groupFromUrl) {
        localStorage.setItem('studentName', nameFromUrl);
        localStorage.setItem('studentGroup', groupFromUrl);
    }

    const studentName = localStorage.getItem('studentName');
    const studentGroup = localStorage.getItem('studentGroup');

    if (!studentName) {
        window.location.href = 'index.html';
    } else {
        const displayElement = document.getElementById('user-display-name');
        if (displayElement) {
            displayElement.textContent = studentGroup 
                ? `${studentName} (${studentGroup})` 
                : studentName;
        }
    }

    // 2. ФУНКЦИЯ РАСЧЕТА ОЦЕНКИ
    function getMark(percent) {
        if (percent >= 95) return 5;
        if (percent >= 75) return 4;
        if (percent >= 50) return 3;
        return 2;
    }

    // 3. РЕНДЕР КАРТОЧЕК
    const unitsGrid = document.getElementById('units-grid');
    let totalCompleted = 0;
    let allUnitsPassedWith4 = true;
    
    const unitKeys = Object.keys(UNIT_CONTENT).sort((a, b) => Number(a) - Number(b));
    const totalUnits = unitKeys.length;

    unitKeys.forEach(key => {
        const unit = UNIT_CONTENT[key];
        
        const savedPercent = parseInt(localStorage.getItem(`unit_${unit.id}_percent`)) || 0;
        const attempts = parseInt(localStorage.getItem(`unit_${unit.id}_attempts`)) || 0;
        const isCompleted = savedPercent > 0;

        if (isCompleted) totalCompleted++;
        if (savedPercent < 75) allUnitsPassedWith4 = false;

        const glossaryWords = unit.task3.words.join(', ');

        const card = document.createElement('div');
        card.className = 'unit-card';

        let statusHtml = '';
        let btnText = 'Пройти';
        let btnClass = 'btn-start';
        let markHtml = '';
        let actionHtml = '';

        if (isCompleted) {
            const mark = getMark(savedPercent);
            statusHtml = `<div class="unit-status done">ПРОЙДЕН</div>`;
            markHtml = `<div class="unit-mark">Оценка: ${mark} (${savedPercent}%)</div>`;
            
            if (attempts >= 3) {
                btnText = 'Попытки закончились';
                btnClass = 'btn-start disabled';
                actionHtml = `<a href="#" class="${btnClass}" onclick="return false;">${btnText}</a>`;
            } else {
                btnText = 'Попробовать исправить';
                btnClass = 'btn-start completed';
                actionHtml = `<a href="unit.html?id=${unit.id}" class="${btnClass}">${btnText} (Осталось: ${3 - attempts})</a>`;
            }
        } else {
            statusHtml = `<div class="unit-status">НЕ НАЧАТ</div>`;
            actionHtml = `<a href="unit.html?id=${unit.id}" class="${btnClass}">${btnText}</a>`;
        }

        card.innerHTML = `
            ${statusHtml}
            <div class="unit-number">Unit ${unit.id}</div>
            <h3>${unit.title}</h3>
            <p class="unit-subtitle">${unit.subtitle}</p>
            <div class="unit-glossary">
                <strong>Vocabulary:</strong> ${glossaryWords}
            </div>
            ${markHtml}
            ${actionHtml}
        `;

        unitsGrid.appendChild(card);
    });

    // 4. ОБЩИЙ ПРОГРЕСС
    const totalPercent = totalUnits > 0 ? Math.round((totalCompleted / totalUnits) * 100) : 0;
    document.getElementById('total-progress-bar').style.width = totalPercent + '%';
    document.getElementById('total-percent-text').textContent = totalPercent + '%';

    // 5. БЛОК СЕРТИФИКАТА
    const certContainer = document.createElement('div');
    certContainer.style.textAlign = 'center';
    certContainer.style.marginTop = '40px';
    
    if (allUnitsPassedWith4 && totalCompleted === totalUnits) {
        certContainer.innerHTML = `
            <a href="certificate.html" class="btn btn-primary" style="max-width: 300px; text-decoration: none; display: inline-block; background-color: #FFC107; color: #333;">
                🎓 Получить сертификат
            </a>
        `;
    } else {
        certContainer.innerHTML = `
            <p style="color: var(--text-muted); font-size: 0.9rem;">
                Чтобы получить сертификат, пройдите все 15 юнитов с оценкой не ниже 4.
            </p>
        `;
    }
    unitsGrid.parentElement.appendChild(certContainer);
}

// =========================================
// ЛОГИКА ДЛЯ МОДАЛЬНОГО ОКНА СЕРТИФИКАТА (ОБРАЗЕЦ)
// =========================================
const openCertBtn = document.getElementById('open-cert-modal');
const certModal = document.getElementById('cert-modal');
const closeCertBtn = document.getElementById('close-cert-modal');

if (openCertBtn && certModal) {
    openCertBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Показываем окно с уже заполненным статичным образцом
        // (Данные в HTML жестко прописаны: Иванов Иван, ИС-21, 5.0, 01.01.2024)
        certModal.classList.add('active');
    });

    // Закрытие по крестику
    closeCertBtn.addEventListener('click', () => {
        certModal.classList.remove('active');
    });

    // Закрытие по клику вне окна
    window.addEventListener('click', (e) => {
        if (e.target === certModal) {
            certModal.classList.remove('active');
        }
    });
}
// =========================================
// ЛОГИКА ДЛЯ КНОПКИ ВЫХОДА (СБРОС ПРОГРЕССА)
// =========================================
const logoutBtn = document.getElementById('logout-btn');

if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        // Спрашиваем подтверждение, чтобы случайно не удалить всё
        const confirmExit = confirm("Вы уверены, что хотите выйти? Весь ваш прогресс по курсу будет сброшен.");
        
        if (confirmExit) {
            // Полностью очищаем localStorage (удаляем имя, группу и все оценки)
            localStorage.clear();
            
            // Перекидываем на главную страницу
            window.location.href = 'index.html';
        }
    });
}