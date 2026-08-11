document.addEventListener("DOMContentLoaded", () => {

    // --- 1. ЛОГИКА СЧЕТЧИКА ПАССАЖИРОВ ---
    const decrementButton = document.querySelector('.passenger-input .decrement');
    const incrementButton = document.querySelector('.passenger-input .increment');
    const inputField = document.querySelector('.passenger-input .counter-value');

    if (decrementButton && incrementButton && inputField) {
        const minValue = parseInt(inputField.min, 10) || 1;
        const maxValue = parseInt(inputField.max, 10) || 10;

        const updateButtonState = (value) => {
            decrementButton.disabled = value <= minValue;
            incrementButton.disabled = value >= maxValue;
        };

        updateButtonState(parseInt(inputField.value, 10));

        decrementButton.addEventListener('click', () => {
            const currentValue = parseInt(inputField.value, 10);
            if (!isNaN(currentValue) && currentValue > minValue) {
                const newValue = currentValue - 1;
                inputField.value = newValue;
                updateButtonState(newValue);
            }
        });

        incrementButton.addEventListener('click', () => {
            const currentValue = parseInt(inputField.value, 10);
            if (!isNaN(currentValue) && currentValue < maxValue) {
                const newValue = currentValue + 1;
                inputField.value = newValue;
                updateButtonState(newValue);
            }
        });
    }

    // --- 2. ИНТЕРАКТИВНЫЙ ВЫБОР В ДРОПДАУНАХ ---
    const setupDropdownSelection = (listId, buttonId) => {
        const list = document.getElementById(listId);
        const button = document.getElementById(buttonId);

        if (list && button) {
            list.addEventListener('click', (e) => {
                const item = e.target.closest('.dropdown-item');
                if (item) {
                    button.querySelector('span').textContent = item.textContent;
                }
            });
        }
    };

    setupDropdownSelection('origin-list', 'origin-btn');
    setupDropdownSelection('destination-list', 'destination-btn');

    // --- 3. ФУНКЦИЯ ОБМЕНА МЕСТАМИ (ОТКУДА ⇄ КУДА) ---
    const exchangeTrigger = document.getElementById('exchange-trigger');
    const originBtn = document.getElementById('origin-btn');
    const destinationBtn = document.getElementById('destination-btn');

    if (exchangeTrigger && originBtn && destinationBtn) {
        exchangeTrigger.addEventListener('click', () => {
            const originSpan = originBtn.querySelector('span');
            const destinationSpan = destinationBtn.querySelector('span');

            // Меняем текст местами
            const tempText = originSpan.textContent;
            originSpan.textContent = destinationSpan.textContent;
            destinationSpan.textContent = tempText;

            // Добавляем класс анимации поворота стрелок
            exchangeTrigger.classList.toggle('rotated');
        });
    }
});