document.addEventListener('DOMContentLoaded', () => {
    // 1. Получаем данные пользователя
    const studentName = localStorage.getItem('studentName') || 'Уважаемый студент';
    const studentGroup = localStorage.getItem('studentGroup') || '';

    // 2. Вставляем имя и группу
    document.getElementById('cert-student-name').textContent = studentName;
    
    const groupElement = document.getElementById('cert-student-group');
    if (studentGroup) {
        groupElement.textContent = `Группа: ${studentGroup}`;
    } else {
        groupElement.style.display = 'none';
    }

    // 3. Считаем среднюю оценку и средний процент
    let sumMarks = 0;
    let countMarks = 0;
    let sumPercent = 0;
    let totalUnits = 0;

    if (typeof UNIT_CONTENT !== 'undefined') {
        totalUnits = Object.keys(UNIT_CONTENT).length;
        
        for (const key in UNIT_CONTENT) {
            const unit = UNIT_CONTENT[key];
            const percent = parseInt(localStorage.getItem(`unit_${unit.id}_percent`)) || 0;
            sumPercent += percent;
            
            if (percent > 0) {
                let mark = 2;
                if (percent >= 95) mark = 5;
                else if (percent >= 75) mark = 4;
                else if (percent >= 50) mark = 3;
                
                sumMarks += mark;
                countMarks++;
            }
        }
    }
    
    // Средняя оценка (по пройденным)
    let avgMark = countMarks > 0 ? (sumMarks / countMarks).toFixed(1) : '—';
    document.getElementById('cert-avg-mark').textContent = avgMark;

    // Средний процент (относительно всех 15 юнитов)
    let avgPercent = totalUnits > 0 ? Math.round(sumPercent / totalUnits) : 0;
    document.getElementById('cert-avg-percent').textContent = `${avgPercent}%`;

    // 4. Ставим текущую дату
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = today.getFullYear();
    document.getElementById('cert-date').textContent = `${day}.${month}.${year}`;

    // 5. Логика скачивания картинки
    const downloadBtn = document.getElementById('download-btn');
    
    downloadBtn.addEventListener('click', () => {
        const certElement = document.getElementById('certificate');
        
        const originalText = downloadBtn.textContent;
        downloadBtn.textContent = 'Генерация...';
        downloadBtn.disabled = true;

        html2canvas(certElement, {
            scale: 2,
            useCORS: true,
            backgroundColor: "#ffffff"
        }).then(canvas => {
            const link = document.createElement('a');
            link.download = `Сертификат_${studentName.replace(/\s+/g, '_')}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();

            downloadBtn.textContent = originalText;
            downloadBtn.disabled = false;
        }).catch(error => {
            console.error("Ошибка при создании сертификата:", error);
            alert("Не удалось создать сертификат. Попробуйте еще раз.");
            downloadBtn.textContent = originalText;
            downloadBtn.disabled = false;
        });
    });
});